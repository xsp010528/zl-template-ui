import request from '@/utils/request'

export function getSupplierList(query) {
    return request({
        url: '/purchase/supplier/list',
        method: 'get',
        params: query
    })
}

export function getSupplierSelect() {
    return request({
        url: '/purchase/supplier/select',
        method: 'get'
    })
}
export function addSupplier(data) {
    return request({
        url: '/purchase/supplier',
        method: 'post',
        data: data
    })
}

export function updateSupplier(data) {
    return request({
        url: '/purchase/supplier',
        method: 'put',
        data: data
    })
}



