import request from '@/utils/request'

// 新增工作日历
export function addWorkCalendar(data) {
	return request({
		url: '/factory/workCalendar/add',
		method: 'post',
		data: data
	})
}

// 清除工作日历
export function clearWorkCalendar(data) {
	return request({
		url: '/factory/workCalendar/clear',
		method: 'post',
		data: data
	})
}

// 查询工作日历列表
export function getWorkCalendarList(workCalendarCode) {
	return request({
		url: '/factory/workCalendar/list?workCalendarCode=' + workCalendarCode,
		method: 'get'
	})
}
