import request from "@/utils/request.js";

export function getSampleOrderList(query) {
    return request({
        url: '/productionOrder/sampleOrder/list',
        method: 'get',
        params: query
    })
}

export function addSampleOrder(data) {
    return request({
        url: '/productionOrder/sampleOrder/add',
        method: 'post',
        data: data
    })
}

export function updateSampleOrder(data) {
    return request({
        url: '/productionOrder/sampleOrder/update',
        method: 'put',
        data: data
    })
}

export function deleteSampleOrder(productionOrderId) {
    return request({
        url: '/productionOrder/sampleOrder/delete?id=' + productionOrderId,
        method: 'delete'
    })
}

export function completeSampleOrder(data) {
    return request({
        url: '/productionOrder/sampleOrder/complete',
        method: 'post',
        data: data
    })
}