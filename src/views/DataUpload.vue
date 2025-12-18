<template>
  <div class="data-upload-page">
    <div class="main-content">
      <!-- 页面标题 -->
      <h1 class="page-title">GENE DATA</h1>

      <!-- 上传选项卡（同一行+浅灰色下划线） -->
      <div class="upload-tabs">
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'file' }"
          @click="activeTab = 'file'"
        >
          数据文件上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: activeTab === 'single' }"
          @click="activeTab = 'single'"
        >
          单个数据上传
        </div>
        <!-- 浅灰色下划线 -->
        <div class="tab-underline"></div>
      </div>

      <!-- 增加选项卡与紫色框之间的间距（3个换行等价间距） -->
      <div class="spacing-between-tabs-and-box"></div>

      <!-- 上传框（紫色实线边框，宽度加大） -->
      <div class="upload-container">
        <div 
          class="upload-box"
          @click="triggerFileInput"
          @dragover.prevent="isDragging = true"
          @dragleave.prevent="isDragging = false"
          @drop.prevent="handleDrop"
        >
          <div class="upload-inner">
            <div class="upload-action">
              点击上传 / 拖拽到此处
            </div>
            <p class="upload-hint">请上传txt文件，大小在60M以内</p>
          </div>
          <!-- 隐藏的文件输入 -->
          <input
            type="file"
            ref="fileInput"
            class="hidden-input"
            multiple
            accept=".txt,.xlsx,.csv"
            @change="handleFileSelect"
          />
        </div>
      </div>

      <!-- 上传提示（黑色文字+下载按钮右对齐） -->
      <div class="upload-tips-container">
        <div class="upload-tips">
          <p class="tips-title">文档上传提示：</p>
          <!-- 开头添加两个空格 -->
          <p class="tips-content">&nbsp;&nbsp;可批量上传数据，当前支持的数据类型为excel、csv表格类型，其表头数据需包含XXX、XXX、XXX、XXX。可从此处下载数据模板，按照数据模板构造数据。</p>
        </div>
        <!-- 下载按钮（右对齐） -->
        <button class="download-btn" @click.prevent="downloadTemplate">
          <i class="download-icon"></i> 下载
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { ElMessage } from 'element-plus';

// 选项卡状态
const activeTab = ref('file');
// 文件输入框引用
const fileInput = ref(null);
// 拖拽状态
const isDragging = ref(false);

// 触发文件选择
const triggerFileInput = () => {
  fileInput.value.click();
};

// 处理拖拽放下
const handleDrop = (e) => {
  isDragging.value = false;
  const files = e.dataTransfer.files;
  if (files.length) {
    validateFiles(files);
  }
};

// 处理文件选择
const handleFileSelect = (e) => {
  const files = e.target.files;
  if (files.length) {
    validateFiles(files);
    e.target.value = ''; // 重置输入框
  }
};

// 校验文件
const validateFiles = (files) => {
  const validFiles = [];
  const invalidFiles = [];

  files.forEach(file => {
    const ext = file.name.split('.').pop().toLowerCase();
    const sizeMB = file.size / 1024 / 1024;

    if (['txt', 'xlsx', 'csv'].includes(ext) && sizeMB <= 60) {
      validFiles.push(file.name);
    } else {
      const reasons = [];
      if (!['txt', 'xlsx', 'csv'].includes(ext)) reasons.push('格式不支持');
      if (sizeMB > 60) reasons.push('大小超过60M');
      invalidFiles.push(`${file.name}（${reasons.join('，')}）`);
    }
  });

  if (invalidFiles.length) {
    ElMessage.warning(`不符合要求的文件：\n${invalidFiles.join('\n')}`);
  }
  if (validFiles.length) {
    ElMessage.success(`已选择${validFiles.length}个有效文件`);
  }
};

// 下载模板
const downloadTemplate = () => {
  ElMessage.info('开始下载数据模板');
  // 实际接口：window.location.href = '/api/template/download';
};
</script>

<style scoped>
.data-upload-page {
  width: 100%;
  min-height: 100vh;
  background-color: #fff;
}

.main-content {
  padding: 30px 50px;
  margin-left: 200px; /* 适配左侧菜单宽度 */
}

/* 标题样式 */
.page-title {
  font-size: 24px;
  color: #333;
  margin-bottom: 25px;
  font-weight: normal;
}

/* 选项卡样式（同一行+浅灰色下划线） */
.upload-tabs {
  position: relative;
  margin-bottom: 0; /* 取消默认底部间距，由spacing-between-tabs-and-box控制 */
  padding-bottom: 8px;
}

.tab-item {
  display: inline-block;
  margin-right: 25px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  padding-bottom: 5px;
  position: relative;
  z-index: 1;
}

.tab-item.active {
  color: #000;
  font-weight: 500;
}

/* 浅灰色下划线 */
.tab-underline {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background-color: #e5e5e5; /* 浅灰色线 */
}

/* 选项卡与紫色框之间的间距（等价3个换行，约40px） */
.spacing-between-tabs-and-box {
  height: 40px; /* 可根据需求调整大小，越大间距越大 */
}

/* 上传框（紫色实线边框，宽度加大） */
.upload-container {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.upload-box {
  width: 90%; /* 宽度加大 */
  min-height: 220px;
  border: 2px solid #c3aef7; /* 紫色实线边框 */
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.3s;
}

.upload-box:hover {
  border-color: #a888f0; /* hover时加深颜色 */
}

.upload-inner {
  text-align: center;
}

.upload-action {
  font-size: 16px;
  color: #0070c9; /* 蓝色文字 */
  margin-bottom: 10px;
}

.upload-hint {
  font-size: 12px;
  color: #999;
}

/* 隐藏的文件输入 */
.hidden-input {
  display: none;
}

/* 上传提示容器（控制文字和下载按钮布局） */
.upload-tips-container {
  max-width: 90%; /* 和上传框宽度匹配 */
  margin: 0 auto;
  display: flex;
  justify-content: space-between; /* 文字左对齐，按钮右对齐 */
  align-items: flex-end; /* 按钮和文字底部对齐 */
}

/* 上传提示（黑色文字） */
.upload-tips {
  font-size: 12px;
  color: #000; /* 文字改为黑色 */
  line-height: 1.8;
}

.tips-title {
  font-weight: bold;
  margin-bottom: 5px;
}

.tips-content {
  text-indent: 0; /* 取消默认缩进，用&nbsp;控制空格 */
}

/* 下载按钮（右对齐+选择框样式） */
.download-btn {
  padding: 3px 10px;
  background-color: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 2px;
  color: #666;
  font-size: 12px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  margin-left: 20px; /* 与文字保持间距 */
}

.download-icon::before {
  content: '↓';
  margin-right: 5px;
  font-size: 14px;
}

.download-btn:hover {
  background-color: #eee;
}
</style>