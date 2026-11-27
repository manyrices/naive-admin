import {
  mockApi,
  ok,
  bodyOf,
  queryOf,
  paginate,
  clone,
  nextId,
  includes,
  stripChildren,
} from './utils'
import {
  companies,
  depts,
  posts,
  employees,
  users,
  employeeRoles,
  menus,
  postMenuIds,
  allMenuIds,
  companyTree,
  deptTree,
  postTree,
  menuTree,
  employeeRows,
  userRows,
} from './db'

/* ------------------------------------------------------------------ */
/* 登录 & 用户信息                                                     */
/* ------------------------------------------------------------------ */

// 登录响应头（access-token / x-access-token）由 index.ts 中的
// XMLHttpRequest 补丁注入，这里只返回业务数据。
mockApi('/login', 'post', () => ok(null))

mockApi('/userinfo', 'get', () =>
  ok({
    name: '管理员',
    account: 'admin',
    companyName: '沙恒钢铁有限公司',
    // 侧边栏菜单：treeFilterBtn 会把按钮子节点的 url 收集成按钮权限
    menuTrees: menuTree(),
  })
)

/* ------------------------------------------------------------------ */
/* 公司                                                                */
/* ------------------------------------------------------------------ */

mockApi('/company/list', 'get', () => ok(companyTree()))

// 当前用户可用的公司，视图里会 JSON.parse(res.data)
mockApi('/company/hclist', 'get', () =>
  ok(
    JSON.stringify(
      companies
        .filter((item) => item.status === 1)
        .map((item) => ({ Id: item.id, SimpleName: item.shortName }))
    )
  )
)

mockApi('/company/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  companies.push({ ...data, id: nextId(companies) })
  return ok(null)
})

mockApi('/company/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = companies.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/company/delete', 'post', (options) => {
  const id = Number(queryOf(options).companyid)
  const index = companies.findIndex((item) => Number(item.id) === id)
  if (index > -1) companies.splice(index, 1)
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 部门                                                                */
/* ------------------------------------------------------------------ */

mockApi('/dept/tree', 'get', (options) =>
  ok(deptTree(queryOf(options).companyId))
)

mockApi('/dept/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  depts.push({ ...data, id: nextId(depts) })
  return ok(null)
})

mockApi('/dept/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = depts.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/dept/delete', 'post', (options) => {
  const id = Number(queryOf(options).deptid)
  const index = depts.findIndex((item) => Number(item.id) === id)
  if (index > -1) depts.splice(index, 1)
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 职位                                                                */
/* ------------------------------------------------------------------ */

mockApi('/post/tree', 'get', (options) =>
  ok(postTree(queryOf(options).deptid))
)

mockApi('/post/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  posts.push({ ...data, id: nextId(posts) })
  return ok(null)
})

mockApi('/post/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = posts.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/post/delete', 'post', (options) => {
  const id = Number(queryOf(options).postid)
  const index = posts.findIndex((item) => Number(item.id) === id)
  if (index > -1) posts.splice(index, 1)
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 职位菜单权限                                                        */
/* ------------------------------------------------------------------ */

mockApi('/postmenu/geturl', 'get', () => ok([]))

mockApi('/postmenu/get', 'get', (options) => {
  const postId = Number(queryOf(options).postId)
  return ok(postMenuIds[postId] ?? allMenuIds())
})

mockApi('/postmenu/update2', 'post', (options) => {
  const list = bodyOf(options)
  const rows = Array.isArray(list) ? list : []
  rows.forEach((row) => {
    const postId = Number(row.postId)
    if (!postId) return
    const granted = postMenuIds[postId] ?? allMenuIds()
    const set = new Set(granted)
    const menuId = Number(row.menuId)
    if (row.rowState === 4) set.add(menuId)
    if (row.rowState === 8) set.delete(menuId)
    postMenuIds[postId] = Array.from(set)

    const menu = menus.find((item) => Number(item.id) === menuId)
    if (menu && typeof row.blocPermission === 'boolean') {
      menu.blocPermission = row.blocPermission
    }
  })
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 职员                                                                */
/* ------------------------------------------------------------------ */

mockApi('/employee/roles', 'get', () => ok(clone(employeeRoles)))

mockApi('/employee/list', 'post', (options) => {
  const data = bodyOf(options)
  const rows = employeeRows().filter(
    (item) =>
      includes(item.companyName, data.company) &&
      includes(item.deptName, data.dept) &&
      includes(item.postName, data.post) &&
      includes(item.userName, data.name)
  )
  return ok(paginate(rows, data.pageIndex, data.pageSize))
})

mockApi('/employee/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  employees.push({ ...data, id: nextId(employees) })
  return ok(null)
})

mockApi('/employee/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = employees.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/employee/delete', 'post', (options) => {
  const id = Number(queryOf(options).empId)
  const index = employees.findIndex((item) => Number(item.id) === id)
  if (index > -1) employees.splice(index, 1)
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 菜单                                                                */
/* ------------------------------------------------------------------ */

mockApi('/menu/list', 'get', () => ok(menuTree()))

mockApi('/menu/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  menus.push({
    ...data,
    id: nextId(menus),
    pCode: Number(data.pCode) || 0,
  })
  return ok(null)
})

mockApi('/menu/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = menus.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 用户                                                                */
/* ------------------------------------------------------------------ */

mockApi('/user/list', 'get', (options) => {
  const query = queryOf(options)
  return ok(paginate(userRows(), query.pageIndex, query.pageSize))
})

// 尚未绑定职员的用户（新增职员时左侧可选列表）
mockApi('/user/nocompanylist', 'get', (options) => {
  const query = queryOf(options)
  const linked = new Set(employees.map((item) => Number(item.userId)))
  const rows = users
    .filter((item) => !linked.has(Number(item.id)))
    .map((item) => ({ id: item.id, name: item.name }))
  return ok(paginate(rows, query.pageIndex, query.pageSize))
})

mockApi('/user/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const id = nextId(users)
  users.push({
    ...data,
    id,
    account: data.account || data.phone || `user${id}`,
  })
  return ok(null)
})

mockApi('/user/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = users.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/user/delete', 'post', (options) => {
  const id = Number(queryOf(options).userId)
  const index = users.findIndex((item) => Number(item.id) === id)
  if (index > -1) users.splice(index, 1)
  return ok(null)
})

mockApi('/user/resetpwd', 'post', () => ok(null))

mockApi('/user/changepwd', 'post', () => ok(null))
