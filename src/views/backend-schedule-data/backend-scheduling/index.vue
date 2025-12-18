<template>
  <div class="app-container">
    <el-form :model="queryForm" ref="queryFormRef" :inline="true" key="1">
      <el-form-item label="工序" prop="processId">
        <el-select
            v-model="queryForm.processId"
            filterable
            clearable
            placeholder="请选择设备">
          <el-option
              v-for="process in processList"
              :key="process.id"
              :label="process.name"
              :value="process.id">
          </el-option>
        </el-select>
      </el-form-item>

    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col v-for="(action, index) in actions" :key="index" :span="1.5">
        <el-button
            plain
            type="primary"
            :icon="action.icon"
            @click="action.handler"
        >
          {{ action.label }}
        </el-button>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <el-table
            :data="greyFlowOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @selectionChange="handleSelectionChange"
        >
<!--          <el-table-column type="selection" width="55"></el-table-column>-->
          <el-table-column
              v-if="greyFlowOrderList.some(item => item.processName)"
              label="工序" align="center" key="processName" prop="processName" width="120"/>

          <el-table-column label="工单编码" align="center" key="productionOrderCode" prop="productionOrderCode" width="180"/>

          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="120"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="120"/>

          <el-table-column label="规格型号" align="center" key="specification" prop="specification" width="150"/>
          <el-table-column label="毛高" align="center" key="pileHeight" prop="pileHeight" width="150"/>
          <el-table-column label="克重" align="center" key="gramWeight" prop="gramWeight" width="150"/>
          <el-table-column label="幅宽" align="center" key="breadth" prop="breadth" width="150"/>
          <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing" width="150"/>
          <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum" width="150"/>
          <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight" width="150"/>
          <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth" width="150"/>
          <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp" width="150"/>
          <el-table-column label="烫光" align="center" key="lustring" prop="lustring" width="150"/>
          <el-table-column label="刷毛" align="center" key="brushing" prop="brushing" width="150"/>
          <el-table-column label="包装长度" align="center" key="packageLength" prop="packageLength" width="150"/>
          <el-table-column label="实际下机长度" align="center" key="allCurrentLength" prop="allCurrentLength" fixed="right" width="150"/>
          <el-table-column label="最早交期" align="center" key="earliestDeliveryTime" prop="earliestDeliveryTime" width="180"/>
          <el-table-column label="最晚交期" align="center" key="latestDeliveryTime" prop="latestDeliveryTime" width="180"/>

          <el-table-column label="操作" align="center" fixed="right" width="200">
            <template #default="scope">
              <el-button
                  :disabled="scope.row.type === 1"
                  link
                  type="primary"
                  @click="handleDispatchTask(scope.row)"
              >
                分派任务
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

  </div>
</template>

<style scoped>
</style>

<script setup>
import { ref, onMounted } from 'vue';

import {dispatchTask, getGreyFlowOrderList} from "@/api/backend-production/backend-production.js";
import {getProcessSelect} from "@/api/factory/technique/process.js";
import modal from "@/plugins/modal.js";

// 查询参数
const queryForm = ref({
  processId: undefined
});

const queryFormRef = ref(null);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleQuery },
  { label: '重置', icon: 'Refresh', handler: resetQueryForm },
  // { label: '导出', icon: '', handler: handleExport }
];

// ----------------------------------------------------- 坯布流转单 -----------------------------------------------------
// 合并工单的坯布流转单列表
const greyFlowOrderList = ref([]);
// 加载
const loading = ref(true);

// 工单类型 1:绒经工单 2:织布工单 3:底径工单
const type = ['绒经工单', '织布工单', '底径工单']
const formatType = (row) => {
  return type[row.type] || '未知状态';
}

// 工序工单状态 0:未排产 1:已排产 2:生产中 3:已完成
const statusMap = [
  { label: '未排产', type: '' },
  { label: '已排产', type: 'warning' },
  { label: '生产中', type: 'warning' },
  { label: '已完成', type: 'info' },
  { label: '强制结束', type: 'danger' }
];
const formatStatus = (status) => {
  return statusMap[status]?.label || '未知状态';
};
const getStatusType = (status) => {
  return statusMap[status]?.type;
};


// 初始调用
onMounted(() => {
  // 后整理调度获取合并工单的坯布流转单
  useGetGreyFlowOrderList();
  // 设备list
  useGetProcessList();
});

// 获取设备
const processList = ref([]);
function useGetProcessList() {
  getProcessSelect().then(response => {
    processList.value = response.data;
  })
}

// 后整理调度获取合并工单的坯布流转单
function useGetGreyFlowOrderList() {
  getGreyFlowOrderList(queryForm.value).then(response => {
    greyFlowOrderList.value = response.data;
    loading.value = false;
  });
}

// 搜索
function handleQuery() {
  // 获取列表数据
  useGetGreyFlowOrderList();
}

// 重置查询
function resetQueryForm() {
  queryFormRef.value?.resetFields();
  useGetGreyFlowOrderList();
}


const selectOrderList = ref([]);
function handleSelectionChange(val) {
  selectOrderList.value = val;
}

// 分派任务
async function handleDispatchTask(row) {
  console.log(row);
  let params = {
    productionOrderId: row.productionOrderId,
    processId: queryForm.value.processId ? queryForm.value.processId : null
  }
  console.log(params)

  await dispatchTask(params);
  modal.msgSuccess("任务分派成功");

  // 获取列表数据
  useGetGreyFlowOrderList();
}

// 导出操作
function handleExport() {
  // proxy.download('unitManagement/unitInformation/export', {
  //   ...queryParams.value
  // }, `unitInformation_${new Date().getTime()}.xlsx`)
}




</script>
