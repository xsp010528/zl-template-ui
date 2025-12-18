import request from '@/utils/request.js'

// 查询存货类别列表
export function listMaterialCategory(query) {
  return request({
    url: '/basis/MaterialCategory/categoryList',
    method: 'get',
    params: query
  })
}



// 查询存货类别下拉框
export function getMaterialCategorySelect(query) {
  return request({
    url: '/basis/MaterialCategory/select',
    method: 'get',
    params: query
  })
}


// 新增存货类别
export function addMaterialCategory(data) {
  return request({
    url: '/basis/MaterialCategory/add',
    method: 'post',
    data: data
  })
}

// 修改存货类别
export function updateMaterialCategory(data) {
  return request({
    url: '/basis/MaterialCategory/update',
    method: 'put',
    data: data
  })
}

// 删除存货类别
export function delMaterialCategory(id) {
  return request({
    url: '/basis/MaterialCategory/' + id,
    method: 'delete'
  })
}
// 导入物料信息
export function importData() {
  return request({
    url: '/basis/MaterialCategory/importData',
    method: 'get'
  })
}
