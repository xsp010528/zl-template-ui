import request from '@/utils/request.js'

// 查询单位信息列表
export function listUnitInformation(query) {
  return request({
    url: '/basis/unit/units',
    method: 'get',
    params: query
  })
}

// 查询单位信息详细
export function getUnitInformation(id) {
  return request({
    url: '/basis/unit/unitInformation/' + id,
    method: 'get'
  })
}

// 新增单位信息
export function addUnitInformation(data) {
  return request({
    url: '/basis/unit/add',
    method: 'post',
    data: data
  })
}

// 修改单位信息
export function updateUnitInformation(data) {
  return request({
    url: '/basis/unit/update',
    method: 'put',
    data: data
  })
}

// 删除单位信息
export function delUnitInformation(id) {
  return request({
    url: '/basis/unit/delete/' + id,
    method: 'delete'
  })
}

// 获取单位下拉列表
export function getBaseUnitSelect() {
  return request({
    url: '/basis/unit/select',
    method: 'get',
  })
}