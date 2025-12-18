import request from '@/utils/request'

export function addPosition(data) {
    return request({
        url: '/system/position/add',
        method: 'post',
        data: data
    })
}

export function deletePosition(positionId) {
    return request({
        url: '/system/position/delete?id=' + positionId,
        method: 'delete'
    })
}

export function updatePosition(data) {
    return request({
        url: '/system/position/update',
        method: 'post',
        data: data
    })
}

export function patchPositionPermission(data) {
    return request({
        url: '/system/position/permission',
        method: 'post',
        data: data
    })
}

export function getPositionList(query) {
    return request({
        url: '/system/position/page',
        method: 'get',
        params: query
    })
}

export function getPositionSelect() {
    return request({
        url: '/system/position/select',
        method: 'get',
    })
}

export function getPositionPermission(positionId) {
    return request({
        url: '/system/position/permission?id=' + positionId,
        method: 'get'
    })
}
