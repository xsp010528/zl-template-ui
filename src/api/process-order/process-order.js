import request from "@/utils/request.js";

// 获取底径工序工单
export function getDjProcessOrderList(query) {
    return request({
        url: '/processOrder/djProcessOrder/list',
        method: 'get',
        params: query
    })
}
// 删除工序工单
export function deleteProcessOrder(query) {
    return request({
        url: '/processOrder/delete',
        method: 'delete',
        params: query
    });
}

// 获取绒经工序工单
export function getRjProcessOrderList(query) {
    return request({
        url: '/processOrder/rjProcessOrder/list',
        method: 'get',
        params: query
    })
}

// 获取织布工序工单
export function getZbProcessOrderList(query) {
    return request({
        url: '/processOrder/zbProcessOrder/list',
        method: 'get',
        params: query
    })
}

// 工序工单排产
export function processOrderProduction(query) {
    return request({
        url: '/processOrder/productionErp',
        method: 'get',
        params: query
    })
}

// 工序工单撤销排产
export function processOrderCancelProduction(query) {
    return request({
        url: '/processOrder/cancelProductionErp',
        method: 'get',
        params: query
    })
}

// 工序工单设备变更
export function processOrderChangeEquipment(data) {
    return request({
        url: '/processOrder/changeEquipment',
        method: 'post',
        data: data
    })
}

// 工序工单修改备注
export function processOrderChangeRemark(data) {
    return request({
        url: '/processOrder/changeRemark',
        method: 'post',
        data: data
    })
}


// 获取所有工序工单
export function getProductionProcessOrderList(query) {
    return request({
        url: '/processOrder/list',
        method: 'get',
        params: query
    })
}

// 报工单查询
export function getReportOrderByProcessOrderId(query) {
    return request({
        url: '/processOrder/query/getReportOrderByProcessOrderId',
        method: 'get',
        params: query
    })
}

// 领料单明细查询
export function getPickOrderDetailByProcessOrderId(query) {
    return request({
        url: '/processOrder/query/getPickOrderDetailByProcessOrderId',
        method: 'get',
        params: query
    })
}

// 入库单明细查询
export function getInStockOrderDetailByProcessOrderId(query) {
    return request({
        url: '/processOrder/query/getInStockOrderDetailByProcessOrderId',
        method: 'get',
        params: query
    })
}

// 补全领料单未领数量
export function supplementUnclaimedPickedOrder(data) {
    return request({
        url: '/production/execute/supplementUnclaimedPickedOrder',
        method: 'post',
        data: data
    })
}

// 撤销领料
export function revokePickStock(data) {
    return request({
        url: '/production/execute/revokePickStock',
        method: 'post',
        data: data
    })
}

//撤销入库
export function revokeInStock(data) {
    return request({
        url: '/production/execute/revokeInStock',
        method: 'post',
        data: data
    })
}


















