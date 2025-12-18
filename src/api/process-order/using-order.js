import request from "@/utils/request.js";

// 分页获取用料清单
export function getPageUsingOrder(query) {
    return request({
        url: '/processOrder/usingOrder/getPageUsingOrder',
        method: 'get',
        params: query
    })
}

// 获取用料清单明细
export function getUsingOrderDetail(query) {
    return request({
        url: '/processOrder/usingOrder/getUsingOrderDetail',
        method: 'get',
        params: query
    })
}

export function deleteUsingOrder(query) {
    return request({
        url: '/processOrder/usingOrder/deleteUsingOrder',
        method: 'delete',
        params: query
    });
}










