import request from '@/utils/request'

// 添加托盘
export function addTray(data) {
    return request({
        url: '/factory/equipmentModel/tray/add',
        method: 'post',
        data: data
    })
}

// 更新托盘
export function updateTray(data) {
    return request({
        url: '/factory/equipmentModel/tray/update',
        method: 'put',
        data: data
    })
}

// 分页获取托盘列表
export function getTrayList(query) {
    return request({
        url: '/factory/equipmentModel/tray/list',
        method: 'get',
        params: query
    })
}


export function getTraySelect() {
    return request({
        url: '/factory/equipmentModel/tray/select',
        method: 'get'
    })
}

// 删除机台设备
export function deleteTray(trayId) {
    return request({
        url: '/factory/equipmentModel/tray/delete?id=' + trayId,
        method: 'delete'
    })
}

