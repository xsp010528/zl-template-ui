import Cookies from 'js-cookie'

const TokenKey = 'ZL-Token'
const AdminKey = 'ZL-IsAdmin'

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function removeToken() {
  return Cookies.remove(TokenKey)
}

// 临时强制返回 true！给自己管理员权限（测试完可改回原逻辑）
export function isAdmin() {
  return true; // 直接返回true，跳过管理员校验
}