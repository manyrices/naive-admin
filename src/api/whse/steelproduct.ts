import request from '@/utils/request'

export function getSteelproductList(data: any) {
  return request({
    url: '/steelproduct/list',
    method: 'post',
    data
  })
}

export function saveSteelproduct(data: any) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/steelproduct'+ str,
    method: 'post',
    data
  })
}

export function addSteelproduct(data: any) {
  return request({
    url: '/steelproduct/add',
    method: 'post',
    data
  })
}

export function editSteelproduct(data: any) {
  return request({
    url: '/steelproduct/edit',
    method: 'post',
    data
  })
}

export function deleteSteelproduct(Id: any) {
  return request({
    url: '/steelproduct/delete',
    method: 'post',
    params: { Id }
  })
}

export function SteelproductInfo(Id: any) {
  return request({
    url: '/steelproduct/info',
    method: 'post',
    params: { Id }
  })
}

export function steelproductidAndTextList() {
  return request({
    url: '/steelproduct/idandtextlist',
    method: 'get'

  })
}
