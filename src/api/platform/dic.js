import request from '@/utils/request'

export function addDic(data) {
    return request({
        url: '/platform/dic/add',
        method: 'post',
        data: data
    })
}

export function deleteDic(dicId) {
    return request({
        url: '/platform/dic/delete?id=' + dicId,
        method: 'delete',
    })
}

export function updateDic(data) {
    return request({
        url: '/platform/dic/update',
        method: 'post',
        data: data
    })
}

export function getDicPage(query) {
    return request({
        url: '/platform/dic/page',
        method: 'get',
        params: query
    })
}
