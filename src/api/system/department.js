import request from '@/utils/request'

export function addDepartment(data) {
    return request({
        url: '/system/department/add',
        method: 'post',
        data: data
    })
}

export function deleteDepartment(departmentId) {
    return request({
        url: '/system/department/delete?id=' + departmentId,
        method: 'delete',
    })
}

export function updateDepartment(data) {
    return request({
        url: '/system/department/update',
        method: 'post',
        data: data
    })
}

export function getDepartmentTree() {
    return request({
        url: '/system/department/tree',
        method: 'get'
    })
}
