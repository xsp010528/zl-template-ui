import request from '@/utils/request'

export function getOrderDetialList(query) {
    return request({
        url: '/production/orderDetail/list',
        method: 'get',
        params: query
    })
}

//生成工单
export function generateOrder(data) {
    return request({
        url: '/production/orderDetail/generateOrderV2',
        method: 'post',
        data: data
    })
}

//合并生产--生成
export function mergeOrderNoCommit(data) {
    return request({
        url: '/production/orderDetail/mergeV2',
        method: 'post',
        data: data
    })
}

//合并生产--保存
export function mergeOrderCommit(data) {
    return request({
        url: '/production/orderDetail/commitMergeOrder',
        method: 'post',
        data: data
    })
}


//拆分生产
export function splitOrder(data) {
    return request({
        url: '/production/orderDetail/splitV2',
        method: 'post',
        data: data
    })
}

// 修改销售订单
export function update(data) {
    return request({
        url: '/production/orderDetail/update',
        method: 'put',
        data: data
    })
}

