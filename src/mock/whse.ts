import {
  mockApi,
  ok,
  bodyOf,
  queryOf,
  paginate,
  clone,
  nextId,
  includes,
  toArray,
  toBool,
  isNumberLike,
  stripChildren,
} from './utils'
import {
  goodsTypes,
  steelProducts,
  steelMills,
  steelGrades,
  goods,
  steelGradeRows,
  goodsRows,
} from './db'

const queryId = (options: Parameters<typeof queryOf>[0]) => {
  const query = queryOf(options)
  return Number(query.Id ?? query.id)
}

/* ------------------------------------------------------------------ */
/* 货品类型                                                            */
/* ------------------------------------------------------------------ */

mockApi('/goodstype/pagelist', 'post', (options) => {
  const query = queryOf(options)
  const data = bodyOf(options)
  let rows = goodsTypes.filter(
    (item) => includes(item.name, query.name) && includes(item.code, query.code)
  )
  const steel = toBool(query.steel)
  if (steel !== undefined) rows = rows.filter((item) => Boolean(item.steel) === steel)
  const processing = toBool(query.processing)
  if (processing !== undefined) {
    rows = rows.filter((item) => Boolean(item.processing) === processing)
  }
  return ok(paginate(clone(rows), data.pageIndex, data.pageSize))
})

mockApi('/goodstype/list', 'get', () => ok(clone(goodsTypes)))

mockApi('/goodstype/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  goodsTypes.push({ ...data, id: nextId(goodsTypes) })
  return ok(null)
})

mockApi('/goodstype/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = goodsTypes.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/goodstype/del', 'post', (options) => {
  const id = queryId(options)
  const index = goodsTypes.findIndex((item) => Number(item.id) === id)
  if (index > -1) goodsTypes.splice(index, 1)
  return ok(null)
})

/* ------------------------------------------------------------------ */
/* 钢材牌号                                                            */
/* ------------------------------------------------------------------ */

mockApi('/steelgrade/list', 'post', (options) => {
  const data = bodyOf(options)
  let rows = steelGradeRows().filter((item) => includes(item.name, data.name))
  const productIds = toArray(data.productId).map(Number)
  if (productIds.length) {
    rows = rows.filter((item) => productIds.includes(Number(item.productId)))
  }
  if (isNumberLike(data.company) && Number(data.company) !== 0) {
    rows = rows.filter((item) => Number(item.company) === Number(data.company))
  }
  return ok(paginate(rows, data.pageIndex, data.pageSize))
})

mockApi('/steelgrade/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  steelGrades.push({ ...data, id: nextId(steelGrades) })
  return ok(null)
})

mockApi('/steelgrade/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = steelGrades.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/steelgrade/delete', 'post', (options) => {
  const id = queryId(options)
  const index = steelGrades.findIndex((item) => Number(item.id) === id)
  if (index > -1) steelGrades.splice(index, 1)
  return ok(null)
})

mockApi('/steelgrade/info', 'post', (options) => {
  const row = steelGradeRows().find((item) => Number(item.id) === queryId(options))
  return ok(row ?? null)
})

mockApi('/steelgrade/idandtextlist', 'post', () =>
  ok(steelGrades.map((item) => ({ id: item.id, text: item.name })))
)

mockApi('/steelgrade/listbyproducts', 'post', (options) => {
  const productIds = toArray(bodyOf(options).productId).map(Number)
  const rows = steelGradeRows().filter(
    (item) => !productIds.length || productIds.includes(Number(item.productId))
  )
  return ok(rows)
})

mockApi('/steelgrade/listbyproductsv1', 'post', (options) => {
  const productIds = toArray(bodyOf(options).productId).map(Number)
  const rows = steelGradeRows().filter(
    (item) => !productIds.length || productIds.includes(Number(item.productId))
  )
  return ok(rows)
})

/* ------------------------------------------------------------------ */
/* 钢材厂家                                                            */
/* ------------------------------------------------------------------ */

mockApi('/steelmill/list', 'post', (options) => {
  const data = bodyOf(options)
  const rows = steelMills.filter(
    (item) =>
      includes(item.name, data.name) &&
      (!isNumberLike(data.company) || Number(data.company) === 0 ||
        Number(item.company) === Number(data.company))
  )
  return ok(paginate(clone(rows), data.pageIndex, data.pageSize))
})

mockApi('/steelmill/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  steelMills.push({ ...data, id: nextId(steelMills) })
  return ok(null)
})

mockApi('/steelmill/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = steelMills.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/steelmill/delete', 'post', (options) => {
  const id = queryId(options)
  const index = steelMills.findIndex((item) => Number(item.id) === id)
  if (index > -1) steelMills.splice(index, 1)
  return ok(null)
})

mockApi('/steelmill/info', 'post', (options) => {
  const row = steelMills.find((item) => Number(item.id) === queryId(options))
  return ok(row ? clone(row) : null)
})

mockApi('/steelmill/idandtextlist', 'post', () =>
  ok(steelMills.map((item) => ({ id: item.id, text: item.name })))
)

/* ------------------------------------------------------------------ */
/* 钢材产品                                                            */
/* ------------------------------------------------------------------ */

mockApi('/steelproduct/list', 'post', (options) => {
  const data = bodyOf(options)
  const rows = steelProducts.filter((item) => includes(item.name, data.name))
  return ok(paginate(clone(rows), data.pageIndex, data.pageSize))
})

mockApi('/steelproduct/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  steelProducts.push({ ...data, id: nextId(steelProducts) })
  return ok(null)
})

mockApi('/steelproduct/edit', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  const target = steelProducts.find((item) => Number(item.id) === Number(data.id))
  if (target) Object.assign(target, data)
  return ok(null)
})

mockApi('/steelproduct/delete', 'post', (options) => {
  const id = queryId(options)
  const index = steelProducts.findIndex((item) => Number(item.id) === id)
  if (index > -1) steelProducts.splice(index, 1)
  return ok(null)
})

mockApi('/steelproduct/info', 'post', (options) => {
  const row = steelProducts.find((item) => Number(item.id) === queryId(options))
  return ok(row ? clone(row) : null)
})

mockApi('/steelproduct/idandtextlist', 'get', () =>
  ok(steelProducts.map((item) => ({ id: item.id, text: item.name })))
)

/* ------------------------------------------------------------------ */
/* 货品（仓储）                                                        */
/* ------------------------------------------------------------------ */

const inRange = (value: any, min: any, max: any) => {
  if (isNumberLike(min) && Number(value) < Number(min)) return false
  if (isNumberLike(max) && Number(value) > Number(max)) return false
  return true
}

mockApi('/wmsgoods/list', 'post', (options) => {
  const data = bodyOf(options)
  let rows = goodsRows()

  if (isNumberLike(data.steelMill) && Number(data.steelMill) !== 0) {
    rows = rows.filter((item) => Number(item.steelMill) === Number(data.steelMill))
  }

  const productIds = toArray(data.steelProduct).map(Number)
  if (productIds.length) {
    rows = rows.filter((item) => productIds.includes(Number(item.steelProduct)))
  }

  const gradeIds = toArray(data.steelGrade).map(Number)
  if (gradeIds.length) {
    rows = rows.filter((item) => gradeIds.includes(Number(item.steelGrade)))
  }

  rows = rows.filter(
    (item) =>
      inRange(item.thickness, data.minThickness, data.maxThickness) &&
      inRange(item.width, data.minWidth, data.maxWidth) &&
      inRange(item.length, data.minLength, data.maxLength)
  )

  return ok(paginate(rows, data.pageIndex, data.pageSize))
})

mockApi('/wmsgoods/add', 'post', (options) => {
  const data = stripChildren(bodyOf(options))
  goods.push({ ...data, id: nextId(goods), safetyStock: data.safetyStock ?? 0 })
  return ok(null)
})

mockApi('/wmsgoods/batchadd', 'post', (options) => {
  const raw = bodyOf(options)
  const list = Array.isArray(raw) ? raw : Array.isArray(raw.items) ? raw.items : []
  list.forEach((item: any) => {
    goods.push({
      ...stripChildren(item),
      id: nextId(goods),
      safetyStock: item.safetyStock ?? 0,
    })
  })
  return ok(null)
})

mockApi('/wmsgoods/ids', 'post', () => ok(goods.map((item) => item.id)))

mockApi('/wmsgoods/safetystock', 'post', (options) => {
  const data = bodyOf(options)
  const target = goods.find((item) => Number(item.id) === Number(data.id))
  if (target) target.safetyStock = data.weight
  return ok(null)
})
