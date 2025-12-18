import request from '@/utils/request'

// 分页获取订单明细列表
export function getOrderDetailList(query) {
	return request({
		url: '/sale/saleOrderQuery/detail/list',
		method: 'get',
		params: query
	})
}

// 根据订单明细获取机台计划
export function getEquipmentPlanList(data) {
	return request({
		url: '/sale/saleOrderQuery/equipmentPlanList',
		method: 'post',
		data: data
	})
}

// 根据机台计划获取领料信息
export function getPickMaterialList(data) {
	return request({
		url: '/sale/saleOrderQuery/pickMaterialList',
		method: 'post',
		data: data
	})
}

// 根据机台计划获取入库物料信息
export function getInStockMaterialList(data) {
	return request({
		url: '/sale/saleOrderQuery/inStockMaterialList',
		method: 'post',
		data: data
	})
}

















