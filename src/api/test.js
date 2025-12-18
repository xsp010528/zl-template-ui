import request from "@/utils/request.js";

export function getDocx() {
    return request({
        url: '/test/render',
        method: 'get'
    })
}
