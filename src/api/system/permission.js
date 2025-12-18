import request from '@/utils/request'

export function getPermissionTree() {
    return request({
        url: '/system/permission/tree',
        method: 'get',
    })
}
