import request from '@/utils/request'

export function addMaintenanceItems(data) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenanceItems/add',
        method: 'post',
        data: data
    })
}

export function updateMaintenanceItems(data) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenanceItems/update',
        method: 'put',
        data: data
    })
}

export function getMaintenanceItemsList(query) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenanceItems/list',
        method: 'get',
        params: query
    })
}

export function getMaintenanceItemsLists(query) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenanceItems/byEquipmentCategoryId',
        method: 'get',
        params: query
    })
}

export function deleteMaintenanceItems(id) {
    return request({
        url: '/factory/equipmentModel/equipmentMaintenanceItems/delete?id=' + id,
        method: 'delete'
    })
}