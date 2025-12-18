import request from '@/utils/request.js'

export function getPurchaseInStockList(query) {
    return request({
        url: '/stock/purchaseInStockOrder/list',
        method: 'get',
        params: query
    })
}

export function getPurchaseInStockDetailList(purchaseInStockOrderId) {
    return request({
        url: '/stock/purchaseInStockOrder/detail/list?purchaseInStockOrderId=' + purchaseInStockOrderId,
        method: 'get'
    })
}