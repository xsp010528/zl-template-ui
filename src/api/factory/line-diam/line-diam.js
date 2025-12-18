import request from '@/utils/request'

// 分页获取线径
export function getLineDiamList(query) {
	return request({
		url: '/factory/lineDiam/list',
		method: 'get',
		params: query
	})
}

export function getLineDiamSelect(query) {
	return request({
		url: '/factory/lineDiam/select',
		method: 'get',
		params: query
	})
}

// 新增
export function addLineDiam(data) {
	return request({
		url: '/factory/lineDiam/add',
		method: 'post',
		data: data
	})
}

// 删除
export function deleteLineDiam(id) {
	return request({
		url: '/factory/lineDiam/delete?id=' + id,
		method: 'delete'
	})
}

// 修改
export function updateLineDiam(data) {
	return request({
		url: '/factory/lineDiam/update',
		method: 'put',
		data: data
	})
}