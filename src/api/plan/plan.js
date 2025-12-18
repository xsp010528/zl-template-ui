// 分页获取工序列表
import request from "@/utils/request.js";

// 获取底径机台计划
export function getDjEquipmentPlanList(query) {
    return request({
        url: '/plan/djPlan/list',
        method: 'get',
        params: query
    })
}
// 删除机台计划
export function deleteEquipmentPlan(equipmentPlanId) {
    return request({
        url: '/plan/delete?id=' + equipmentPlanId,
        method: 'delete'
    })
}

// 获取绒经机台计划
export function getRjEquipmentPlanList(query) {
    return request({
        url: '/plan/rjPlan/list',
        method: 'get',
        params: query
    })
}

// 获取织布机台计划
export function getZbEquipmentPlanList(query) {
    return request({
        url: '/plan/zbPlan/list',
        method: 'get',
        params: query
    })
}

// 机台计划排产
export function equipmentPlanProduction(query) {
    return request({
        url: '/plan/production',
        method: 'get',
        params: query
    })
}

// 机台计划撤销排产
export function equipmentPlanCancelProduction(query) {
    return request({
        url: '/plan/cancelProduction',
        method: 'get',
        params: query
    })
}

// 机台计划设备变更
export function equipmentPlanChangeEquipment(data) {
    return request({
        url: '/plan/changeEquipment',
        method: 'post',
        data: data
    })
}