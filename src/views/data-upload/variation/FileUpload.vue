<template>
  <div class="data-upload-page">
    <div class="main-content">
      <!-- 页面标题 -->
      <h1 class="page-title">VARIATION DATA</h1>

      <!-- 上传选项卡 -->
      <div class="upload-tabs">
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'VariationFileUpload' }"
          @click="handleTabClick('VariationFileUpload')"
        >
          数据文件上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'VariationSingleUpload' }"
          @click="handleTabClick('VariationSingleUpload')"
        >
          单个数据上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'VariationSubmitRecord' }"
          @click="handleTabClick('VariationSubmitRecord')"
        >
          提交记录
        </div>
        <div class="tab-underline"></div>
      </div>

      <!-- 选项卡与紫色框间距 -->
      <div class="spacing-between-tabs-and-box"></div>

      <!-- 上传框 + 已选文件列表 -->
      <div class="upload-container">
        <div 
          class="upload-box"
          @click="triggerFileInput"
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
        >
          <div class="upload-inner">
            <div class="upload-action">点击上传 / 拖拽到此处</div>
            <p class="upload-hint">请上传txt文件，大小在60M以内</p>
          </div>
          <input
            type="file"
            ref="fileInput"
            class="hidden-input"
            multiple
            accept=".txt,.xlsx,.csv"
            @change="handleFileSelect"
          />
        </div>

        <!-- 已选文件显示区域 -->
        <div class="selected-files" v-if="selectedFiles.length > 0">
          <p class="files-title">已选择文件（{{ selectedFiles.length }}个）：</p>
          <div class="file-item" v-for="(file, index) in selectedFiles" :key="index">
            {{ file.name }}
            <span class="file-size">({{ (file.size / 1024 / 1024).toFixed(2) }}MB)</span>
            <span class="remove-file" @click="removeFile(index)">×</span>
          </div>
        </div>
      </div>

      <!-- 上传按钮 -->
      <div class="upload-btn-container">
        <button 
          class="upload-btn" 
          @click="handleUpload" 
          :disabled="isUploading || !hasToken"
        >
          <span v-if="isUploading">上传中...</span>
          <span v-else>上传</span>
        </button>
      </div>

      <!-- 上传提示 -->
      <div class="upload-tips-container">
        <div class="upload-tips">
          <p class="tips-title">文档上传提示：</p>
          <p class="tips-content">&nbsp;&nbsp;可批量上传数据，当前支持的数据类型为excel、csv表格类型，其表头数据需包含geneSymbol、hgvs（addinfo中必填）。可从此处下载数据模板，按照数据模板构造数据。</p>
        </div>
        <button 
          class="download-btn" 
          @click="downloadTemplate" 
          :disabled="isDownloading || !hasToken"
        >
          <i class="download-icon"></i> 下载
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import axios from 'axios'; // 导入原生axios
import request from '@/api/index';
import { getToken, isAdmin } from '@/utils/auth';

const route = useRoute();
const router = useRouter();
const fileInput = ref(null);
const isDragging = ref(false);
const selectedFiles = ref([]);
const isUploading = ref(false);
const isDownloading = ref(false);
const token = ref('');
const hasToken = computed(() => !!token.value);

// 路由name判断选项卡激活状态
const currentRouteName = computed(() => route.name);

// 选项卡点击跳转方法
const handleTabClick = (targetName) => {
  if (currentRouteName.value !== targetName) {
    router.push({ name: targetName });
  }
};

// 页面挂载初始化
onMounted(() => {
  token.value = getToken();
  console.log('变异上传初始化：token=', token.value, 'isAdmin=', isAdmin());
  
  if (!hasToken.value) {
    ElMessage.warning('请先登录后再操作');
  }
});

// 触发文件选择
const triggerFileInput = () => {
  if (!hasToken.value) {
    ElMessage.warning('请先登录');
    return;
  }
  if (isUploading.value) {
    ElMessage.warning('正在上传中，请稍后');
    return;
  }
  fileInput.value?.click();
};

// 拖拽处理
const handleDrop = (e) => {
  isDragging.value = false;
  if (!hasToken.value) return;
  const files = e.dataTransfer.files;
  if (files.length && !isUploading.value) {
    validateFiles(files);
  }
};

// 文件选择处理
const handleFileSelect = (e) => {
  if (!hasToken.value) return;
  const files = e.target.files;
  if (files.length && !isUploading.value) {
    validateFiles(files);
    e.target.value = '';
  }
};

// 移除文件
const removeFile = (index) => {
  if (isUploading.value) {
    ElMessage.warning('正在上传中，暂不能移除');
    return;
  }
  selectedFiles.value.splice(index, 1);
  ElMessage.info('已移除该文件');
};

// 文件校验（格式+大小）
const validateFiles = (files) => {
  const valid = [], invalid = [];
  Array.from(files).forEach(file => {
    const ext = file.name.split('.').pop().toLowerCase();
    const sizeMB = file.size / 1024 / 1024;
    if (['txt', 'xlsx', 'csv'].includes(ext) && sizeMB <= 60) {
      valid.push(file.name);
      selectedFiles.value.push(file);
    } else {
      const reasons = [];
      if (!['txt', 'xlsx', 'csv'].includes(ext)) reasons.push('格式不支持');
      if (sizeMB > 60) reasons.push('大小超过60M');
      invalid.push(`${file.name}（${reasons.join('，')}）`);
    }
  });
  if (invalid.length) ElMessage.warning(`不符合要求的文件：\n${invalid.join('\n')}`);
  if (valid.length) ElMessage.success(`已选择${valid.length}个有效文件`);
};

// 核心：文件上传
const handleUpload = async () => {
  console.log('=== 开始执行上传 ===');
  if (!hasToken.value) {
    ElMessage.warning('请先登录');
    console.log('上传拦截：未登录（Cookies无token）');
    return;
  }
  if (selectedFiles.length === 0) {
    ElMessage.warning('请先选择文件');
    console.log('上传拦截：未选择文件');
    return;
  }
  if (isUploading.value) {
    ElMessage.warning('正在上传中，请勿重复操作');
    console.log('上传拦截：正在上传中');
    return;
  }

  isUploading.value = true;
  try {
    const formData = new FormData();
    selectedFiles.value.forEach((file, index) => {
      formData.append('file', file);
      formData.append('datatype', 'variant');
      console.log(`添加文件${index+1}：`, file.name, 'datatype=variant');
    });

    console.log('调用上传接口：POST', 'http://localhost:8080/zl' + '/platform/import/excel/upload');
    const response = await request({
      url: '/platform/import/excel/upload',
      method: 'POST',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 600000,
      onUploadProgress: (progressEvent) => {
        const percent = (progressEvent.loaded / progressEvent.total) * 100;
        console.log(`上传进度：${percent.toFixed(2)}%`);
      }
    });

    console.log('上传成功，接口返回：', response);
    ElMessageBox({
      title: '操作成功',
      message: `
        上传成功！等待管理员审核<br>
        导入记录条数：${response.data.importcount || 0}<br>
        记录ID：${response.data.record_id || '无'}
      `,
      type: 'success',
      dangerouslyUseHTMLString: true
    });
    selectedFiles.value = [];
  } catch (error) {
    console.error('上传失败，错误详情：', error);
    console.error('错误响应：', error.response);
    ElMessage.error(`上传失败：${error.message || '网络异常'}`);
  } finally {
    isUploading.value = false;
    console.log('=== 上传流程结束 ===');
  }
};

// 模板下载（原生axios请求，跳过响应拦截器）
const downloadTemplate = async () => {
  console.log('=== 开始执行变异模板下载 ===');
  if (!hasToken.value) {
    ElMessage.warning('请先登录');
    return;
  }
  if (isDownloading.value) {
    ElMessage.warning('正在下载中，请勿重复操作');
    return;
  }

  isDownloading.value = true;
  try {
    const baseUrl = 'http://localhost:8080/zl'; // 与api/index.js一致
    const requestUrl = '/platform/import/template/excel';
    const fullUrl = `${baseUrl}${requestUrl}?type=variant`;
    console.log('调用下载接口：GET', fullUrl);
    
    // 原生axios请求，避免全局响应拦截器误判
    const response = await axios({
      url: fullUrl,
      method: 'GET',
      responseType: 'blob',
      timeout: 30000,
      withCredentials: true, // 保持跨域携带Cookies
      headers: {
        'token': getToken() || '' // 手动添加token请求头
      },
      onDownloadProgress: (progressEvent) => {
        if (progressEvent.total) {
          const percent = (progressEvent.loaded / progressEvent.total) * 100;
          console.log(`下载进度：${percent.toFixed(2)}%`);
        }
      }
    });

    // 验证是否为文件流
    if (!(response.data instanceof Blob)) {
      throw new Error('接口返回不是文件流');
    }

    // 处理文件下载
    const blob = new Blob([response.data], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = '变异数据上传模板.xlsx';
    document.body.appendChild(link);
    link.click();

    // 清理资源
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    }, 100);

    ElMessage.success('变异模板下载已开始，请查收');
    console.log('=== 变异模板下载流程结束 ===');
  } catch (error) {
    console.error('变异模板下载失败，错误详情：', error);
    const status = error.response?.status;
    if (status === 404) {
      ElMessage.error('模板下载失败：后端模板文件不存在（检查excel/variant_template.xlsx）');
    } else if (status === 400) {
      ElMessage.error('模板下载失败：参数错误（type必须为variant）');
    } else if (status === 500) {
      ElMessage.error('模板下载失败：后端服务器错误');
    } else {
      ElMessage.error(`模板下载失败：${error.message || '网络异常'}`);
    }
  } finally {
    isDownloading.value = false;
  }
};
</script>

<style scoped>
.data-upload-page { width: 100%; min-height: 100vh; background-color: #fff; }
.main-content { padding: 30px 50px; margin-left: 0; }
.page-title { font-size: 24px; color: #333; margin-bottom: 25px; font-weight: normal; }
.upload-tabs { position: relative; margin-bottom: 0; padding-bottom: 8px; }
.tab-item { display: inline-block; margin-right: 25px; font-size: 14px; color: #666; cursor: pointer; padding-bottom: 5px; position: relative; z-index: 1; }
.tab-item.active { color: #000; font-weight: 500; }
.tab-underline { position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background-color: #e5e5e5; }
.spacing-between-tabs-and-box { height: 40px; }
.upload-container { display: flex; flex-direction: column; align-items: center; margin-bottom: 15px; }
.upload-box { 
  width: 90%; 
  min-height: 220px; 
  border: 2px solid #c3aef7; 
  border-radius: 2px; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  cursor: pointer; 
  margin-bottom: 20px;
}
.upload-inner { text-align: center; }
.upload-action { font-size: 16px; color: #0070c9; margin-bottom: 10px; }
.upload-hint { font-size: 12px; color: #999; }
.hidden-input { display: none; }

.selected-files {
  width: 90%;
  margin-bottom: 20px;
}
.files-title {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 10px;
}
.file-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background-color: #f8f9fa;
  border-radius: 4px;
  margin-bottom: 5px;
}
.file-size {
  font-size: 12px;
  color: #666;
  margin-left: 10px;
}
.remove-file {
  color: #ff4d4f;
  cursor: pointer;
  font-size: 16px;
}
.remove-file:hover {
  color: #d9363e;
}

.upload-tips-container { max-width: 90%; margin: 0 auto; display: flex; justify-content: space-between; align-items: flex-end; }
.upload-tips { font-size: 12px; color: #000; line-height: 1.8; }
.tips-title { font-weight: bold; margin-bottom: 5px; }
.download-btn { padding: 3px 10px; background-color: #f5f5f5; border: 1px solid #ddd; border-radius: 2px; color: #666; font-size: 12px; cursor: pointer; display: inline-flex; align-items: center; margin-left: 20px; }
.download-icon::before { content: '↓'; margin-right: 5px; font-size: 14px; }

.upload-btn-container {
  max-width: 90%;
  margin: 0 auto 20px;
  text-align: right;
}

.upload-btn {
  padding: 6px 16px;
  background-color: #409eff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.upload-btn:hover {
  background-color: #66b1ff;
}
</style>