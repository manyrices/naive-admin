import request from '@/utils/request'

export function getSteelmillList(data: any = {pageSize: 100}) {
  return request({
    url: '/steelmill/list',
    method: 'post',
    data
  })
}

export function saveSteelmill(data: any) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/steelmill' + str,
    method: 'post',
    data
  })
}
export function addSteelmill(data: any) {
  return request({
    url: '/steelmill/add',
    method: 'post',
    data
  })
}

export function editSteelmill(data: any) {
  return request({
    url: '/steelmill/edit',
    method: 'post',
    data
  })
}

export function deleteSteelmill(Id: any) {
  return request({
    url: '/steelmill/delete',
    method: 'post',
    params: { Id }
  })
}

export function SteelmillInfo(Id: any) {
  return request({
    url: '/steelmill/info',
    method: 'post',
    params: { Id }
  })
}

export function millTextList() {
  return request({
    url: '/steelmill/idandtextlist',
    method: 'post'
  })
}
