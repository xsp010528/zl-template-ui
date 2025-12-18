import request from '@/utils/request'

// 获取设备列表
export function getDeviceList(query) {
    return request({
        url: '/data/device/list',
        method: 'get',
        params: query
    })
}

// 查询设备下拉
export function getDeviceSelect() {
    return request({
        url: '/data/device/select',
        method: 'get'
    })
}

// 新增设备信息
export function addDevice(data) {
    return request({
        url: '/data/device/add',
        method: 'post',
        data: data
    })
}
// 修改设备信息
export function updateDevice(data) {
    return request({
        url: '/data/device/update',
        method: 'put',
        data: data
    })
}

// 下载设备信息导入模板
export function downDeviceImportTemplate() {
    return request({
        url: '/data/device/template',
        method: 'get',
        responseType: 'blob'
    })
}


// 导入设备信息
export function importDevice(data) {
    return request({
        url: '/data/device/import',
        method: 'post',
        data: data
    })
}

// 获取机台编码
export function getEquipmentCodes() {
    return request({
        url: '/data/device/code',
        method: 'get'
    })
}






