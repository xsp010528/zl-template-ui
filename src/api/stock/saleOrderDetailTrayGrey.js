import request from '@/utils/request'
// 查询仓库下拉
export function getStockSelect() {
    return request({
        url: '/stock/stock/select',
        method: 'get'
    })
}

export function firstFloorGreyQuery(query) {
    return request({
        url: '/production/greyDelivery/firstFloorGreyQuery',
        method: 'get',
        params: query
    })
}

export function orderDetailOfTray(query) {
    return request({
        url: '/production/greyDelivery/orderDetailOfTray',
        method: 'get',
        params: query
    })
}