import request from '@/utils/request'

// 新增工艺
export function addRoute(data) {
    return request({
        url: '/factory/craftModel/route/add',
        method: 'post',
        data: data
    })
}

// 删除工艺
export function deleteRoute(routeId) {
    return request({
        url: '/factory/craftModel/route/delete?id=' + routeId,
        method: 'delete'
    })
}

// 修改工艺
export function updateRoute(data) {
    return request({
        url: '/factory/craftModel/route/update',
        method: 'put',
        data: data
    })
}

// 分页获取工艺列表
export function getRouteList(query) {
    return request({
        url: '/factory/craftModel/route/list',
        method: 'get',
        params: query
    })
}

// 获取工艺下拉
export function getRouteSelect() {
    return request({
        url: '/factory/craftModel/route/select',
        method: 'get'
    })
}

// 获取工艺关联的工序列表
export function getRouteProcessList(routeId) {
    return request({
        url: '/factory/craftModel/route/detail/list?routeId=' + routeId,
        method: 'get'
    })
}

// 获取工艺关联的产品ID列表
export function getRouteMaterialIdList(routeId) {
    return request({
        url: '/factory/routes/' + routeId + '/materials',
        method: 'get'
    })
}

// 新增产出品物料信息
export function getRouteOutputMaterialIdList(data) {
    return request({
        url: '/factory/routes/outputMaterials',
        method: 'post',
        data: data
    })
}
