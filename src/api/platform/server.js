import request from '@/utils/request.js'

export function getServerMetrics() {
    return request({
        url: '/platform/monitor/server',
        method: 'get'
    })
}
