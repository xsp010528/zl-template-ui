import request from '@/utils/request'

// 添加备件
export function addPart(data) {
    return request({
        url: '/factory/equipmentModel/part/add',
        method: 'post',
        data: data
    })
}

// 更新备件
export function updatePart(data) {
    return request({
        url: '/factory/equipmentModel/part/update',
        method: 'put',
        data: data
    })
}

// 分页获取备件列表
export function getPartList(query) {
    return request({
        url: '/factory/equipmentModel/part/list',
        method: 'get',
        params: query
    })
}

//增加库存
export function addStockNum(data) {
    return request({
        url: '/factory/equipmentModel/part/addStockNum',
        method: 'post',
        data: data
    })
}

// 删除机台设备
export function deletePart(partId) {
    return request({
        url: '/factory/equipmentModel/part/delete?id=' + partId,
        method: 'delete'
    })
}

