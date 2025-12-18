<template>
  <div class="submit-record-page">
    <div class="main-content">
      <!-- 页面标题 + 刷新按钮 -->
      <div class="page-header">
        <h1 class="page-title">GENE DATA</h1>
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
        <div class="tab-item" @click="$router.push('/data-upload/gene/file')">数据文件上传</div>
        <div class="tab-item" @click="$router.push('/data-upload/gene/single')">单个数据上传</div>
        <div class="tab-item active" @click="$router.push('/data-upload/gene/submit-record')">提交记录</div>
        <div class="tab-underline"></div>
      </div>

      <div class="spacing-between-tabs-and-content"></div>

      <!-- 主内容区 -->
      <div class="content-wrapper">
        <!-- 左侧表格（显示用户自己的所有基因提交记录） -->
        <div class="left-table">
          <div class="custom-table">
            <!-- 表头 -->
            <div class="table-header">
              <div class="table-th" style="width: 100px;">gene</div>
              <div class="table-th" style="width: 80px;">chrom</div>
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
                <div class="table-td" style="width: 100%;">暂无基因提交记录</div>
              </div>
              <div 
                class="table-tr" 
                v-for="(row, index) in submitRecords" 
                :key="row.id || index"
                @click="handleRowClick(row)"
                :class="{ 'current-row': currentRow?.id === row.id }"
              >
                <div class="table-td" style="width: 100px;">{{ row.gene_Symbol }}</div>
                <div class="table-td" style="width: 80px;">{{ row.chrom || '-' }}</div>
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

          <h3 class="detail-title">GENE DETAIL</h3>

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
            <el-form :model="currentDetail" label-width="100px" size="small" class="detail-form">
              <el-form-item label="基因符号:">
                <el-input v-model="currentDetail.geneSymbol" :disabled="!isEditable" placeholder="请输入" style="width: 280px;" />
              </el-form-item>
              <el-form-item label="基因全名:">
                <el-input v-model="currentDetail.geneFullName" :disabled="!isEditable" placeholder="请输入" style="width: 280px;" />
              </el-form-item>
              <el-form-item label="染色体编号:">
                <el-input v-model="currentDetail.chromosomeNo" :disabled="!isEditable" placeholder="1-22/X/Y" style="width: 280px;" />
              </el-form-item>
              <el-form-item label="OMIM编号:">
                <el-input v-model="currentDetail.omimNo" :disabled="!isEditable" placeholder="请输入6-7位数字" style="width: 280px;" />
              </el-form-item>
              <el-form-item label="OMIM链接:">
                <el-input v-model="currentDetail.omimUrl" :disabled="!isEditable" placeholder="请输入URL" style="width: 280px;" />
              </el-form-item>
              <el-form-item label="备 注 :">
                <el-input v-model="currentDetail.notes" :disabled="!isEditable" placeholder="请输入" type="textarea" :rows="3" style="width: 280px;" />
              </el-form-item>
            </el-form>

            <!-- OMIM外部链接表格 -->
            <div class="omim-table-container">
              <h4 class="omim-table-title">基因相关疾病的OMIM外部链接</h4>
              <el-table :data="currentDetail.omimDiseaseList" border size="small" style="width: 100%;">
                <el-table-column prop="omim_disease_id" label="OMIM编号" width="180" />
                <el-table-column prop="omim_disease_url" label="链接" min-width="300">
                  <template #default="scope">
                    <a 
                      :href="scope.row.omim_disease_url" 
                      target="_blank" 
                      style="color: #409eff; text-decoration: underline;"
                      v-if="scope.row.omim_disease_url"
                    >
                      {{ scope.row.omim_disease_url }}
                    </a>
                    <span v-else>-</span>
                  </template>
                </el-table-column>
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
import request from '@/utils/request';

// 状态管理
const loading = ref(false);
const detailLoading = ref(false);
const submitRecords = ref([]);
const currentRow = ref(null);
const currentDetail = ref({});
const isEditable = ref(false);
const currentStatus = ref('');

// 接口基础路径
const baseUrl = 'http://localhost:8080/zl';

// 页面加载时自动获取用户提交记录
onMounted(() => {
  fetchMySubmitRecords();
});

/**
 * 1. 获取用户自己的基因提交记录（对接 /my-list 接口）
 */
const fetchMySubmitRecords = async () => {
  loading.value = true;
  try {
    const res = await request({
      url: `${baseUrl}/platform/import/my-list`,
      method: 'GET',
      headers: {
        token: localStorage.getItem('token') || ''
      }
    });

    if (res.code === 0 && res.data?.list) {
      // 筛选出基因类型（datatype=gene）的记录
      submitRecords.value = res.data.list
        .filter(item => item.datatype === 'gene')
        .map(item => ({
          id: item.id || '',
          gene_Symbol: item.gene_Symbol || '',
          chrom: item.chrom || '',
          createdtime: item.createdtime || '',
          createdby: item.createdby || '',
          status: item.status || ''
        }))
        // 状态筛选
        .filter(item => currentStatus.value === '' || item.status === currentStatus.value);
    } else {
      submitRecords.value = [];
      ElMessage.warning('获取提交记录失败：' + (res.msg || '接口返回异常'));
    }
  } catch (error) {
    console.error('获取基因提交记录异常：', error);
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
  isEditable.value = false;

  try {
    const res = await request({
      url: `${baseUrl}/platform/import/detail`,
      method: 'GET',
      headers: {
        token: localStorage.getItem('token') || ''
      },
      params: {
        record_id: row.id
      }
    });

    if (res.code === 0 && res.data?.detail) {
      const detail = res.data.detail;
      // 提取相关疾病OMIM（接口返回可能是多个，如 related_diseases_OMMIMID_1）
      const omimDiseaseList = [];
      let i = 1;
      while (detail[`related_diseases_OMMIMID_${i}`]) {
        omimDiseaseList.push({
          omim_disease_id: detail[`related_diseases_OMMIMID_${i}`],
          omim_disease_url: detail[`related_diseases_OMMIMURL_${i}`] || ''
        });
        i++;
      }
      // 如果没有多组，添加默认组
      if (omimDiseaseList.length === 0 && detail.OMIM_id) {
        omimDiseaseList.push({
          omim_disease_id: detail.OMIM_id,
          omim_disease_url: detail.OMIM_id_url || ''
        });
      }

      // 格式化详情数据
      currentDetail.value = {
        geneSymbol: detail.gene_symbol || '',
        geneFullName: detail.full_name || '',
        chromosomeNo: detail.CHROM || '',
        omimNo: detail.OMIM_id || '',
        omimUrl: detail.OMIM_id_url || '',
        notes: detail.notes || '',
        omimDiseaseList: omimDiseaseList.length > 0 ? omimDiseaseList : [{ omim_disease_id: '', omim_disease_url: '' }]
      };
    } else {
      currentDetail.value = { omimDiseaseList: [] };
      ElMessage.warning('获取详情失败：' + (res.msg || '详情数据异常'));
    }
  } catch (error) {
    console.error('获取记录详情异常：', error);
    currentDetail.value = { omimDiseaseList: [] };
    ElMessage.error('获取详情失败，请重试');
  } finally {
    detailLoading.value = false;
  }
};

/**
 * 3. 编辑按钮事件
 */
const handleEdit = (row) => {
  if (!currentRow.value || currentRow.value.id !== row.id) {
    handleRowClick(row);
  }
  isEditable.value = true;
  ElMessage.info('表单已切换为可编辑状态');
};

/**
 * 4. 重新提交事件：对接 manual/gene 接口
 */
const handleResubmit = async () => {
  if (!currentRow.value) {
    ElMessage.warning('请先选择一条记录');
    return;
  }

  // 表单校验（接口必填项）
  const { geneSymbol, geneFullName, chromosomeNo } = currentDetail.value;
  if (!geneSymbol.trim()) {
    ElMessage.warning('基因符号不能为空（接口必填项）');
    return;
  }
  if (!geneFullName.trim()) {
    ElMessage.warning('基因全名不能为空（接口必填项）');
    return;
  }
  const chromRegex = /^(?:[1-9]|1[0-9]|2[0-2]|X|Y)$/i;
  if (!chromosomeNo.trim() || !chromRegex.test(chromosomeNo.trim())) {
    ElMessage.warning('染色体编号格式错误（应为1-22/X/Y）');
    return;
  }

  // 构造提交数据（严格遵循 manual/gene 接口格式）
  const submitData = {
    geneSymbol: geneSymbol.trim(),
    geneFullName: geneFullName.trim(),
    chrom: chromosomeNo.trim(),
    omimNo: currentDetail.value.omimNo || '',
    omimUrl: currentDetail.value.omimUrl || '',
    notes: currentDetail.value.notes || '',
    // 相关疾病OMIM（取第一条，如需多条可扩展）
    omim_disease_id: currentDetail.value.omimDiseaseList?.[0]?.omim_disease_id || '',
    omim_disease_url: currentDetail.value.omimDiseaseList?.[0]?.omim_disease_url || ''
  };

  loading.value = true;
  try {
    const res = await request({
      url: `${baseUrl}/platform/import/manual/gene`,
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
      fetchMySubmitRecords(); // 刷新列表
    } else {
      ElMessage.error('重新提交失败：' + (res.msg || '提交数据异常'));
    }
  } catch (error) {
    console.error('重新提交基因记录异常：', error);
    ElMessage.error('重新提交失败，请检查网络或登录状态');
  } finally {
    loading.value = false;
  }
};

/**
 * 辅助函数：状态文本映射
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
.main-content { padding: 30px 50px; margin-left: 150px; }

/* 页面头部 */
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; }
.page-title { font-size: 24px; color: #333; font-weight: 500; margin: 0; }

/* 选项卡样式 */
.upload-tabs { position: relative; margin-bottom: 0; padding-bottom: 8px; }
.tab-item { display: inline-block; margin-right: 25px; font-size: 14px; color: #666; cursor: pointer; padding-bottom: 5px; }
.tab-item.active { color: #1989fa; font-weight: 500; }
.tab-underline { position: absolute; left: 0; bottom: 0; width: 100%; height: 1px; background-color: #e5e5e5; }

/* 自定义表格样式 */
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
.left-table { width: 40%; }
.right-detail { width: 60%; }

/* 表单样式 */
.detail-form { width: 80%; margin-bottom: 30px; }
.el-form-item { margin-bottom: 16px !important; }
.el-input.is-disabled .el-input__wrapper { background-color: #f5f5f5; }

/* OMIM表格样式 */
.omim-table-container { width: 80%; }
.omim-table-title { font-size: 14px; color: #333; font-weight: 500; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #e5e5e5; }
.el-table th { background-color: #f5f5f5; color: #333; font-weight: 500; }

/* 其他样式 */
.spacing-between-tabs-and-content { height: 30px; }
.status-filter { text-align: right; margin-bottom: 15px; font-size: 14px; }
.status-filter .el-select { width: 140px; margin-left: 8px; }
.detail-title { font-size: 18px; color: #333; margin-bottom: 20px; font-weight: 500; }

/* 响应式适配 */
@media (max-width: 1440px) {
  .main-content { padding: 20px 30px; }
  .table-td { font-size: 11px; padding: 8px; }
}
@media (max-width: 1200px) {
  .content-wrapper { flex-direction: column; }
  .left-table, .right-detail { width: 100%; }
  .detail-form { width: 100%; }
  .omim-table-container { width: 100%; }
}
</style>