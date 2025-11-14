import request from '@/utils/request'

export type loginType = {
    loginID: string,
    password: string
}


export function signIn(data: loginType) {
    return request({
        url: '/login',
        method: 'post',
        data,
        exLink: true
    })
}

export type menuType = {
    blocPermission?: boolean;
    label?: any,
    levels: number
    code: string,
    icon: string,
    isMenu: boolean,
    name: string,
    url: string,
    menuTree: menuType[] | null,
    breadcrumbs?: string[],
}

export interface userInfo {
    name: string,
    avatar: string,
    token?: string | null,
    menu?: menuType[],
    id?: number,
    phone: string,
    sex: string | null,
    status: number
    email: string,
    birthday: string | null | undefined,
}

export class User implements userInfo {
    name: string
    avatar: string
    id?: number
    sex: string | null
    phone: string
    status: number
    email: string
    birthday: string | null | undefined
    constructor() {
        this.name = ''
        this.avatar = ''
        this.phone = ''
        this.status = 1
        this.sex = null
        this.email = ''
        this.birthday = null
    }
}

export function userList(query: {
    pageIndex: number,
    pageSize: number
}) {
    return request({
        url: '/user/list',
        method: 'get',
        params: query
    })
}

export function userSave(data: userInfo) {
    let str = data.id ? '/edit' : '/add'
    return request({
        url: '/user' + str,
        method: 'post',
        data
    })
}

export function userDel(userId: number) {
    return request({
        url: '/user/delete',
        method: 'post',
        params: { userId }
    })
}

export function userChangePwd(data: {
    oldPwd: string,
    newPwd: string
}) {
    return request({
        url: '/user/changepwd',
        method: 'post',
        data
    })
}

export function userResetPwd(userId: number) {
    return request({
        url: '/user/resetpwd',
        method: 'post',
        params: { userId }
    })
}

export function userInfos() {
    return request({
        url: '/userinfo',
        method: 'get'
    })
}
export function userWithOutCompany<T extends { pageIndex: number, pageSize: number }>(params: T) {
    return request({
        url: '/user/nocompanylist',
        method: 'get',
        params
    })
}