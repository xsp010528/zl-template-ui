import request from '@/utils/request'

// 添加物料
export function addEquipmentCategory(data) {
    return request({
        url: '/factory/equipmentModel/equipmentCategory/add',
        method: 'post',
        data: data
    })
}

// 更新物料
export function updateEquipmentCategory(data) {
    return request({
        url: '/factory/equipmentModel/equipmentCategory/update',
        method: 'put',
        data: data
    })
}

// 分页获取设备类别列表
export function getEquipmentCategoryList(query) {
    return request({
        url: '/factory/equipmentModel/equipmentCategory/list',
        method: 'get',
        params: query
    })
}


export function getEquipmentCategorySelect() {
    return request({
        url: '/factory/equipmentModel/equipmentCategory/select',
        method: 'get'
    })
}

// 删除机台设备
export function deleteEquipmentCategory(equipmentCategoryId) {
    return request({
        url: '/factory/equipmentModel/equipmentCategory/delete?id=' + equipmentCategoryId,
        method: 'delete'
    })
}

