import request from '@/utils/request'


export function getInventoryList(query) {
    return request({
        url: '/stock/inventory/list',
        method: 'get',
        params: query
    })
}