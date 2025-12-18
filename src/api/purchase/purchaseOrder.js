import request from '@/utils/request'


// 获取直接调拨单列表
export function getPurchaseOrderList(query) {
    return request({
        url: '/purchase/purchaseOrder/lists',
        method: 'get',
        params: query
    })
}

