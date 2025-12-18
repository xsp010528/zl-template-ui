import request from '@/utils/request'

// 新增BOM
export function addBom(data) {
    return request({
        url: '/factory/productModel/bom/add',
        method: 'post',
        data: data
    })
}

// 修改BOM
export function updateBom(data) {
    return request({
        url: '/factory/productModel/bom/update',
        method: 'put',
        data: data
    })
}

// 分页查询BOM列表
export function getBomList(query) {
    return request({
        url: '/factory/productModel/bom/list',
        method: 'get',
        params: query
    })
}

// 查询BOM列表
export function getAllBomList(query) {
    return request({
        url: '/factory/productModel/bom/allBomList',
        method: 'get',
        params: query
    })
}

export function getBomSelect(bomCategoryName) {
    return request({
        url: '/factory/productModel/bom/select?bomCategoryName=' + bomCategoryName,
        method: 'get'
    })
}

export function getBomByMaterialId(materialId) {
    return request({
        url: '/factory/productModel/bom/getBomByMaterialById?materialId=' + materialId,
        method: 'get'
    })
}

// 查询BOM下拉
// export function getBomSelect() {
//     return request({
//         url: '/factory/bom/select',
//         method: 'get',
//     })
// }
// 查询BOM明细列表
export function getBomDetailList(bomId) {
    return request({
        url: '/factory/productModel/bom/detail/list?bomId=' + bomId,
        method: 'get'
    })
}

// 导入BOM
export function importBom(data) {
    return request({
        url: '/factory/productModel/bom/import',
        method: 'post',
        data: data
    })
}

export function downBomImportTemplate() {
    return request({
        url: '/factory/productModel/bom/template',
        method: 'get',
        responseType: 'blob'
    })
}

export function delBom(id) {
    return request({
        url: '/factory/productModel/bom/delete?id=' + id,
        method: 'delete'
    })
}

export function exportBom(data) {
    return request({
        url: '/factory/productModel/bom/export',
        method: 'post',
        data: data,
        responseType: 'blob'
    })
}
