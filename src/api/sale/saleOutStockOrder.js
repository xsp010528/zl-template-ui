import request from '@/utils/request.js'

export function getSaleOutStockList(query) {
    return request({
        url: '/stock/saleOutStockOrder/list',
        method: 'get',
        params: query
    })
}

export function getSaleOutStockDetailList(saleOutStockOrderId) {
    return request({
        url: '/stock/saleOutStockOrder/detail/list?saleOutStockOrderId=' + saleOutStockOrderId,
        method: 'get'
    })
}