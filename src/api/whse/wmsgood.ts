
import request from '@/utils/request'

export function getWmsgoods(data: any) {
  return request({
    url: '/wmsgoods/list',
    method: 'post',
    data
  })
}

export function addWmsgoods(data: any) {
  return request({
    url: '/wmsgoods/add',
    method: 'post',
    data
  })
}

export function batchAddWmsgoods(data: any) {
  return request({
    url: '/wmsgoods/batchadd',
    method: 'post',
    data
  })
}

export function getGoodsId(data: any) {
  return request({
    url: '/wmsgoods/ids',
    method: 'post',
    data
  })
}

export function goodsSafetyStock(id: any, weight: any) {
  return request({
    url: "/wmsgoods/safetystock",
    method: 'post',
    data: { id, weight }
  })
}
