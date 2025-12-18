import request from '@/utils/request'

// 添加物料
export function addEquipment(data) {
  return request({
    url: '/factory/equipmentModel/equipment/add',
    method: 'post',
    data: data
  })
}

// 更新物料
export function updateEquipment(data) {
  return request({
    url: '/factory/equipmentModel/equipment/update',
    method: 'put',
    data: data
  })
}

// 分页获取物料列表
export function getEquipmentList(query) {
    return request({
        url: '/factory/equipmentModel/equipment/list',
        method: 'get',
        params: query
    })
}


export function getEquipmentSelect() {
    return request({
        url: '/factory/equipmentModel/equipment/select',
        method: 'get'
    })
}

// 删除机台设备
export function deleteEquipment(equipmentId) {
    return request({
        url: '/factory/equipmentModel/equipment/delete?id=' + equipmentId,
        method: 'delete'
    })
}

export function updateEquipmentStatus(data) {
    return request({
        url: '/factory/equipmentModel/equipment/status',
        method: 'post',
        data: data
    })
}


