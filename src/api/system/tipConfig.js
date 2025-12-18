import request from '@/utils/request'

export function addTipConfig(data) {
    return request({
        url: '/system/tipConfig/add',
        method: 'post',
        data: data
    })
}

export function updateTipConfig(data) {
    return request({
        url: '/system/tipConfig/update',
        method: 'put',
        data: data
    })
}

export function updateTipConfigStatus(data) {
    return request({
        url: '/system/tipConfig/status',
        method: 'post',
        data: data
    })
}

export function getTipConfigPage(query) {
    return request({
        url: '/system/tipConfig/list',
        method: 'get',
        params: query
    })
}

export function delTipConfig(id) {
    return request({
        url: '/system/tipConfig/delete?id=' + id,
        method: 'delete'
    })
}