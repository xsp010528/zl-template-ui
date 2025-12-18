import request from '@/utils/request'

// 新增班次
export function addWorkShift(data) {
    return request({
        url: '/factory/workShift/add',
        method: 'post',
        data: data
    })
}

// 删除班次
export function deleteWorkShift(workShiftId) {
    return request({
        url: '/factory/workShift/delete?id=' + workShiftId,
        method: 'delete'
    })
}

// 修改班次
export function updateWorkShift(data) {
    return request({
        url: '/factory/workShift/update',
        method: 'put',
        data: data
    })
}

// 查询班次列表
export function getWorkShiftList(query) {
    return request({
        url: '/factory/workShift/shifts',
        method: 'get',
        params: query
    })
}

// 查询班次下拉
export function getWorkShiftSelect() {
    return request({
        url: '/factory/workShift/select',
        method: 'get'
    })
}
