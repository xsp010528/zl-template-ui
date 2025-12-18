import request from '@/utils/request'

export function addPermission(data) {
    return request({
        url: '/platform/permission/add',
        method: 'post',
        data: data
    })
}

export function deletePermission(permissionId) {
    return request({
        url: '/platform/permission/delete?id=' + permissionId,
        method: 'delete'
    })
}

export function updatePermission(data) {
    return request({
        url: '/platform/permission/update',
        method: 'post',
        data: data
    })
}

export function getPermissionTree() {
    return request({
        url: '/platform/permission/tree',
        method: 'get',
    })
}
