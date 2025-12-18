import request from '@/utils/request'

// 生成保养计划
export function generateMaintenancePlan(data) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenancePlan/generateMaintenancePlan',
        method: 'post',
        data: data
    })
}

export function getMaintenancePlanList(query) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenancePlan/list',
        method: 'get',
        params: query
    })
}

export function getMaintenancePlanDetailList(query) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenancePlan/detail/list',
        method: 'get',
        params: query
    })
}

export function startMaintenance(data) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenancePlan/startMaintenance',
        method: 'post',
        data: data
    })
}

export function endMaintenance(data) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenancePlan/endMaintenance',
        method: 'post',
        data: data
    })
}
