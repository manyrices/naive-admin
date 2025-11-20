import request from '@/utils/request'

export function getSteelgradeList(data: any = {
  "pageIndex": 1,
  "pageSize": 100,
  "name": "",
  "company": 0
}) {
  return request({
    url: '/steelgrade/list',
    method: 'post',
    data
  })
}

export function saveSteelgrade(data: any) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/steelgrade' + str,
    method: 'post',
    data
  })
}
export function addSteelgrade(data: any) {
  return request({
    url: '/steelgrade/add',
    method: 'post',
    data
  })
}

export function editSteelgrade(data: any) {
  return request({
    url: '/steelgrade/edit',
    method: 'post',
    data
  })
}

export function deleteSteelgrade(Id: any) {
  return request({
    url: '/steelgrade/delete',
    method: 'post',
    params: {
      Id
    }
  })
}

export function SteelgradeInfo(Id: any) {
  return request({
    url: '/steelgrade/info',
    method: 'post',
    params: {
      Id
    }
  })
}

export function gradeTextList() {
  return request({
    url: '/steelgrade/idandtextlist',
    method: 'post'
  })
}

export function listByProducts(data: any) {
  return request({
    url: '/steelgrade/listbyproducts',
    method: 'post',
    data
  })
}

export function listByProductsv1(data: any) {
  return request({
    url: '/steelgrade/listbyproductsv1',
    method: 'post',
    data
  })
}