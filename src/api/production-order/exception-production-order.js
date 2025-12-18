// 分页获取工序列表
import request from "@/utils/request.js";


// 获取异常生产工单表
export function getExceptionProductionOrderList(query) {
    return request({
        url: '/productionOrder/exceptionOrder/list',
        method: 'get',
        params: query
    })
}


// 工单转单
export function transferProductionOrder(data) {
    return request({
        url: '/productionOrder/exceptionOrder/transferOrder',
        method: 'post',
        data: data
    })
}

// 获取生产数据
export function getProductionData(query) {
    return request({
        url: '/productionOrder/exceptionOrder/getProductionData',
        method: 'get',
        params: query
    })
}




