import request from '@/utils/request'


// 分页查看订单变更记录表
export function getSaleChangeRecordList(query) {
	return request({
		url: '/sale/changeRecord/list',
		method: 'get',
		params: query
	})
}

// 处理订单变更
export function handleChangeRecord(data) {
	return request({
		url: '/sale/changeRecord/handleChangeRecord',
		method: 'post',
		data: data
	})
}


