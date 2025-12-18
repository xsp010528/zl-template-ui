import request from '@/utils/request.js'

export function getSaleInStockList(query) {
    return request({
        url: '/stock/saleInStockOrder/list',
        method: 'get',
        params: query
    })
}

export function getSaleInStockDetailList(saleInStockOrderId) {
    return request({
        url: '/stock/saleInStockOrder/detail/list?saleInStockOrderId=' + saleInStockOrderId,
        method: 'get'
    })
}