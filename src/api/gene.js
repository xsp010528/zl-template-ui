// src/api/gene.js
import request from './index';

// 1. 基因-批量文件上传（共用接口，datatype=gene）
export function uploadGeneFile(formData, config = {}) {
  return request({
    url: '/platform/import/excel/upload',
    method: 'POST',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
    ...config
  });
}

// 2. 基因-单个数据上传（保留原功能）
export function uploadGeneSingle(formData) {
  return request({
    url: '/platform/import/manual/gene',
    method: 'POST',
    data: formData,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
}

// 3. 基因-提交记录查询（保留原功能）
export function getGeneSubmitRecord(params) {
  return request({
    url: '/platform/import/record/gene',
    method: 'GET',
    params: params
  });
}

// 4. 基因-模板下载接口（简化，仅返回基础请求配置）
export function downloadGeneTemplate(config = {}) {
  return request({
    url: '/platform/import/excel/template',
    method: 'GET',
    responseType: 'blob', // 直接在接口层指定blob类型，避免组件层遗漏
    ...config
  });
}