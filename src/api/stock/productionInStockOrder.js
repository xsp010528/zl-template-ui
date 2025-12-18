import request from '@/utils/request'

//分页获取
export function getProductionInStockOrderList(query) {
    return request({
        url: '/stock/productionInStockOrder/lists',
        method: 'get',
        params: query
    })
}

//获取入库全部信息不分页
export function getProductionInStockList(data) {
    return request({
        url: '/stock/productionInStockOrder/listByProductionOrder',
        method: 'post',
        data: data
    })
}

