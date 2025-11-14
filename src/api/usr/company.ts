import request from '@/utils/request'

export interface companyInfo {
  id?: number;
  shortName: string;
  name: string;
  pid: number;
  tips?: string;
  status: number;
  items?: companyInfo[] | []
}

export class Company implements companyInfo {
  shortName: string;
  name: string;
  status: number;
  pid: number
  constructor() {
    this.shortName = ''
    this.name = ''
    this.status = 1
    this.pid = 0
  }
}

export function companyList() {
  return request({
    url: '/company/list',
    method: 'get'
  })
}

export function companySave(data: companyInfo) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/company' + str,
    method: 'post',
    data
  })
}

export function companyDel(companyid: number) {
  return request({
    url: `/company/delete`,
    method: 'post',
    params: { companyid }
  })
}

export function companyListbyUser() {
  return request({
    url: '/company/hclist',
    method: 'get'
  })
}