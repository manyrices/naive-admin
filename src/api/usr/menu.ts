import request from '@/utils/request'

export enum menuStatusEnum {
  disable,
  enable
}

export interface menuInfo {
  label?: string,
  id?: number,
  code: string,
  icon: string,
  component?: string,
  ordinal?: number,
  pCode?: number,
  isMenu?: boolean,
  isOpen?: boolean,
  hidden: boolean,
  status: menuStatusEnum,
  name: string,
  url: string,
  blocPermission: boolean,
  menuTree?: menuInfo[],
}

export class Menu implements menuInfo {
  code: string;
  icon: string;
  ordinal?: number;
  component?: string;
  pCode?: number;
  isMeun?: boolean;
  isOpen?: boolean;
  hidden: boolean;
  status: menuStatusEnum;
  name: string;
  url: string;
  blocPermission: boolean;
  menuTree?: menuInfo[];
  constructor() {
    this.code = ''
    this.icon = ''
    this.name = ''
    this.url = ''
    this.hidden = false
    this.status = menuStatusEnum.enable
    this.blocPermission = false
  }
}

export function menuList(postId?: number) {
  return request({
    url: '/menu/list',
    method: 'get',
    params: { postId }
  })
}

export function menuSave(data: menuInfo) {
  let str = data.id? '/edit': '/add'
  return request({
    url: '/menu' + str,
    method: 'post',
    data
  })
}