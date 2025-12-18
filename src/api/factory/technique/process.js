import request from '@/utils/request'

// 新增工序
export function addProcess(data) {
    return request({
        url: '/factory/craftModel/process/add',
        method: 'post',
        data: data
    })
}

// 删除工序
export function deleteProcess(processId) {
    return request({
        url: '/factory/craftModel/process/delete?id=' + processId,
        method: 'delete'
    })
}

// 修改工序
export function updateProcess(data) {
    return request({
        url: '/factory/craftModel/process/update',
        method: 'put',
        data: data
    })
}

// 分页获取工序列表
export function getProcessList(query) {
    return request({
        url: '/factory/craftModel/process/page',
        method: 'get',
        params: query
    })
}

// 获取工序下拉
export function getProcessSelect() {
    return request({
        url: '/factory/craftModel/process/select',
        method: 'get'
    })
}

// 根据工艺id获取工序下拉
export function getProcessByRouteIdSelect(routeId) {
    return request({
        url: '/factory/craftModel/routeProcess/select?routeId=' + routeId,
        method: 'get'
    })
}

// 获取工序关联的设备ID列表
export function getProcessEquipmentIdList(processId) {
    return request({
        url: '/factory/craftModel/processEquipment/list?processId=' + processId,
        method: 'get',
    })
}

export function getProcessEquipmentListSelect(processId) {
    return request({
        url: '/factory/processes/' + processId + '/equipments/select',
        method: 'get',
    })
}
