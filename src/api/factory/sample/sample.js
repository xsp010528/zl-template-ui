import request from '@/utils/request'

// 分页获取打样
export function getSampleList(query) {
	return request({
		url: '/factory/sample/sampleList',
		method: 'get',
		params: query
	})
}

export function getAllSampleList(query) {
	return request({
		url: '/factory/sample/allSampleList',
		method: 'get',
		params: query
	})
}

// 新增
export function addSample(data) {
	return request({
		url: '/factory/sample/add',
		method: 'post',
		data: data
	})
}

// 删除
export function deleteSample(workGroupId) {
	return request({
		url: '/factory/sample/delete?id=' + workGroupId,
		method: 'delete'
	})
}

export function selectSampleInfo(materialId) {
	return request({
		url: '/factory/sample/selectSampleInfo?materialId=' + materialId,
		method: 'get'
	})
}

// 修改
export function updateSample(data) {
	return request({
		url: '/factory/sample/update',
		method: 'put',
		data: data
	})
}