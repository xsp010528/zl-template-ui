import request from '@/utils/request'

export function addRjCapacity(data) {
    return request({
        url: '/factory/capacity/rjCapacity/add',
        method: 'post',
        data: data
    })
}

export function updateRjCapacity(data) {
    return request({
        url: '/factory/capacity/rjCapacity/update',
        method: 'put',
        data: data
    })
}

export function getRjCapacityList(query) {
    return request({
        url: '/factory/capacity/rjCapacity/list',
        method: 'get',
        params: query
    })
}

// 删除机台设备
export function deleteRjCapacity(equipmentId) {
    return request({
        url: '/factory/capacity/rjCapacity/delete?id=' + equipmentId,
        method: 'delete'
    })
}