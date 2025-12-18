import request from '@/utils/request.js'

// 添加物料
export function addMaterial(data) {
  return request({
    url: '/basis/materialInfo/add',
    method: 'post',
    data: data
  })
}

// 更新物料
export function updateMaterial(data) {
  return request({
    url: '/basis/materialInfo/update',
    method: 'put',
    data: data
  })
}

// 分页获取物料列表
export function getMaterialList(query) {
    return request({
        url: '/basis/materialInfo/materials',
        method: 'get',
        params: query
    })
}

// 获取所有物料列表
export function getAllMaterialList(query) {
    return request({
        url: '/basis/materialInfo/allMaterial',
        method: 'get',
        params: query
    })
}


// 获取物料下拉
export function getMaterialSelect() {
    return request({
        url: '/basis/materialInfo/select',
        method: 'get'
    })
}

// 查询物料信息详细
export function getMaterialInfo(query) {
    return request({
        url: '/basis/materialInfo/info',
        method: 'get',
        params: query
    })
}
