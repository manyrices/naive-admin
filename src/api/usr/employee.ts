import request from '@/utils/request'

export interface employeeInfo {
  id?: number,
  userId: number,
  roleId: number | null,
  companyId: number,
  deptId: number,
  deptName?: string,
  postId: number,
  postName?: string,
  jobNumber: string,
  jobStatus: jobStatusEnum,
  trialPeriod: number,
  dateJoined: string | null | undefined,
  dateLeft: string | null | undefined,
  status: employeeStatusEnum
}

export enum jobStatusEnum {
  probation,
  staff,
  resigned,
  dismissed
}

export enum employeeStatusEnum {
  enable = 1,
  disable
}

export class Employee implements employeeInfo {
  userId: number
  roleId: number | null
  companyId: number
  deptId: number
  postId: number
  jobNumber: string
  jobStatus: jobStatusEnum
  trialPeriod: number
  dateJoined: string | null
  dateLeft: string | null
  status: employeeStatusEnum
  constructor() {
    this.userId = 0
    this.roleId = null
    this.companyId = 0
    this.deptId = 0
    this.postId = 0
    this.jobNumber = ''
    this.trialPeriod = 0
    this.jobStatus = jobStatusEnum.probation
    this.dateJoined = null
    this.dateLeft = null
    this.status = employeeStatusEnum.enable
  }
}

export interface employeeRolesInfo {
  id: number,
  level: number,
  name: string,
  ordinal: number,
  tips: string
}

export function employeeRolesList() {
  return request({
    url: '/employee/roles',
    method: 'get'
  })
}

export function employeeSave(data: employeeInfo) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/employee' + str,
    method: 'post',
    data
  })
}

export function employeeDel(empId: number) {
  return request({
    url: '/employee/delete',
    method: 'post',
    params: { empId }
  })
}

export function employeeList(data: {
  pageIndex: number,
  pageSize: number,
  company?: string,
  dept?: string,
  post?: string,
  name?: string
}) {
  const { pageIndex, pageSize } = data
  return request({
    url: '/employee/list',
    method: 'post',
    data,
    params: { pageIndex, pageSize }
  })
}