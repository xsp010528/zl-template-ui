import request from '@/utils/request.js'

export function getPurchaseOutStockList(query) {
    return request({
        url: '/stock/purchaseOutStockOrder/list',
        method: 'get',
        params: query
    })
}

export function getPurchaseOutStockDetailList(purchaseOutStockOrderId) {
    return request({
        url: '/stock/purchaseOutStockOrder/detail/list?purchaseOutStockOrderId=' + purchaseOutStockOrderId,
        method: 'get'
    })
}