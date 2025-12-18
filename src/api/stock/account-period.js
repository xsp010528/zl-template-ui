import request from '@/utils/request'

// 分页获取账期
export function getAccountPeriodList(query) {
	return request({
		url: '/stock/accountPeriod/list',
		method: 'get',
		params: query
	})
}

// 账期完结
export function closeAccountPeriod(query) {
	return request({
		url: '/stock/accountPeriod/closeAccountPeriod',
		method: 'get',
		params: query
	})
}
