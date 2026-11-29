// Utilities
import { defineStore } from 'pinia'
import { NextLoading } from '@/utils/loadingPage'
import { signIn, userInfos, type loginType, type menuType } from '@/api/usr/usr'
import router from '@/router'
import { Session } from '@/utils/storage'
import { h } from 'vue'
import { RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'

export const useAppStore = defineStore('app', {
  state: () => ({
    tokenkey: `${import.meta.env.VITE_NAME}-token`,
    token: '' as any,
    name: 'vuetify',
    account: '',
    companyName: '',
    isLogin: false,

    cachePages: new Set() as Set<string>,
    currPage: '',
    pathToChn: new Map([
      ['/home', '首页']
    ]),
    menuOptions: [{
      label: () =>
        h(
          RouterLink,
          {
            to: {
              path: '/home'
            }
          },
          { default: () => '首页' }
        ),
      icon: () => h(Icon, { icon: 'mdi-home' }),
      url: '/home',
    }] as any[],
    collapsed: true
  }),
  getters: {
    getBtnUrl(state) {
      return Session.get('btnUrl')
    },
    pagesArray(state) {
      return Array.from(state.cachePages)
    }
  },
  actions: {
    hasBlocUrl(url: string) {
      const blocList :string[] = Session.get('blocUrl')
      return blocList.some(item => item === url)
    },
    logout() {
      this.isLogin = false
      this.token = ''
      Session.remove(this.tokenkey)
      Session.remove('btnUrl')
      Session.remove('blocUrl')
      location.reload()
    },
    renderLogin(model: loginType) {
      return signIn(model).then(res => {
        const { headers } = res
        this.token = {
          authorization: 'Bearer ' + headers['access-token'],
          'x-authorization': 'Bearer ' + headers['x-access-token']
        }
        Session.set(this.tokenkey, this.token)
        router.push('/home')
      })
    },
    delOthersPage(path: string) {
      this.changePage(path)
      this.cachePages = new Set([...this.cachePages].filter(v => v === path))
    },
    delRightSidePage(path: string) {
      const index = this.pagesArray.findIndex(v => v === path)
      const result = index != -1 ? this.pagesArray.slice(index): [];
      if (!result.includes(this.currPage)) {
        this.changePage(path)
      }
      this.cachePages = new Set([...result])
    },
    delAllPage() {
      this.cachePages.clear()
      this.changePage('/home')
    },
    changePage(path: string) {
      this.currPage = path
      router.push(path)
    },
    //@ts-ignore
    addCachePage(path: string) {
      this.currPage = path
      //@ts-ignore
      this.cachePages.add(path)
    },
    delCachePage(path: string) {
      if (this.cachePages.size === 1) {
        if (path !== "/home") {
          this.cachePages.delete(path)
          router.push('/home')
        }
        return
      }
      if (path === this.currPage) {
        const list = Array.from(this.cachePages)
        const index = list.findIndex(item => item === path)
        if (index === 0) {
          //@ts-ignore
          router.push(list[list.length - 1])
          this.cachePages.delete(path)
          return
        }
        //@ts-ignore
        router.push(list[index - 1])
        this.cachePages.delete(path)
      } else {
        this.cachePages.delete(path)
      }
    },
    renderUserInfo() {
      NextLoading.start()
      return new Promise((resolve) => {
        userInfos().then(res => {
          const { name, account, companyName } = res.data
          Object.assign(this, { name, account, companyName })
          const {recordBtn, blocBtn} = treeFilterBtn(res.data.menuTrees, [], [])
          Session.set('btnUrl', recordBtn)
          Session.set('blocUrl', blocBtn)
          this.menuOptions = [...this.menuOptions, ...res.data.menuTrees]
          this.isLogin = true
          this.collapsed = false
          resolve(1)
          NextLoading.done()
        }).catch(() => {
          this.logout()
          NextLoading.done()
        })
      })
    }
  }
})
const treeFilterBtn = (list: menuType[], recordBtn: string[], blocBtn: string[]) => {
  for (let item of list) {
    if (item.isMenu) {
      useAppStore().pathToChn.set(item.url, item.name)
      if (item.menuTree?.every(item => item.isMenu === false)) {
        item.label = () =>
          h(
            RouterLink,
            {
              to: {
                path: item.url
              }
            },
            { default: () => item.name }
          )
        const iconTxt = item.icon
        //@ts-ignore
        item.icon = () => h(Icon, { icon: iconTxt })
        recordBtn?.push(...item.menuTree.map(item=> item.url))

        blocBtn.push(...item.menuTree.filter(item=> item.blocPermission).map(item=> item.url))
        //@ts-ignore
        delete item.menuTree
      } else {
        item.label = item.name
        const iconTxt = item.icon
        //@ts-ignore
        item.icon = () => h(Icon, { icon: iconTxt })
        treeFilterBtn(item.menuTree!, recordBtn, blocBtn)
      }
    }
  }
  return {recordBtn, blocBtn}
}