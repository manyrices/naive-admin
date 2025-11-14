import request from '@/utils/request'

export function getStypeList(data: any) {
  const { code, name, steel, processing, pageIndex, pageSize } = data

  return request({
    url: '/goodstype/pagelist',
    method: 'post',
    params: { code, name, steel, processing },
    data: {
      pageIndex, pageSize
    }
  })
}

export function saveGoodStype(data: any) {
  const url = data.id ? '/edit' : '/add'
  return request({
    url: '/goodstype' + url,
    method: 'post',
    data
  })
}

export function deleteGoodStype(id: any) {
  return request({
    url: '/goodstype/del',
    method: 'post',
    params: { id }
  })
}

export function typeList() {
  return request({
    url: '/goodstype/list',
    method: 'get'
  })
}

