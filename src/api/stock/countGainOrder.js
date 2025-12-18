import request from '@/utils/request'


export function getCountGainOrderList(query) {
    return request({
        url: '/stock/countGainOrder/lists',
        method: 'get',
        params: query
    })
}