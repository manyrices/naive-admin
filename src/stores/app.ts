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
    btnUrl: [] as string[],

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
      return state.btnUrl || Session.get('btnUrl')
    }
  },
  actions: {
    logout() {
      this.isLogin = false
      this.token = ''
      Session.remove(this.tokenkey)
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
          const btnUrl = treeFilterBtn(res.data.menuTrees, [])?.map(item => item.url)
          this.btnUrl = btnUrl as string[]
          Session.set('btnUrl', btnUrl)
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
      // const token = this.token || Session.get(this.tokenkey)
      // if (token) {
      // }
    }
  }
})
const treeFilterBtn = (list: menuType[], recordBtn?: menuType[]) => {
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
        recordBtn?.push(...item.menuTree)
        //@ts-ignore
        delete item.menuTree
      } else {
        item.label = item.name
        const iconTxt = item.icon
        //@ts-ignore
        item.icon = () => h(Icon, { icon: iconTxt })
        treeFilterBtn(item.menuTree!, recordBtn)
      }
    }
  }
  return recordBtn
}