
import request from "@/utils/request.js";

// 后整理调度获取合并工单的坯布流转单
export function getGreyFlowOrderList(query) {
    return request({
        url: '/backendProduction/getGreyFlowOrderList',
        method: 'get',
        params: query
    })
}

// 后整理分派任务
export function dispatchTask(data) {
    return request({
        url: '/backendProduction/dispatchTask',
        method: 'post',
        data: data
    })
}

// 后整理取消任务
export function cancelTask(data) {
    return request({
        url: '/backendProduction/cancelTask',
        method: 'post',
        data: data
    })
}

// 获取后整理优先队列
export function getGreyPriorityQueueList(query) {
    return request({
        url: '/backendProduction/getGreyPriorityQueueList',
        method: 'get',
        params: query
    })
}

// 后整理优先队列优先级提升
export function upPriority(data) {
    return request({
        url: '/backendProduction/upPriority',
        method: 'post',
        data: data
    })
}

// 后整理优先队列优先级降低
export function downPriority(data) {
    return request({
        url: '/backendProduction/downPriority',
        method: 'post',
        data: data
    })
}




