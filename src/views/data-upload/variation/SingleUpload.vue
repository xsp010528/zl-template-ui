<template>
  <div class="single-upload-page">
    <div class="main-content">
      <!-- 页面标题 -->
      <h1 class="page-title">VARIATION DATA</h1>

      <!-- 选项卡（与变异相关路由对应） -->
      <div class="upload-tabs">
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'VariationFileUpload' }"
          @click="$router.push({ name: 'VariationFileUpload' })"
        >
          数据文件上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'VariationSingleUpload' }"
          @click="$router.push({ name: 'VariationSingleUpload' })"
        >
          单个数据上传
        </div>
        <div 
          class="tab-item" 
          :class="{ active: currentRouteName === 'VariationSubmitRecord' }"
          @click="$router.push({ name: 'VariationSubmitRecord' })"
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
              <el-input v-model="variantData.geneName" placeholder="请输入（必填）" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="变异起始位置:">
              <el-input v-model="variantData.posStart" placeholder="请输入整数（必填）" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="变异结束位置:">
              <el-input v-model="variantData.posEnd" placeholder="请输入整数（必填）" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="参考碱基序列:">
              <el-input v-model="variantData.refSeq" placeholder="请输入（必填）" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="rsID:">
              <el-input v-model="variantData.rsId" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="临床意义:">
              <el-input v-model="variantData.clinicalSignificance" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
          </el-form>
        </div>

        <!-- 右侧表单列 -->
        <div class="form-column right">
          <el-form label-width="140px" size="small">
            <!-- 关键修改：HGVS 占位符去掉“必填”提示 -->
            <el-form-item label="HGVS:">
              <el-input v-model="variantData.hgvs" placeholder="请输入(必填)" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="HGVS C (DNA描述):">
              <el-input v-model="variantData.hgvsC" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="HGVS G (蛋白质描述):">
              <el-input v-model="variantData.hgvsG" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="变异类型:">
              <el-input v-model="variantData.varType" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="变异相关疾病:">
              <el-input v-model="variantData.relatedDisease" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
            <el-form-item label="备注:">
              <el-input v-model="variantData.remark" placeholder="请输入" :style="inputStyle"></el-input>
            </el-form-item>
          </el-form>
        </div>

        <!-- 数据提示区域：去掉 HGVS 必填说明 -->
        <div class="data-tips">
          <p>数据提示：</p>
          <p>1. 基因符号、变异起始/结束位置、参考碱基序列为必填项</p>
          <p>2. 变异起始/结束位置必须输入整数</p>
          <p>3. 表格至少保留1行有效数据</p>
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
          :data="addinfosData" 
          border 
          size="small"
          style="width: 100%;"
        >
          <!-- 可输入列（字段名与后端 addinfos 列表字段完全一致） -->
          <el-table-column prop="review_status" label="review_status" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.review_status" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="submitters" label="submitters" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.submitters" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="scv_accession" label="scv_accession" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.scv_accession" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="clinical_significance_submission" label="clinical_significance_submission" min-width="200">
            <template #default="scope"><el-input v-model="scope.row.clinical_significance_submission" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="disease_submission" label="disease_submission" min-width="150">
            <template #default="scope"><el-input v-model="scope.row.disease_submission" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="comment" label="comment" min-width="150">
            <template #default="scope"><el-input v-model="scope.row.comment" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="region" label="region" min-width="150">
            <template #default="scope"><el-input v-model="scope.row.region" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="HGMD_id" label="HGMD_id" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.HGMD_id" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="Year" label="Year" min-width="100">
            <template #default="scope"><el-input v-model="scope.row.Year" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="journal" label="journal" min-width="150">
            <template #default="scope"><el-input v-model="scope.row.journal" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="volum" label="volum" min-width="100">
            <template #default="scope"><el-input v-model="scope.row.volum" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="page" label="page" min-width="100">
            <template #default="scope"><el-input v-model="scope.row.page" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <el-table-column prop="impact_factor" label="impact_factor" min-width="120">
            <template #default="scope"><el-input v-model="scope.row.impact_factor" placeholder="请输入" size="small"></el-input></template>
          </el-table-column>
          <!-- 删除行列 -->
          <el-table-column label="操作" width="80" align="center">
            <template #default="scope">
              <el-button type="text" size="small" @click="deleteTableRow(scope.$index)" style="color: #ff4d4f;">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <!-- 按钮区域 -->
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
// 导入变异单个上传接口（核心，与后端联通）
import { uploadVariationSingle } from '@/api/variation';

// 路由相关：选项卡激活状态判断
const route = useRoute();
const currentRouteName = computed(() => route.name);

// 统一输入框长度
const inputStyle = { width: '250px' };

// 主表单数据（字段名与后端 VariantManualForm 完全对齐！）
const variantData = ref({
  geneName: '',            // 后端要求：geneName（原geneSymbol，必填）
  posStart: '',            // 后端要求：posStart（原startPos，必填+整数）
  posEnd: '',              // 后端要求：posEnd（原endPos，必填+整数）
  refSeq: '',              // 参考碱基序列（必填，后端字段一致）
  rsId: '',                // rsID（后端字段一致）
  clinicalSignificance: '',// 临床意义（后端字段一致）
  hgvs: '',                // HGVS（改为非必填，后端字段一致）
  hgvsC: '',               // HGVS C（后端字段一致）
  hgvsG: '',               // HGVS G（后端字段一致）
  varType: '',             // 变异类型（后端字段一致）
  relatedDisease: '',      // 变异相关疾病（后端字段一致）
  remark: ''               // 备注（后端字段一致）
});

// 附加信息表格数据（字段名与后端 addinfos 列表完全一致）
const addinfosData = ref([createEmptyAddinfoRow()]);

// 创建空的附加信息行
function createEmptyAddinfoRow() {
  return {
    review_status: '',
    submitters: '',
    scv_accession: '',
    clinical_significance_submission: '',
    disease_submission: '',
    comment: '',
    region: '',
    HGMD_id: '',
    Year: '',
    journal: '',
    volum: '',
    page: '',
    impact_factor: ''
  };
}

// 动态添加表格行
const addTableRow = () => {
  addinfosData.value.push(createEmptyAddinfoRow());
  ElMessage.success('已添加新行');
};

// 动态删除表格行（至少保留1行）
const deleteTableRow = (index) => {
  if (addinfosData.value.length <= 1) {
    ElMessage.warning('至少保留一行数据');
    return;
  }
  addinfosData.value.splice(index, 1);
  ElMessage.info('已删除该行');
};

// 重置表单
const handleReset = () => {
  // 清空主表单所有字段
  Object.keys(variantData.value).forEach(key => {
    variantData.value[key] = '';
  });
  // 重置表格为1行空数据
  addinfosData.value = [createEmptyAddinfoRow()];
  ElMessage.info('表单已重置');
};

// 上传（核心：字段名对齐+整数格式校验）
const handleUpload = async () => {
  const { geneName, posStart, posEnd, refSeq } = variantData.value;

  // 1. 校验必填项（仅保留原必填项，去掉 HGVS 校验）
  if (!geneName.trim()) {
    ElMessage.warning('请输入基因符号（必填项）');
    return;
  }
  if (!posStart.trim()) {
    ElMessage.warning('请输入变异起始位置（必填项）');
    return;
  }
  if (!posEnd.trim()) {
    ElMessage.warning('请输入变异结束位置（必填项）');
    return;
  }
  if (!refSeq.trim()) {
    ElMessage.warning('请输入参考碱基序列（必填项）');
    return;
  }

  // 2. 校验posStart/posEnd为整数（后端要求必须是整数）
  const posStartNum = Number(posStart.trim());
  const posEndNum = Number(posEnd.trim());
  if (isNaN(posStartNum) || !Number.isInteger(posStartNum)) {
    ElMessage.warning('变异起始位置必须为整数');
    return;
  }
  if (isNaN(posEndNum) || !Number.isInteger(posEndNum)) {
    ElMessage.warning('变异结束位置必须为整数');
    return;
  }

  // 3. 构造后端要求的 JSON 格式（{ variant: {}, addinfos: [] }）
  const uploadData = {
    variant: {
      ...variantData.value,
      posStart: posStartNum, // 转成数字类型（避免后端解析为字符串）
      posEnd: posEndNum      // 转成数字类型
    },
    addinfos: addinfosData.value.filter(row => 
      Object.values(row).some(val => val.trim() !== '')
    )
  };

  // 4. 确保 addinfos 至少有1行数据
  if (uploadData.addinfos.length === 0) {
    uploadData.addinfos = [createEmptyAddinfoRow()];
  }

  try {
    const res = await uploadVariationSingle(uploadData);
    ElMessage.success(res.msg || '单个变异数据上传成功');
    handleReset(); // 上传成功后重置表单
  } catch (error) {
    console.error('变异数据上传失败：', error);
    ElMessage.error('上传失败，请检查数据格式或联系管理员');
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
  gap: 40px;
}
.form-column.left, .form-column.right { width: 45%; }
.el-form-item { margin-bottom: 14px !important; }
.el-form-item__label { white-space: nowrap !important; padding-right: 12px !important; }

/* 数据提示 */
.data-tips { position: absolute; right: -120px; top: 0; font-size: 12px; color: #666; width: 100px; line-height: 1.5; }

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
  .form-wrapper { gap: 30px; }
  .data-tips { right: -100px; width: 90px; }
}
@media (max-width: 1200px) {
  .form-wrapper { flex-direction: column; gap: 20px; }
  .form-column.left, .form-column.right { width: 100%; }
  .data-tips { position: static; margin-top: 10px; width: 100%; }
}
</style>