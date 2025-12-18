import request from '@/utils/request'


export function getSyncStatusByOrderKey(orderKey) {
    return request({
        url: '/platform/sync/syncStatusByOrderKey?orderKey=' + orderKey,
        method: 'get'
    })
}