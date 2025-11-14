import { useAppStore } from "@/stores/app";
import type { App } from "vue";

/**
 * 用户权限指令
 * @directive 单个权限验证（v-auth="xxx"）
 * @directive 多个权限验证，满足一个则显示（v-auths="[xxx,xxx]"）
 * @directive 多个权限验证，全部满足则显示（v-auth-all="[xxx,xxx]"）
 */

export function authDirective(app: App) {
  app.directive('auth-bloc', {
    mounted(el, binding) {
      const hasPermission = useAppStore().hasBlocUrl(binding.value)
      if (!hasPermission) {
        el.parentNode.removeChild(el)
      }
    }
  })
  app.directive('auth', {
    mounted(el, binding) {
      const btnUrl = useAppStore().getBtnUrl
      const check = btnUrl.includes(binding.value)
      if (!check) {
        el.parentNode.removeChild(el)
      }
    }
  })
  app.directive('auths', {
    mounted(el, binding) {
      const btnUrl = useAppStore().getBtnUrl
      let check = binding.value.some((v: string) => btnUrl.includes(v))
      if (!check) el.parentNode.removeChild(el)
    }
  })
  app.directive('auth-all', {
    mounted(el, binding) {
      let check = false
      const btnUrl = useAppStore().getBtnUrl
      binding.value.forEach((item: string) => {
        check = btnUrl.includes(item) ? true : false
      })
      if (!check) el.parentNode.removeChild(el)
    }
  })
}

export const authPermission = {
  auth: (value: string) => {
    const btnUrl = useAppStore().getBtnUrl
    return btnUrl.includes(value)
  },
  auths: (values: string[]) => {
    const btnUrl = useAppStore().getBtnUrl
    return values.some((v: string) => btnUrl.includes(v))
  },
  authAll: (values: string[]) => {
    let check = { value: false }
    const btnUrl = useAppStore().getBtnUrl
    values.forEach((item: string) => {
      check.value = btnUrl.includes(item) ? true : false
    })
    return check.value
  }
}