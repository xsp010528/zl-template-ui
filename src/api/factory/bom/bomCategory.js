import request from '@/utils/request'

// 添加bom
export function addBomCategory(data) {
    return request({
        url: '/factory/productModel/bomCategory/add',
        method: 'post',
        data: data
    })
}

// 更新bom
export function updateBomCategory(data) {
    return request({
        url: '/factory/productModel/bomCategory/update',
        method: 'put',
        data: data
    })
}

// 分页获取bom列表
export function getBomCategoryList(query) {
    return request({
        url: '/factory/productModel/bomCategory/list',
        method: 'get',
        params: query
    })
}


export function getBomCategorySelect() {
    return request({
        url: '/factory/productModel/bomCategory/select',
        method: 'get'
    })
}

// 删除机台设备
export function deleteBomCategory(bomCategoryId) {
    return request({
        url: '/factory/productModel/bomCategory/delete?id=' + bomCategoryId,
        method: 'delete'
    })
}

// 根据bom类别获取bomList
export function getBomListByBomCategory(query) {
    return request({
        url: '/factory/productModel/bomCategory/listByBomCategory',
        method: 'get',
        params: query
    })
}

















