// src/api/index.js
import axios from 'axios';
import { ElMessage } from 'element-plus';
import { getToken } from '@/utils/auth'; // 导入 Cookies 版 getToken

// 创建axios实例（固定接口文档 baseUrl）
const service = axios.create({
  baseURL: 'http://localhost:8080/zl', // 无需环境变量，直接写死
  timeout: 600000, // 10分钟超时（适配60M大文件）
  withCredentials: true // 跨域携带 Cookies（后端跨域需要）
});

// 请求拦截器：从 Cookies 读取 token
service.interceptors.request.use(
  (config) => {
    const token = getToken(); // 从 Cookies 读取 token（而非 localStorage）
    if (token) {
      config.headers['token'] = token; // 接口文档要求的请求头
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器：适配后端格式
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code !== 0) {
      ElMessage.error(res.msg || '请求失败');
      return Promise.reject(res);
    }
    return res;
  },
  (error) => {
    console.error('接口请求错误：', error);
    const status = error.response?.status;
    switch (status) {
      case 404:
        ElMessage.error('接口路径错误，请确认后端接口是否存在');
        break;
      case 401:
        ElMessage.error('token无效或未登录');
        break;
      case 403:
        ElMessage.error('无管理员权限');
        break;
      case 500:
        ElMessage.error('后端服务器错误');
        break;
      default:
        ElMessage.error('网络异常或请求超时');
    }
    return Promise.reject(error);
  }
);

export default service;