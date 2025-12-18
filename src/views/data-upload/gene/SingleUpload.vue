<template>
  <div class="single-upload-page">
    <div class="main-content">
      <!-- 页面标题 -->
      <h1 class="page-title">GENE DATA</h1>

      <!-- 选项卡（含提交记录，路由对应Gene相关） -->
      <div class="upload-tabs">
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'GeneFileUpload' }"
          @click="$router.push({ name: 'GeneFileUpload' })"
        >
          数据文件上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'GeneSingleUpload' }"
          @click="$router.push({ name: 'GeneSingleUpload' })"
        >
          单个数据上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'GeneSubmitRecord' }"
          @click="$router.push({ name: 'GeneSubmitRecord' })"
        >
          提交记录
        </div>
        <div class="tab-underline"></div>
      </div>

      <!-- 间距 -->
      <div class="spacing-between-tabs-and-content"></div>

      <!-- 表单区域（左右两列布局） -->
      <div class="form-wrapper">
        <!-- 左侧表单列 -->
        <div class="form-column left">
          <el-form label-width="100px" size="small">
            <el-form-item label="基因符号:">
              <el-input v-model="formData.geneSymbol" placeholder="请输入（必填）" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="基因全名:">
              <el-input v-model="formData.geneFullName" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="染色体编号:">
              <el-input v-model="formData.chrom" placeholder="请输入（必填）" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="OMIM编号:">
              <el-input v-model="formData.omimNo" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
          </el-form>
        </div>

        <!-- 右侧表单列 -->
        <div class="form-column right">
          <el-form label-width="100px" size="small">
            <el-form-item label="OMIM链接:">
              <el-input v-model="formData.omimUrl" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="基因类型:">
              <el-input v-model="formData.geneType" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="功能描述:">
              <el-input v-model="formData.functionDesc" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="备注:">
              <el-input v-model="formData.remark" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
          </el-form>
        </div>

        <!-- 数据提示区域 -->
        <div class="data-tips">
          <p>数据提示：</p>
          <p>1. 基因符号、染色体编号为必填项</p>
          <p>2. 表格可填写附加信息，支持多行吗</p>
        </div>
      </div>

      <!-- 附加信息标题（与选项卡样式一致） -->
      <div class="section-title-container">
        <h3 class="section-title">附加信息</h3>
        <div class="section-underline"></div>
      </div>

      <!-- 附加信息表格（可动态添加/删除行，可输入） -->
      <div class="table-container">
        <!-- 添加行按钮 -->
        <div class="table-operation" style="margin-bottom: 10px; text-align: right;">
          <el-button type="primary" size="small" @click="addTableRow" icon="Plus">添加一行</el-button>
        </div>
        
        <el-table 
          :data="tableData" 
          border 
          size="small"
          style="width: 100%;"
        >
          <el-table-column prop="omimNo" label="OMIM编号" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.omimNo" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="omimUrl" label="OMIM链接" min-width="200">
            <template #default="scope"><el-input v-model="scope.row.omimUrl" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="pubmedId" label="PubMed编号" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.pubmedId" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="pubmedUrl" label="PubMed链接" min-width="200">
            <template #default="scope"><el-input v-model="scope.row.pubmedUrl" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="reference" label="参考文献" min-width="200">
            <template #default="scope"><el-input v-model="scope.row.reference" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="note" label="备注" min-width="150">
            <template #default="scope"><el-input v-model="scope.row.note" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <!-- 删除行列 -->
          <el-table-column label="操作" width="80" align="center">
            <template #default="scope">
              <el-button type="text" size="small" @click="deleteTableRow(scope.$index)" style="color: #ff4d4f;">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 按钮区域（底部居中） -->
      <div class="button-container">
        <button class="reset-btn" @click="handleReset">重置</button>
        <span class="button-space">&nbsp;&nbsp;&nbsp;</span>
        <button class="upload-btn" @click="handleUpload">上传</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage, ElButton, ElInput, ElForm, ElFormItem, ElTable, ElTableColumn } from 'element-plus';
// 导入基因单个上传接口（核心）
import { uploadGeneSingle } from '@/api/gene';

// 路由相关：用于选项卡激活状态
const route = useRoute();
const currentRouteName = computed(() => route.name);

// 统一输入框长度
const inputStyle = { width: '250px' };

// 表单数据（与后端 GeneManualForm 字段完全对应）
const formData = ref({
  geneSymbol: '',      // 基因符号（必填，与后端一致）
  geneFullName: '',    // 基因全名（与后端一致）
  chrom: '',           // 染色体编号（必填，与后端一致）
  omimNo: '',          // OMIM编号（与后端一致）
  omimUrl: '',         // OMIM链接（与后端一致）
  geneType: '',        // 基因类型（与后端一致）
  functionDesc: '',    // 功能描述（与后端一致）
  remark: ''           // 备注（与后端一致）
});

// 初始化表格数据（默认1行空数据，附加信息可选填）
const tableData = ref([createEmptyTableRow()]);

// 创建空表格行
function createEmptyTableRow() {
  return {
    omimNo: '',      // OMIM编号
    omimUrl: '',     // OMIM链接
    pubmedId: '',    // PubMed编号
    pubmedUrl: '',   // PubMed链接
    reference: '',   // 参考文献
    note: ''         // 备注
  };
}

// 动态添加表格行
const addTableRow = () => {
  tableData.value.push(createEmptyTableRow());
  ElMessage.success('已添加新行');
};

// 动态删除表格行（至少保留1行）
const deleteTableRow = (index) => {
  if (tableData.value.length <= 1) {
    ElMessage.warning('至少保留一行数据');
    return;
  }
  tableData.value.splice(index, 1);
  ElMessage.info('已删除该行');
};

// 重置（清空表单+表格，保留1行空数据）
const handleReset = () => {
  // 清空表单
  Object.keys(formData.value).forEach(k => formData.value[k] = '');
  // 重置表格
  tableData.value = [createEmptyTableRow()];
  ElMessage.info('表单已重置');
};

// 上传（核心：FormData 无前缀，直接传字段名）
const handleUpload = async () => {
  // 1. 前端校验（必填项）
  if (!formData.value.geneSymbol.trim()) {
    ElMessage.warning('请输入基因符号（必填项）');
    return;
  }
  if (!formData.value.chrom.trim()) {
    ElMessage.warning('请输入染色体编号（必填项）');
    return;
  }

  // 2. 构造 FormData 格式参数（关键：去掉所有前缀，直接传字段名）
  const uploadFormData = new FormData();

  // 2.1 添加表单主数据（直接append字段名和值，无form.前缀）
  Object.keys(formData.value).forEach(key => {
    if (formData.value[key].trim()) {
      uploadFormData.append(key, formData.value[key].trim());
    }
  });

  // 2.2 添加表格附加信息（后端若支持多行吗，按数组格式提交；若不支持可注释）
  tableData.value.forEach((row, index) => {
    Object.keys(row).forEach(key => {
      if (row[key].trim()) {
        // 数组格式提交，适配后端 List 接收（如 List<GeneExtraForm> extraList）
        uploadFormData.append(`extraList[${index}].${key}`, row[key].trim());
      }
    });
  });

  try {
    // 3. 调用基因单个上传接口（携带token，后端需要验证登录）
    const res = await uploadGeneSingle(uploadFormData);
    
    // 4. 上传成功处理（适配后端返回格式）
    if (res.code === 0) {
      ElMessage.success(res.msg || '基因单个数据上传成功，等待审核');
      handleReset(); // 重置表单
    } else {
      ElMessage.error(res.msg || '上传失败，请检查数据');
    }
  } catch (error) {
    console.error('基因数据上传失败：', error);
    ElMessage.error('网络异常或服务器错误，请重试');
  }
};
</script>

<style scoped>
.single-upload-page { width: 100%; min-height: 100vh; background-color: #fff; }
.main-content { padding: 30px 50px; margin-left: 200px; }
.page-title { font-size: 24px; color: #333; margin-bottom: 25px; font-weight: normal; }

/* 选项卡样式 */
.upload-tabs { position: relative; margin-bottom: 0; padding-bottom: 8px; }
.tab-item { display: inline-block; margin-right: 25px; font-size: 14px; color: #666; cursor: pointer; padding-bottom: 5px; position: relative; z-index: 1; }
.tab-item.active { color: #000; font-weight: 500; }
.tab-underline { position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background-color: #e5e5e5; }

/* 间距 */
.spacing-between-tabs-and-content { height: 40px; }

/* 表单布局 */
.form-wrapper {
  display: flex;
  width: 90%;
  margin: 0 auto;
  position: relative;
  gap: 60px;
}
.form-column.left, .form-column.right { width: 45%; }
.el-form-item { margin-bottom: 14px !important; }
.el-form-item__label { white-space: nowrap !important; padding-right: 12px !important; }

/* 数据提示 */
.data-tips { position: absolute; right: -150px; top: 0; font-size: 12px; color: #666; width: 120px; line-height: 1.5; }

/* 附加信息标题 */
.section-title-container {
  width: 90%;
  margin: 40px auto 15px;
  position: relative;
  padding-bottom: 8px;
}
.section-title {
  font-size: 14px;
  color: #000;
  font-weight: 500;
  margin: 0;
  display: inline-block;
}
.section-underline {
  position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background-color: #e5e5e5;
}

/* 表格样式 */
.table-container { width: 90%; margin: 0 auto; }
.el-table th { background-color: #f5a623; color: #000; font-weight: normal; }
.table-operation .el-button--primary { background-color: #409eff; border-color: #409eff; }
.table-operation .el-button--primary:hover { background-color: #66b1ff; border-color: #66b1ff; }

/* 按钮区域 */
.button-container {
  width: 90%;
  margin: 30px auto;
  display: flex;
  align-items: center;
  justify-content: center;
}
.reset-btn {
  padding: 6px 16px; background: #f5f5f5; border: 1px solid #ddd; border-radius: 4px; color: #666; cursor: pointer; font-size: 14px;
}
.upload-btn {
  padding: 6px 16px; background: #409eff; color: #fff; border: none; border-radius: 4px; cursor: pointer; font-size: 14px;
}
.upload-btn:hover { background-color: #66b1ff; }
.button-space { margin: 0 10px; }

/* 响应式适配 */
@media (max-width: 1440px) {
  .form-wrapper { gap: 40px; }
  .data-tips { right: -120px; width: 100px; }
}
@media (max-width: 1200px) {
  .form-wrapper { flex-direction: column; gap: 20px; }
  .form-column.left, .form-column.right { width: 100%; }
  .data-tips { position: static; margin-top: 10px; width: 100%; }
}
</style>