import request from '@/utils/request.js'

export function login(code, password) {
  const data = {
    code,
    password
  }
  return request({
    url: '/platform/auth/login',
    headers: {
      isToken: false,
      repeatSubmit: false
    },
    method: 'post',
    data: data
  })
}

export function getLoginUser() {
  return request({
    url: '/platform/auth/user',
    method: 'get'
  })
}

export function logout() {
  return request({
    url: '/platform/auth/logout',
    method: 'post'
  })
}
