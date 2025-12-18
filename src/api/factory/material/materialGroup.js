import request from '@/utils/request.js'

// 获取物料下拉
export function getMaterialGroupSelect() {
    return request({
        url: '/basis/materialGroup/select',
        method: 'get'
    })
}


// 新增存货类别
export function addMaterialGroup(data) {
    return request({
        url: '/basis/materialGroup/add',
        method: 'post',
        data: data
    })
}

// 修改存货类别
export function updateMaterialGroup(data) {
    return request({
        url: '/basis/materialGroup/update',
        method: 'put',
        data: data
    })
}

// 分页查询存货类别列表
export function listMaterialGroup(query) {
    return request({
        url: '/basis/materialGroup/list',
        method: 'get',
        params: query
    })
}

// 查询所有存货类别
export function allListMaterialGroup(query) {
    return request({
        url: '/basis/materialGroup/allList',
        method: 'get',
        params: query
    })
}

// 删除存货类别
export function delMaterialGroup(id) {
    return request({
        url: '/basis/materialGroup/delete?id=' + id,
        method: 'delete'
    })
}


export function getMaterialGroupTree() {
    return request({
        url: '/basis/materialGroup/tree',
        method: 'get'
    })
}
