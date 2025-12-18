import request from '@/utils/request.js'

// 新增材质
export function addFabric(data) {
    return request({
        url: '/factory/craftModel/fabric/add',
        method: 'post',
        data: data
    })
}

// 删除材质
export function deleteFabric(fabricId) {
    return request({
        url: '/factory/craftModel/fabric/delete?id=' + fabricId,
        method: 'delete'
    })
}

// 修改材质
export function updateFabric(data) {
    return request({
        url: '/factory/craftModel/fabric/update',
        method: 'put',
        data: data
    })
}

// 分页获取材质列表
export function getFabricList(query) {
    return request({
        url: '/factory/craftModel/fabric/list',
        method: 'get',
        params: query
    })
}

// 获取材质下拉
export function getFabricSelect() {
    return request({
        url: '/factory/craftModel/fabric/select',
        method: 'get'
    })
}



