import request from '@/utils/request'


export function getOtherOutStockOrderList(query) {
    return request({
        url: '/stock/otherOutStockOrder/lists',
        method: 'get',
        params: query
    })
}