import request from '@/utils/request'


export function listByInStockId(query) {
    return request({
        url: '/stock/productionPickOrder/listByInStockId',
        method: 'get',
        params: query
    })
}

export function selectProductionPickOrder(data) {
    return request({
        url: '/stock/productionPickOrder/selectProductionPickOrder',
        method: 'post',
        data: data
    })
}


//更新替换料
export function replacePickMaterial(data) {
    return request({
        url: '/production/execute/replacePickMaterial',
        method: 'post',
        data: data
    })
}

//替换领料明细
export function replacePickMaterialDetail(data) {
    return request({
        url: '/production/execute/replacePickMaterialDetail',
        method: 'post',
        data: data
    })
}