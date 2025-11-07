import request from '@/utils/request'

export interface deptInfo {
  id?: number;
  simpleName?: string;
  fullName: string;
  pid: number;
  pids?: string;
  ordinal: number;
  tips: string;
  status: number;
  companyId: number;
  items?: deptInfo[];
  theLast?: boolean;
}

export class Dept implements deptInfo {
  id?: number;
  fullName: string;
  pid: number;
  pids?: string;
  ordinal: number;
  tips: string;
  status: number;
  companyId: number;
  constructor() {
    this.fullName = ''
    this.pid = 0
    this.ordinal = 1
    this.tips = ''
    this.status = 1
    this.companyId = 0
  }
}

export function deptList(companyId: number) {
  return request({
    url: `/dept/tree`,
    method: 'get',
    params: { companyId }
  })
}

export function deptSave(data: deptInfo) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/dept' + str,
    method: 'post',
    data
  })
}

export function deptDel(deptid: number) {
  return request({
    url: `/dept/delete`,
    method: 'post',
    params: { deptid }
  })
}
