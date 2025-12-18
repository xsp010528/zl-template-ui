import request from '@/utils/request'

export function getCountLossOrderList(query) {
    return request({
        url: '/stock/countLossOrder/lists',
        method: 'get',
        params: query
    })
}