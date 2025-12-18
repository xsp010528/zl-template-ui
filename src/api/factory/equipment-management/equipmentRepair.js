import request from '@/utils/request'

export function getEquipmentRepairList(query) {
    return request({
        url: '/factory/equipmentModel/equipmentRepair/list',
        method: 'get',
        params: query
    })
}