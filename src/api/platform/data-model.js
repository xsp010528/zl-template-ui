import request from '@/utils/request'

export function addTable(data) {
    return request({
        url: '/platform/table/add',
        method: 'post',
        data: data
    })
}

export function deleteTable(query) {
    return request({
        url: '/platform/table/delete',
        method: 'delete',
        params: query
    })
}

export function updateTable(data) {
    return request({
        url: '/platform/table',
        method: 'put',
        data: data
    })
}

export function getTableList(query) {
    return request({
        url: '/platform/table/page',
        method: 'get',
        params: query
    })
}

export function getTableColumnList(query) {
    return request({
        url: '/platform/table/column/list',
        method: 'get',
        params: query
    })
}
