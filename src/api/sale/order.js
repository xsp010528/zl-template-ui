import request from '@/utils/request'

// 新增销售订单
export function addSaleOrder(data) {
	return request({
		url: '/sale/order',
		method: 'post',
		data: data
	})
}

// 修改销售订单
export function updateSaleOrder(data) {
	return request({
		url: '/sale/order',
		method: 'put',
		data: data
	})
}

//忽略销售订单
export function ignoreSaleOrder(data) {
	return request({
		url: '/sale/orders/ignoreSaleOrder',
		method: 'post',
		data: data
	})
}

//忽略销售订单明细
export function ignoreSaleOrderDetail(data) {
	return request({
		url: '/sale/orders/ignoreSaleOrderDetail',
		method: 'post',
		data: data
	})
}

// 关闭销售订单
export function delSaleOrder(id) {
	return request({
	  url: '/sale/order/' + id,
	  method: 'delete'
	})
  }

// 审核销售订单
export function auditSaleOrder(saleOrderId) {
	return request({
		url: '/sale/orders/' + saleOrderId + '/audit',
		method: 'patch'
	})
}


// 分页获取销售订单列表
export function getSaleOrderList(query) {
	return request({
		url: '/sale/orders/list',
		method: 'get',
		params: query
	})
}

// 获取销售订单明细列表
export function getSaleOrderDetailList(saleOrderId) {
	return request({
		url: '/sale/orders/detail/list?saleOrderId=' + saleOrderId,
		method: 'get'
	})
}

// 获取销售订单下拉
export function getSaleOrderSelect() {
	return request({
		url: '/sale/orders/select',
		method: 'get'
	})
}

// 销售订单齐套检查
// export function completionCheck(saleOrderId) {
// 	return request({
// 		url: '/sale/orders/' + saleOrderId + '/completion/check',
// 		method: 'get'
// 	})
// }

// 下载销售订单导入模板
export function downSaleOrderImportTemplate() {
	return request({
		url: '/sale/order/template',
		method: 'get',
		responseType: 'blob'
	})
}


// 导入销售订单
export function importSaleOrder(data) {
	return request({
		url: '/sale/order/import',
		method: 'post',
		data: data
	})
}

// 查看物料需求
export function getMaterialRequirement(saleOrderDetailId) {
	return request({
		url: '/sale/orders/' + saleOrderDetailId + '/materialRequirement',
		method: 'get'
	})
}
