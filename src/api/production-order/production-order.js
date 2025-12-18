// 分页获取工序列表
import request from "@/utils/request.js";

// 获取生产工单表
export function getProductionOrderList(query) {
    return request({
        url: '/productionOrder/productionOrder/list',
        method: 'get',
        params: query
    })
}

// 筛选生产工单表
export function queryProductionOrderList(query) {
    return request({
        url: '/productionOrder/queryOrder/list',
        method: 'get',
        params: query
    })
}

// 生产工单异常处理
export function exceptionProductionOrder(query) {
    return request({
        url: '/productionOrder/productionOrder/exception',
        method: 'get',
        params: query
    })
}

// 获取底径工单表
export function getDjProductionOrderList(query) {
    return request({
        url: '/productionOrder/djProductionOrder/list',
        method: 'get',
        params: query
    })
}

// 新增底径工单
export function addDjProductionOrder(data) {
    return request({
        url: '/productionOrder/djProductionOrder/add',
        method: 'post',
        data: data
    })
}

// 修改底径工单
export function updateDjProductionOrder(data) {
    return request({
        url: '/productionOrder/djProductionOrder/update',
        method: 'put',
        data: data
    })
}

// 删除底径生产工单
export function deleteDjProductionOrder(productionOrderId) {
    return request({
        url: '/productionOrder/djProductionOrder/delete?id=' + productionOrderId,
        method: 'delete'
    })
}

// 删除生产工单
export function deleteProcessOrder(query) {
    return request({
        url: '/productionOrder/productionOrder/delete',
        method: 'delete',
        params: query
    });
}

// 同步物料信息(ERP)
export function syncMaterialInfo(query) {
    return request({
        url: '/productionOrder/productionOrder/syncMaterialInfo',
        method: 'post',
        data: query
    })
}



// 通过工单id获取工单明细表
export function getProductionOrderDetailList(query) {
    return request({
        url: '/productionOrder/productionOrder/detailList',
        method: 'get',
        params: query
    })
}

// 根据物料分组查询物料
export function getMaterialListByGroup(query) {
    return request({
        url: '/productionOrder/productionOrder/getMaterialListByGroup',
        method: 'post',
        data: query
    })
}

// 获取生产工单的关联子集(ERP)
export function getOrderByErp(data) {
    return request({
        url: '/productionOrder/productionOrder/getOrderByErp',
        method: 'post',
        data: data
    })
}


// 绒经织布手动排程生成机台计划
export function generateRjZbProcessOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/generateRjZbProcessOrder',
        method: 'post',
        data: data
    })
}

// 手动排程（ERP）
export function handleProcessOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/handleProcessOrder',
        method: 'post',
        data: data
    })
}

// 生产工单自动排程
export function scheduleProductionOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/scheduleProductionOrder',
        method: 'post',
        data: data
    })
}


// 根据bomId找到明细中的物料
export function getMaterialByBomIdAndMaterialGroupCode(query) {
    return request({
        url: '/productionOrder/productionOrder/getMaterialByBomIdAndMaterialGroupCode',
        method: 'get',
        params: query
    })
}

// 新增备库工单
export function mtsAddProductionOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/mtsAdd',
        method: 'post',
        data: data
    })
}



// 修改备库工单
export function mtsUpdateProductionOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/mtsUpdate',
        method: 'put',
        data: data
    })
}

// 取消工单
export function cancelProductionOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/cancel',
        method: 'post',
        data: data
    })
}

export function forcedEndOrder(data) {
    return request({
        url: '/productionOrder/productionOrder/forcedEnd',
        method: 'post',
        data: data
    })
}

// 生产物料统计
export function productionMaterialCountList(query) {
    return request({
        url: '/productionOrder/queryOrder/productionMaterialCountList',
        method: 'get',
        params: query
    })
}


// 未领料物料汇总
export function unfinishedReceiveMaterialList(query) {
    return request({
        url: '/productionOrder/queryOrder/unfinishedReceiveMaterialList',
        method: 'get',
        params: query
    })
}







