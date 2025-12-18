import request from '@/utils/request'

// 新增仓库
export function addStock(data) {
    return request({
        url: '/stock/stock/add',
        method: 'post',
        data: data
    })
}

// 删除仓库
export function deleteStock(stockId) {
    return request({
        url: '/stock/stock/delete?id=' + stockId,
        method: 'delete',
    })
}

// 更新仓库
export function updateStock(data) {
    return request({
        url: '/stock/stock/update',
        method: 'put',
        data: data
    })
}

// 获取仓库列表
export function getStockList(query) {
    return request({
        url: '/stock/stock/list',
        method: 'get',
        params: query
    })
}

// 查询仓库下拉
export function getStockSelect() {
    return request({
        url: '/stock/stock/select',
        method: 'get',
    })
}
