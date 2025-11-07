/**
 * router/index.ts
 *
 * Automatic routes for `./src/pages/*.vue`
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import { useAppStore } from '@/stores/app'
import { Session } from '@/utils/storage'
import routes from "./config"
export const whiteList = ['/login']

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})


router.beforeEach((to, from, next) => {
  const useApp = useAppStore()
  const token = useApp.token || Session.get(useApp.tokenkey)
  if (token) {
    if (useApp.isLogin) {
      next()
      useApp.addCachePage(to.path)
    } else {
      useApp.renderUserInfo().then(() => {
        useApp.addCachePage(to.path)
        next()
      })
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next("/login")
    }
  }

  // if (useApp.isLogin || token) {
  //   if (to.path === '/login') {
  //     next('/home')
  //   } else {
  //     next()
  //     useApp.addCachePage(to.path)
  //   }
  // } else {
  //   whiteList.includes(to.path) ? next() : next({ path: '/login' })
  // }
})

// router.isReady().then(() => {

// })

export default router
