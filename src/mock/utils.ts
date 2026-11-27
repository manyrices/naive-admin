import Mock from 'mockjs'

/** mockjs 回调收到的请求参数 */
export interface MockOptions {
  url: string
  type: string
  body?: any
}

/** 统一成功响应（对应 request.ts 中 succeeded 的判断） */
export const ok = (data: any = null) => ({ succeeded: true, data })

/** 统一失败响应 */
export const fail = (errors: any) => ({ succeeded: false, errors })

/** 深拷贝，避免视图层直接改动 mock 内存数据 */
export const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

/** 解析 GET 请求 URL 上的查询参数 */
export function queryOf(options: MockOptions): Record<string, string> {
  const raw = options.url.split('?')[1] || ''
  const params = new URLSearchParams(raw)
  const result: Record<string, string> = {}
  params.forEach((value, key) => {
    result[key] = value
  })
  return result
}

/** 解析 POST 请求体（axios 默认会序列化成 JSON 字符串） */
export function bodyOf(options: MockOptions): any {
  const { body } = options
  if (body === undefined || body === null || body === '') return {}
  if (typeof body === 'string') {
    try {
      return JSON.parse(body)
    } catch {
      return {}
    }
  }
  return body
}

/**
 * 生成精确匹配某个接口路径的正则。
 * axios 会把 params 拼到 URL 后面，所以用 (?|$) 收尾，避免
 * /steelgrade/list 误匹配到 /steelgrade/listbyproducts。
 */
export function route(path: string): RegExp {
  return new RegExp(path.replace(/\//g, '\\/') + '(\\?|$)')
}

/** 注册一个 mock 接口 */
export function mockApi(
  path: string,
  type: 'get' | 'post',
  handler: (options: MockOptions) => any
) {
  Mock.mock(route(path), type, handler)
}

/** 内存分页 */
export function paginate<T>(items: T[], pageIndex: any, pageSize: any) {
  const page = Math.max(1, Number(pageIndex) || 1)
  const size = Math.max(1, Number(pageSize) || 10)
  return {
    items: items.slice((page - 1) * size, page * size),
    totalCount: items.length,
  }
}

/** 生成集合的下一个 id */
export function nextId(list: any[]): number {
  return list.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
}

/** 统一把可能是单值/数组的值转成数组 */
export function toArray(value: any): any[] {
  if (Array.isArray(value)) return value
  if (value === undefined || value === null || value === '') return []
  return [value]
}

/** 把查询参数中的 true/false 转成布尔值，空值返回 undefined 表示不过滤 */
export function toBool(value: any): boolean | undefined {
  if (value === undefined || value === null || value === '') return undefined
  if (typeof value === 'boolean') return value
  return value === 'true' || value === 1 || value === '1'
}

/** 模糊匹配（关键字为空视为不过滤） */
export function includes(value: any, keyword: any): boolean {
  if (keyword === undefined || keyword === null || keyword === '') return true
  return String(value ?? '')
    .toLowerCase()
    .includes(String(keyword).toLowerCase())
}

/** 是否是可参与数值比较的值 */
export function isNumberLike(value: any): boolean {
  return (
    value !== undefined &&
    value !== null &&
    value !== '' &&
    !Number.isNaN(Number(value))
  )
}

/** 去掉树结构字段，保存数据时只落库自身字段 */
export function stripChildren<T>(value: T): T {
  const result: any = clone(value)
  delete result.items
  delete result.menuTree
  delete result.label
  return result
}
