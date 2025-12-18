import request from '@/utils/request'

export function addUser(data) {
    return request({
        url: '/system/user/add',
        method: 'post',
        data: data
    })
}

export function updateUser(data) {
    return request({
        url: '/system/user/update',
        method: 'post',
        data: data
    })
}

export function updateUserStatus(data) {
    return request({
        url: '/system/user/status',
        method: 'post',
        data: data
    })
}

export function patchUserPassword(data) {
    return request({
        url: '/system/user/password',
        method: 'post',
        data: data
    })
}

export function getUserPage(query) {
    return request({
        url: '/system/user/page',
        method: 'get',
        params: query
    })
}

export function getUserByUserId(userId) {
    return request({
        url: '/system/user/byUserId?userId=' + userId,
        method: 'get',
    })
}

export function getUserSelect(query) {
    return request({
        url: '/system/user/select',
        method: 'get',
        params: query
    })
}
