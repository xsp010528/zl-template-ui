import request from '@/utils/request'

// 获取客商列表
export function getCustomerList(query) {
    return request({
        url: '/sale/customer/list',
        method: 'get',
        params: query
    })
}

// 查询客商下拉
export function getCustomerSelect() {
    return request({
        url: '/sale/customer/select',
        method: 'get'
    })
}
export function addCustomer(data) {
    return request({
        url: '/sale/customer',
        method: 'post',
        data: data
    })
}

// 修改销售订单
export function updateCustomer(data) {
    return request({
        url: '/sale/customer',
        method: 'put',
        data: data
    })
}

// 下载客户信息导入模板
export function downCustomerImportTemplate() {
    return request({
        url: '/sale/customer/template',
        method: 'get',
        responseType: 'blob'
    })
}


// 导入客户信息
export function importCustomer(data) {
    return request({
        url: '/sale/customer/import',
        method: 'post',
        data: data
    })
}

