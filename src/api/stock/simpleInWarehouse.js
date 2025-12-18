import request from '@/utils/request'

// 获取简单生产入库列表
export function getSimpleInWarehouseList(query) {
    return request({
        url: '/stock/simpleInWarehouse/list',
        method: 'get',
        params: query
    })
}

export function addSimpleInWarehouse(data) {
    return request({
        url: '/stock/simpleInWarehouse/add',
        method: 'post',
        data: data
    })
}

// 修改销售订单
export function updateSimpleInWarehouse(data) {
    return request({
        url: '/stock/simpleInWarehouse/update',
        method: 'put',
        data: data
    })
}

export function downSimpleInWarehouseImportTemplate() {
    return request({
        url: '/stock/simpleInWarehouse/template',
        method: 'get',
        responseType: 'blob'
    })
}


// 导入客户信息
export function importSimpleInWarehouse(data) {
    return request({
        url: '/stock/simpleInWarehouse/import',
        method: 'post',
        data: data
    })
}

export function exportSimplePicking(data) {
    return request({
        url: '/stock/simpleInWarehouse/export',
        method: 'post',
        data: data,
        responseType: 'blob'
    })
}


export function generateSimplePicking(data) {
    return request({
        url: '/stock/simpleInWarehouse/generate',
        method: 'post',
        data: data
    })
}

export function delSimpleInWarehouse(id) {
    return request({
        url: '/stock/simpleInWarehouse/delete?id=' + id,
        method: 'delete'
    })
}


