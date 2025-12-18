<template>
  <div class="submit-record-page">
    <div class="main-content">
      <!-- 页面标题 + 刷新按钮 -->
      <div class="page-header">
        <h1 class="page-title">VARIATION DATA</h1>
        <button 
          class="refresh-btn"
          @click="fetchMySubmitRecords"
          style="background:#f5f5f5; color:#333; border:none; padding:4px 12px; border-radius:4px; cursor:pointer; font-size:12px; display:inline-flex; align-items:center; gap:4px;"
        >
          <svg-icon icon="refresh" size="14" /> 刷新记录
        </button>
      </div>

      <!-- 选项卡 -->
      <div class="upload-tabs">
        <div class="tab-item" @click="$router.push('/data-upload/variation/file')">数据文件上传</div>
        <div class="tab-item" @click="$router.push('/data-upload/variation/single')">单个数据上传</div>
        <div class="tab-item active" @click="$router.push('/data-upload/variation/submit-record')">提交记录</div>
        <div class="tab-underline"></div>
      </div>

      <div class="spacing-between-tabs-and-content"></div>

      <!-- 主内容区 -->
      <div class="content-wrapper">
        <!-- 左侧表格（显示用户自己的所有变异提交记录） -->
        <div class="left-table">
          <div class="custom-table">
            <!-- 表头 -->
            <div class="table-header">
              <div class="table-th" style="width: 100px;">gene</div>
              <div class="table-th" style="width: 180px;">hgvs</div>
              <div class="table-th" style="width: 150px;">update_time</div>
              <div class="table-th" style="width: 80px;">submit</div>
              <div class="table-th" style="width: 100px;">status</div>
              <div class="table-th" style="width: 220px;">操作</div>
            </div>
            <!-- 表体：加载状态/无数据/真实数据 -->
            <div class="table-body">
              <div v-if="loading" class="loading-row">
                <div class="table-td" style="width: 100%;">加载中...</div>
              </div>
              <div v-else-if="submitRecords.length === 0" class="empty-row">
                <div class="table-td" style="width: 100%;">暂无变异提交记录</div>
              </div>
              <div 
                class="table-tr" 
                v-for="(row, index) in submitRecords" 
                :key="row.id || index"
                @click="handleRowClick(row)"
                :class="{ 'current-row': currentRow?.id === row.id }"
              >
                <div class="table-td" style="width: 100px;">{{ row.gene_Symbol }}</div>
                <div class="table-td" style="width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">{{ row.hgvs || '-' }}</div>
                <div class="table-td" style="width: 150px;">{{ formatTime(row.createdtime) }}</div>
                <div class="table-td" style="width: 80px;">{{ row.createdby || '我' }}</div>
                <div class="table-td" style="width: 100px;">
                  <span :class="statusClass(row.status)">{{ statusText(row.status) }}</span>
                </div>
                <!-- 操作列按钮（100%显示） -->
                <div class="table-td" style="width: 220px; text-align: center;">
                  <button 
                    style="background:#409eff; color:white; border:none; padding:4px 12px; border-radius:4px; margin-right:10px; cursor:pointer; font-size:12px;"
                    @click.stop="handleEdit(row)"
                  >
                    编辑
                  </button>
                  <button 
                    style="background:#f56c6c; color:white; border:none; padding:4px 12px; border-radius:4px; cursor:pointer; font-size:12px;"
                    @click.stop="handleResubmit(row)"
                  >
                    重新提交
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 右侧详情区 -->
        <div class="right-detail">
          <div class="status-filter">
            <span>状态筛选：</span>
            <el-select v-model="currentStatus" placeholder="全部状态" size="small" @change="fetchMySubmitRecords">
              <el-option label="全部" value="" />
              <el-option label="已录入" value="entered" />
              <el-option label="审核中" value="verifying" />
              <el-option label="已通过" value="approved" />
              <el-option label="已驳回" value="rejected" />
            </el-select>
          </div>

          <h3 class="detail-title">VARIATION DETAIL</h3>

          <!-- 无选中记录提示 -->
          <div v-if="!currentRow" class="no-selection-tip">
            <div style="text-align: center; padding: 80px 0; color: #999; font-size: 14px;">
              <svg-icon icon="empty" size="48" style="margin-bottom: 16px; display: block; margin-left: auto; margin-right: auto;" />
              请选择一条提交记录查看详情
            </div>
          </div>

          <!-- 详情加载中 -->
          <div v-else-if="detailLoading" class="detail-loading">
            <div style="text-align: center; padding: 80px 0; color: #999; font-size: 14px;">加载详情中...</div>
          </div>

          <!-- 有选中记录时显示表单 -->
          <div v-else>
            <div class="form-wrapper">
              <div class="form-column left">
                <el-form :model="currentDetail" label-width="120px" size="small">
                  <el-form-item label="基因符号:">
                    <el-input v-model="currentDetail.geneSymbol" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="染色体:">
                    <el-input v-model="currentDetail.chrom" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="变异起始位置:">
                    <el-input v-model="currentDetail.pos_start" :disabled="!isEditable" placeholder="请输入整数" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="变异结束位置:">
                    <el-input v-model="currentDetail.pos_end" :disabled="!isEditable" placeholder="请输入整数" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="参考碱基:">
                    <el-input v-model="currentDetail.ref_allele" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="替代碱基:">
                    <el-input v-model="currentDetail.alt_allele" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="rsID:">
                    <el-input v-model="currentDetail.rsID" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                </el-form>
              </div>

              <div class="form-column right">
                <el-form :model="currentDetail" label-width="140px" size="small">
                  <el-form-item label="HGVS:">
                    <el-input v-model="currentDetail.hgvs" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="HGVS C (DNA描述):">
                    <el-input v-model="currentDetail.hgvs_c" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="HGVS P (蛋白描述):">
                    <el-input v-model="currentDetail.hgvs_p" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="NM ID:">
                    <el-input v-model="currentDetail.NM_id" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="变异类型:">
                    <el-input v-model="currentDetail.VariantType" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="相关疾病:">
                    <el-input v-model="currentDetail.disease" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                  <el-form-item label="临床意义:">
                    <el-input v-model="currentDetail.ClinicalSignificance" :disabled="!isEditable" placeholder="请输入" :style="inputStyle" />
                  </el-form-item>
                </el-form>
              </div>
            </div>

            <!-- 附加信息表格 -->
            <div class="additional-info-container">
              <h4 class="additional-info-title">附加信息</h4>
              <el-table :data="currentDetail.addinfoList" border size="small" style="width: 100%;">
                <el-table-column prop="Submitter" label="Submitter" min-width="120" />
                <el-table-column prop="SCVaccession" label="SCVaccession" min-width="120" />
                <el-table-column prop="review_status" label="Review Status" min-width="120" />
                <el-table-column prop="ClinicalSignificance_Submission" label="Clinical Significance" min-width="180" />
                <el-table-column prop="Disease_Submission" label="Disease Submission" min-width="150" />
                <el-table-column prop="Comment" label="Comment" min-width="150" />
                <el-table-column prop="HGMD_id" label="HGMD ID" min-width="120" />
                <el-table-column prop="Year" label="Year" min-width="80" />
                <el-table-column prop="journal" label="Journal" min-width="150" />
              </el-table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import request from '@/utils/request'; // 假设项目已配置axios请求工具

// 状态管理
const loading = ref(false); // 列表加载状态
const detailLoading = ref(false); // 详情加载状态
const submitRecords = ref([]); // 用户的所有变异提交记录
const currentRow = ref(null); // 当前选中行
const currentDetail = ref({}); // 当前选中记录的详情
const isEditable = ref(false); // 表单是否可编辑
const currentStatus = ref(''); // 状态筛选
const inputStyle = { width: '220px' };

// 接口基础路径
const baseUrl = 'http://localhost:8080/zl';

// 页面加载时自动获取用户提交记录
onMounted(() => {
  fetchMySubmitRecords();
});

/**
 * 1. 获取用户自己的变异提交记录（对接 /my-list 接口）
 */
const fetchMySubmitRecords = async () => {
  loading.value = true;
  try {
    const res = await request({
      url: `${baseUrl}/platform/import/my-list`,
      method: 'GET',
      headers: {
        token: localStorage.getItem('token') || '' // 从本地存储获取token（根据项目实际存储方式调整）
      }
    });

    // 严格遵循接口返回格式
    if (res.code === 0 && res.data?.list) {
      // 筛选出变异类型（datatype=variant）的记录
      submitRecords.value = res.data.list
        .filter(item => item.datatype === 'variant')
        .map(item => ({
          id: item.id || '', // 记录ID（record_id）
          gene_Symbol: item.gene_Symbol || '', // 基因符号
          hgvs: item.hgvs || '', // HGVS（接口返回可能没有，后续详情接口补充）
          createdtime: item.createdtime || '', // 提交时间
          createdby: item.createdby || '', // 提交人
          status: item.status || '' // 状态（entered/verifying/approved/rejected）
        }))
        // 状态筛选
        .filter(item => currentStatus.value === '' || item.status === currentStatus.value);
    } else {
      submitRecords.value = [];
      ElMessage.warning('获取提交记录失败：' + (res.msg || '接口返回异常'));
    }
  } catch (error) {
    console.error('获取变异提交记录异常：', error);
    submitRecords.value = [];
    ElMessage.error('获取提交记录失败，请检查网络或登录状态');
  } finally {
    loading.value = false;
  }
};

/**
 * 2. 行点击事件：获取记录详情（对接 /detail 接口）
 */
const handleRowClick = async (row) => {
  currentRow.value = row;
  detailLoading.value = true;
  isEditable.value = false; // 切换行时默认不可编辑

  try {
    const res = await request({
      url: `${baseUrl}/platform/import/detail`,
      method: 'GET',
      headers: {
        token: localStorage.getItem('token') || ''
      },
      params: {
        record_id: row.id // 传递记录ID
      }
    });

    if (res.code === 0 && res.data?.detail) {
      // 格式化详情数据（严格映射接口返回的detail字段）
      const detail = res.data.detail;
      currentDetail.value = {
        // 基础信息
        geneSymbol: detail.gene_symbol || '',
        chrom: detail.CHROM || '',
        pos_start: detail.pos_start || '',
        pos_end: detail.pos_end || '',
        ref_allele: detail.ref_allele || '',
        alt_allele: detail.alt_allele || '',
        hgvs: detail.hgvs || '',
        hgvs_c: detail.hgvs_c || '',
        hgvs_p: detail.hgvs_p || '',
        NM_id: detail.NM_id || '',
        rsID: detail.rsID || '',
        VariantType: detail.VariantType || '',
        disease: detail.disease || '',
        ClinicalSignificance: detail.ClinicalSignificance || '',
        PubMed_id: detail.PubMed_id || '',
        PubMed_id_url: detail.PubMed_id_url || '',
        source: detail.source || '',
        notes: detail.notes || '',
        // 附加信息（接口返回可能是多个related_diseases，这里简化处理）
        addinfoList: [
          {
            Submitter: detail.Submitter || '',
            SCVaccession: detail.SCVaccession || '',
            review_status: detail.review_status || '',
            ClinicalSignificance_Submission: detail.ClinicalSignificance_Submission || '',
            Disease_Submission: detail.Disease_Submission || '',
            Comment: detail.Comment || '',
            region: detail.region || '',
            HGMD_id: detail.HGMD_id || '',
            Year: detail.Year || '',
            journal: detail.journal || '',
            volum: detail.volum || '',
            page: detail.page || '',
            impact_factor: detail.impact_factor || '',
            notes: detail.notes || ''
          }
        ]
      };
    } else {
      currentDetail.value = {};
      ElMessage.warning('获取详情失败：' + (res.msg || '详情数据异常'));
    }
  } catch (error) {
    console.error('获取记录详情异常：', error);
    currentDetail.value = {};
    ElMessage.error('获取详情失败，请重试');
  } finally {
    detailLoading.value = false;
  }
};

/**
 * 3. 编辑按钮事件：切换可编辑状态
 */
const handleEdit = (row) => {
  if (!currentRow.value || currentRow.value.id !== row.id) {
    handleRowClick(row); // 未加载详情则先加载
  }
  isEditable.value = true;
  ElMessage.info('表单已切换为可编辑状态');
};

/**
 * 4. 重新提交事件：对接 manual/variant 接口
 */
const handleResubmit = async () => {
  if (!currentRow.value) {
    ElMessage.warning('请先选择一条记录');
    return;
  }

  // 表单校验（按接口必填项校验）
  const { geneSymbol } = currentDetail.value;
  if (!geneSymbol.trim()) {
    ElMessage.warning('基因符号不能为空（接口必填项）');
    return;
  }

  // 构造提交数据（严格遵循 manual/variant 接口的body格式）
  const submitData = {
    varinat: { // 注意接口字段是varinat（可能是笔误，按文档写）
      geneSymbol: currentDetail.value.geneSymbol || '',
      chrom: currentDetail.value.chrom || '',
      pos_start: currentDetail.value.pos_start || '',
      pos_end: currentDetail.value.pos_end || '',
      ref_allele: currentDetail.value.ref_allele || '',
      alt_allele: currentDetail.value.alt_allele || '',
      hgvs: currentDetail.value.hgvs || '',
      hgvs_c: currentDetail.value.hgvs_c || '',
      hgvs_p: currentDetail.value.hgvs_p || '',
      NM_id: currentDetail.value.NM_id || '',
      rsID: currentDetail.value.rsID || '',
      VariantType: currentDetail.value.VariantType || '',
      disease: currentDetail.value.disease || '',
      ClinicalSignificance: currentDetail.value.ClinicalSignificance || '',
      PubMed_id: currentDetail.value.PubMed_id || '',
      PubMed_id_url: currentDetail.value.PubMed_id_url || '',
      source: currentDetail.value.source || '',
      notes: currentDetail.value.notes || ''
    },
    addinfo: { // 附加信息
      hgvs: currentDetail.value.hgvs || '', // 接口必填项
      Submitter: currentDetail.value.addinfoList?.[0]?.Submitter || '',
      SCVaccession: currentDetail.value.addinfoList?.[0]?.SCVaccession || '',
      review_status: currentDetail.value.addinfoList?.[0]?.review_status || '',
      ClinicalSignificance_Submission: currentDetail.value.addinfoList?.[0]?.ClinicalSignificance_Submission || '',
      Disease_Submission: currentDetail.value.addinfoList?.[0]?.Disease_Submission || '',
      Comment: currentDetail.value.addinfoList?.[0]?.Comment || '',
      region: currentDetail.value.addinfoList?.[0]?.region || '',
      HGMD_id: currentDetail.value.addinfoList?.[0]?.HGMD_id || '',
      Year: currentDetail.value.addinfoList?.[0]?.Year || '',
      journal: currentDetail.value.addinfoList?.[0]?.journal || '',
      volum: currentDetail.value.addinfoList?.[0]?.volum || '',
      page: currentDetail.value.addinfoList?.[0]?.page || '',
      impact_factor: currentDetail.value.addinfoList?.[0]?.impact_factor || '',
      notes: currentDetail.value.addinfoList?.[0]?.notes || ''
    }
  };

  loading.value = true;
  try {
    const res = await request({
      url: `${baseUrl}/platform/import/manual/variant`,
      method: 'POST',
      headers: {
        token: localStorage.getItem('token') || '',
        'Content-Type': 'application/json'
      },
      data: submitData
    });

    if (res.code === 0) {
      ElMessage.success(`重新提交成功！记录ID：${res.data?.record_id}`);
      isEditable.value = false;
      fetchMySubmitRecords(); // 重新获取记录列表
    } else {
      ElMessage.error('重新提交失败：' + (res.msg || '提交数据异常'));
    }
  } catch (error) {
    console.error('重新提交变异记录异常：', error);
    ElMessage.error('重新提交失败，请检查网络或登录状态');
  } finally {
    loading.value = false;
  }
};

/**
 * 辅助函数：状态文本映射（接口返回英文状态转中文）
 */
const statusText = (status) => {
  const statusMap = {
    'entered': '已录入',
    'verifying': '审核中',
    'approved': '已通过',
    'rejected': '已驳回',
    'error': '错误'
  };
  return statusMap[status] || status;
};

/**
 * 辅助函数：状态标签样式
 */
const statusClass = (status) => {
  const classMap = {
    'entered': 'status-entered',
    'verifying': 'status-verifying',
    'approved': 'status-approved',
    'rejected': 'status-rejected',
    'error': 'status-error'
  };
  return classMap[status] || '';
};

/**
 * 辅助函数：时间格式化
 */
const formatTime = (time) => {
  if (!time) return '';
  // 处理接口返回的时间格式（如 "yyyy-mm-dd 1200" 转 "yyyy-mm-dd HH:MM"）
  if (time.includes(' ')) {
    const [date, hour] = time.split(' ');
    if (hour.length === 4) {
      return `${date} ${hour.slice(0, 2)}:${hour.slice(2)}`;
    }
    return time;
  }
  return time;
};
</script>

<style scoped>
/* 基础样式 */
.submit-record-page { width: 100%; min-height: 100vh; background-color: #fff; }
.main-content { padding: 30px 50px; margin-left: 200px; }

/* 页面头部 */
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; }
.page-title { font-size: 24px; color: #333; font-weight: 500; margin: 0; }

/* 选项卡样式 */
.upload-tabs { position: relative; margin-bottom: 0; padding-bottom: 8px; }
.tab-item { display: inline-block; margin-right: 25px; font-size: 14px; color: #666; cursor: pointer; padding-bottom: 5px; }
.tab-item.active { color: #1989fa; font-weight: 500; }
.tab-underline { position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background-color: #e5e5e5; }

/* 自定义表格样式（确保按钮显示） */
.custom-table { width: 100%; border: 1px solid #e5e5e5; border-collapse: collapse; }
.table-header { display: flex; background-color: #f5f5f5; border-bottom: 1px solid #e5e5e5; }
.table-th { padding: 10px; text-align: center; font-size: 14px; color: #333; font-weight: 500; border-right: 1px solid #e5e5e5; }
.table-body { max-height: 600px; overflow-y: auto; }
.table-tr { display: flex; border-bottom: 1px solid #e5e5e5; cursor: pointer; }
.table-tr:hover { background-color: #fafafa; }
.table-tr.current-row { background-color: #e6f7ff; }
.table-td { padding: 10px; text-align: center; font-size: 12px; color: #666; border-right: 1px solid #e5e5e5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* 加载/无数据样式 */
.loading-row, .empty-row { display: flex; justify-content: center; align-items: center; height: 150px; color: #999; font-size: 14px; }

/* 状态标签样式 */
.status-entered { color: #909399; }
.status-verifying { color: #409eff; }
.status-approved { color: #67c23a; }
.status-rejected { color: #f56c6c; }
.status-error { color: #ff9800; }

/* 主内容布局 */
.content-wrapper { display: flex; gap: 20px; width: 100%; }
.left-table { width: 42%; }
.right-detail { width: 58%; }

/* 无选中记录提示 */
.no-selection-tip { color: #999; }

/* 表单样式 */
.form-wrapper { display: flex; gap: 30px; margin-bottom: 30px; flex-wrap: wrap; }
.form-column { flex: 1; min-width: 300px; }
.el-form-item { margin-bottom: 12px !important; }
.el-input.is-disabled .el-input__wrapper { background-color: #f5f5f5; }

/* 附加信息表格样式 */
.additional-info-container { width: 100%; margin-top: 20px; }
.additional-info-title { font-size: 14px; color: #333; font-weight: 500; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #e5e5e5; }
.el-table th { background-color: #f5f5f5; color: #333; font-weight: 500; }

/* 其他样式 */
.spacing-between-tabs-and-content { height: 30px; }
.status-filter { text-align: right; margin-bottom: 15px; font-size: 14px; }
.status-filter .el-select { width: 140px; margin-left: 8px; }
.detail-title { font-size: 18px; color: #333; margin-bottom: 20px; font-weight: 500; }

/* 响应式适配 */
@media (max-width: 1600px) {
  .left-table { width: 40%; }
  .right-detail { width: 60%; }
}
@media (max-width: 1440px) {
  .main-content { padding: 20px 30px; margin-left: 180px; }
  .table-td { font-size: 11px; padding: 8px; }
  .form-wrapper { gap: 20px; }
}
@media (max-width: 1200px) {
  .main-content { margin-left: 150px; }
  .content-wrapper { flex-direction: column; }
  .left-table, .right-detail { width: 100%; }
}
</style>