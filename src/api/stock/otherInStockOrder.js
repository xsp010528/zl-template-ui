import request from '@/utils/request'


export function getOtherInStockOrderList(query) {
    return request({
        url: '/stock/otherInStockOrder/lists',
        method: 'get',
        params: query
    })
}