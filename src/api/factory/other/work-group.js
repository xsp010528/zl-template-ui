import request from '@/utils/request'

// 查询班组列表
export function getWorkGroupList(query) {
    return request({
        url: '/factory/workGroup/list',
        method: 'get',
        params: query
    })
}

export function addWorkGroup(data) {
    return request({
        url: '/factory/workGroup/add',
        method: 'post',
        data: data
    })
}

// 删除班组
export function deleteWorkGroup(workGroupId) {
    return request({
        url: '/factory/workGroup/delete?id=' + workGroupId,
        method: 'delete'
    })
}

// 修改班组
export function updateWorkGroup(data) {
    return request({
        url: '/factory/workGroup/update',
        method: 'put',
        data: data
    })
}