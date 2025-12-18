import request from "@/utils/request.js";

// 获取生产工单甘特图
export function getProductionOrderGantList(query) {
    return request({
        url: '/visualScheduling/productionOrderGantList',
        method: 'get',
        params: query
    })
}

// 获取工序工单甘特图
export function getProcessOrderGantList(query) {
    return request({
        url: '/visualScheduling/processOrderGantList',
        method: 'get',
        params: query
    })
}







