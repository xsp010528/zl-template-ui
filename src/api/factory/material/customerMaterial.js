import request from '@/utils/request.js'

// 查询物料信息详细
export function getCustomerMaterialInfo(query) {
    return request({
        url: '/factory/productModel/customerMaterial/getCustomerMaterialInfo',
        method: 'get',
        params: query
    })
}

export function addCustomerMaterial(data) {
    return request({
        url: '/factory/productModel/customerMaterial/add',
        method: 'post',
        data: data
    })
}

export function updateCustomerMaterial(data) {
    return request({
        url: '/factory/productModel/customerMaterial/update',
        method: 'put',
        data: data
    })
}

export function getCustomerMaterialList(query) {
    return request({
        url: '/factory/productModel/customerMaterial/list',
        method: 'get',
        params: query
    })
}

export function deleteCustomerMaterial(customerMaterialId) {
    return request({
        url: '/factory/productModel/customerMaterial/delete?id=' + customerMaterialId,
        method: 'delete'
    })
}
