// src/api/variation.js
import request from './index';

// 1. 变异-批量文件上传
export function uploadVariationFile(formData, config = {}) {
  return request({
    url: '/platform/import/excel/upload',
    method: 'POST',
    data: formData,
    headers: { 'Content-Type': 'multipart/form-data' },
    ...config
  });
}

// 2. 变异-单个数据上传（按接口文档）
export function uploadVariationSingle(data, config = {}) {
  return request({
    url: '/platform/import/manual/variant',
    method: 'POST',
    data: data, // 结构：{ variant: {}, addinfo: {} }
    ...config
  });
}

// 3. 变异-提交记录查询（按接口文档）
export function getVariationSubmitRecord(config = {}) {
  return request({
    url: '/platform/import/my-list', // 个人提交记录查询
    method: 'GET',
    ...config
  });
}

// 4. 变异模板下载（简化，指定blob类型）
export function downloadVariationTemplate(config = {}) {
  return request({
    url: '/platform/import/excel/template',
    method: 'GET',
    responseType: 'blob', // 接口层直接指定，避免组件层遗漏
    ...config
  });
}