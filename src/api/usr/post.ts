import request from '@/utils/request'
import { type menuInfo } from './menu';

export interface postInfo {
  id?: number;
  fullName: string;
  deptId: number;
  pid?: number;
  pids?: string;
  tips: string;
  status: number;
  companyId: number;
  companyName?: string;
}

export enum RowState {
  unchanged = 2,
  added = 4,
  deleted = 8
}

export interface postMenuInfo {
  blocPermission: boolean;
  menuId: number;
  rowState: RowState;
  postId: number;
  id: 0;
  status: 0;
}

export class PostMenu implements postMenuInfo {
  setfromBlocPermission: boolean;
  blocPermission: boolean;
  menuId: number;
  rowState: RowState;
  postId: number;
  id: 0;
  status: 0;
  constructor(val: menuInfo, postId: number) {
    this.setfromBlocPermission = false
    this.blocPermission = val.blocPermission
    this.menuId = val.id!
    this.postId = postId
    this.rowState = RowState.unchanged
    this.id = 0
    this.status = 0
  }
}

export class Post implements postInfo {
  id?: number;
  fullName: string;
  deptId: number;
  pid: number;
  tips: string;
  companyId: number;
  status: number;
  constructor() {
    this.fullName = ''
    this.deptId = 0
    this.pid = 0
    this.tips = ''
    this.status = 2
    this.companyId = 0
  }
}

export function postList(deptid: number) {
  return request({
    url: `/post/tree`,
    method: 'get',
    params: { deptid }
  })
}

export function postSave(data: postInfo) {
  let str = data.id ? '/edit': '/add'
  return request({
    url: '/post' + str,
    method: 'post',
    data
  })
}

export function postDel(postid: number) {
  return request({
    url: `/post/delete`,
    method: 'post',
    params: { postid }
  })
}



export function postmenuGetUrl() {
  return request({
    url: '/postmenu/geturl',
    method: 'get'
  })
}

export function menuTreeListByPostId(postId: number) {
  return request({
    url: '/postmenu/get?postId=' + postId,
    method: 'get'
  })
}

export function changeMenus2(data: postMenuInfo[]) {
  return request({
    url: '/postmenu/update2',
    method: 'post',
    data
  })
}