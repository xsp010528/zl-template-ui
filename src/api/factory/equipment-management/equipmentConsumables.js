import request from '@/utils/request'

export function getUsePartRecordsList(query) {
    return request({
        url: '/factory/equipmentModel/part/usePartRecordsList',
        method: 'get',
        params: query
    })
}