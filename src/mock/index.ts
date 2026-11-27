import Mock from 'mockjs'

/**
 * 开发环境 mock 入口。
 *
 * - ./usr.ts  —— 登录、用户信息、公司/部门/职位/职员/菜单/用户
 * - ./whse.ts —— 货品、货品类型、钢材产品/厂家/牌号
 *
 * 所有接口注册在模块导入时完成（ES module 导入会在本文件代码执行前求值），
 * 因此下面针对响应头的补丁必须放在 import 之后。
 */
import './usr'
import './whse'

// 模拟网络延迟
Mock.setup({ timeout: '200-600' })

/*
 * mockjs 响应头补丁
 * -------------------------------------------------------------
 * 注意执行顺序：本段必须放在所有 Mock.mock(...) 调用之后
 * （通过上面 import './usr' / import './whse' 完成注册）。
 *
 * mockjs 并不在 import 时替换 window.XMLHttpRequest，而是在首次调用
 * Mock.mock(rurl, rtype, template) 时才执行
 *   window.XMLHttpRequest = MockXMLHttpRequest
 * （见 mockjs 源码 Mock.mock 内部）。因此若把本段写在 Mock.mock 之前，
 * 此时 window.XMLHttpRequest 仍是原生 XHR，补丁会打到原生 prototype 上，
 * 而 mock 拦截的请求走的是 MockXMLHttpRequest.prototype.getAllResponseHeaders，
 * 补丁便形同虚设。mockjs 并未对外暴露 MockXMLHttpRequest 构造器，只能通过
 * 替换后的 window.XMLHttpRequest 拿到它，故只能依赖此调用顺序。
 *
 * mockjs 拦截请求时只会设置 status 与 responseText，不会填充响应头
 * （其内部 this.custom.responseHeaders 恒为空对象），因此 axios 通过
 * getAllResponseHeaders() 拿不到任何自定义响应头。
 *
 * login.vue 的登录流程（stores/app.ts -> renderLogin）依赖响应头
 * access-token / x-access-token 来签发 token，这里对
 * MockXMLHttpRequest.prototype.getAllResponseHeaders 打补丁，让指定
 * 接口的 mock 响应能携带响应头。
 */
const headerMap: { match: RegExp; headers: Record<string, string> }[] = [
  {
    match: /\/login/,
    headers: {
      'access-token': 'mock-access-token',
      'x-access-token': 'mock-x-access-token',
    },
  },
]

const MockXHR = window.XMLHttpRequest as any
const rawGetAllResponseHeaders = MockXHR.prototype.getAllResponseHeaders
MockXHR.prototype.getAllResponseHeaders = function () {
  if (this.match) {
    const url: string = this.custom?.options?.url || ''
    const found = headerMap.find((m) => m.match.test(url))
    if (found) {
      return Object.entries(found.headers)
        .map(([k, v]) => `${k}: ${v}\r\n`)
        .join('')
    }
    return ''
  }
  return rawGetAllResponseHeaders.call(this)
}

console.info(
  '%c[mock] 已启用开发环境接口模拟',
  'color:#18a058;font-weight:bold;'
)

export {}
