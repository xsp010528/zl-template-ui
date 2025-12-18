import request from '@/utils/request'

// 新增设备组
export function addEquipmentGroup(data) {
    return request({
        url: '/factory/equipmentModel/equipmentGroup/add',
        method: 'post',
        data: data
    })
}

// 删除设备组
export function deleteEquipmentGroup(equipmentGroupId) {
    return request({
        url: '/factory/equipmentModel/equipmentGroup/delete?id=' + equipmentGroupId,
        method: 'delete'
    })
}

// 修改设备组
export function updateEquipmentGroup(data) {
    return request({
        url: '/factory/equipmentModel/equipmentGroup/update',
        method: 'put',
        data: data
    })
}

// 分页获取设备组列表
export function getEquipmentGroupList(query) {
    return request({
        url: '/factory/equipmentModel/equipmentGroup/list',
        method: 'get',
        params: query
    })
}

// 获取设备组下拉
export function getEquipmentGroupSelect() {
    return request({
        url: '/factory/equipmentModel/equipmentGroup/select',
        method: 'get'
    })
}

// 获取设备组关联的设备列表
export function getEquipmentGroupDetailList(equipmentGroupId) {
    return request({
        url: '/factory/equipmentModel/equipmentGroup/detail/list?equipmentGroupId=' + equipmentGroupId,
        method: 'get'
    })
}
