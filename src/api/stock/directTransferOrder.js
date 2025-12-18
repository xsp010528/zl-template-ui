import request from '@/utils/request'

// 新增直接调拨单
export function addDirectTransferOrder(data) {
    return request({
        url: '/stock/directTransferOrder/add',
        method: 'post',
        data: data
    })
}

// 删除直接调拨单
export function deleteDirectTransferOrder(directTransferOrderId) {
    return request({
        url: '/stock/directTransferOrder/delete?id=' + directTransferOrderId,
        method: 'delete',
    })
}

// 更新直接调拨单
export function updateDirectTransferOrder(data) {
    return request({
        url: '/stock/directTransferOrder/update',
        method: 'put',
        data: data
    })
}

// 获取直接调拨单列表
export function getDirectTransferOrderList(query) {
    return request({
        url: '/stock/directTransferOrder/list',
        method: 'get',
        params: query
    })
}

// 查询直接调拨单下拉
export function getDirectTransferOrderSelect() {
    return request({
        url: '/stock/directTransferOrder/select',
        method: 'get',
    })
}
