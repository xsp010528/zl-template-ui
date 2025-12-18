<template>
  <div class="app-container">
    <el-form :model="usingOrderQueryForm" ref="usingOrderQueryFormRef" :inline="true" key="1">

      <el-form-item label="用料编号" prop="code">
        <el-input
            v-model="usingOrderQueryForm.code"
            placeholder="请输入用料编号"
            clearable
            style="width: 190px"
            @keyup.enter="handleUsingOrderQuery"
        />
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
            :data="usingOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="工单编码" align="center" key="code" prop="code" />
          <el-table-column label="数量" align="center" key="num" prop="num" />
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" />

          <el-table-column label="备注" align="center" key="remark" prop="remark"  />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  />
          <el-table-column label="操作" align="center" fixed="right" width="200">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleShowUsingOrderDetail(scope.row)"
              >
                查看明细
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleDeleteUsingOrder(scope.row)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <pagination
            :total="usingOrderListTotal"
            v-model:page="usingOrderQueryForm.pageNum"
            v-model:limit="usingOrderQueryForm.pageSize"
            @pagination="useGetUsingOrderList"
        />
      </el-col>
    </el-row>

    <el-dialog title="报工单" v-model="usingOrderDetailDialogShow" width="1300px" append-to-body draggable>
      <div>
        <el-table
            :data="usingOrderDetailList"
            highlight-current-row
            stripe
            border
            style="width: 100%">
          <el-table-column label="产品名称" align="center" prop="materialName" width="150" />
          <el-table-column label="产品编码" align="center" prop="materialCode" width="150" />
          <el-table-column label="物料名称" align="center" prop="material2Name" width="150" />
          <el-table-column label="物料编码" align="center" prop="material2Code" width="150" />
          <el-table-column label="应发数量" align="center" prop="num" width="150" />
          <el-table-column label="单位" align="center" prop="unitName" width="150" />
          <el-table-column label="分子" align="center" prop="numerator" width="150" />
          <el-table-column label="分母" align="center" prop="denominator" width="150" />
          <el-table-column label="使用比例" align="center" prop="useRate" width="150" />
          <el-table-column label="生产订单内码" align="center" prop="erpMoId" width="150" />
          <el-table-column label="生产订单分录内码" align="center" prop="erpMoEntryId" width="150" />
          <el-table-column label="生产订单编号" align="center" prop="erpMoBillNo" width="150" />
          <el-table-column label="生产订单行号" align="center" prop="erpMoEntrySeq" width="150" />
          <el-table-column label="子项类型" align="center" key="type" prop="erpMaterialType" :formatter="formatType" width="150"/>

        </el-table>
      </div>
    </el-dialog>

  </div>
</template>

<style scoped>
</style>

<script setup>
import { ref, onMounted } from 'vue';

import {deleteUsingOrder, getPageUsingOrder, getUsingOrderDetail} from "@/api/process-order/using-order.js";
import modal from "@/plugins/modal.js";
import * as dic from "@/api/dic.js";
import _ from "lodash-es";
import {deleteDjProductionOrder} from "@/api/production-order/production-order.js";

// 查询参数
const usingOrderQueryForm = ref({
  code: undefined,
  pageNum: 1,
  pageSize: 10
});

const usingOrderQueryFormRef = ref(null);
// 列表总数
const usingOrderListTotal = ref(0);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleUsingOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetUsingOrderQueryForm }
];

// ----------------------------------------------------- 工序工单 -----------------------------------------------------
// 工序工单列表
const usingOrderList = ref([]);
// 加载
const loading = ref(true);

// 工单类型 1:绒经工单 2:织布工单 3:底径工单
const type = ['未知状态', '标准件', '返还件', '替代件']
const formatType = (row) => {
  return type[row.erpMaterialType] || '未知状态';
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
  // 分页获取用料清单
  handleGetPageUsingOrder();
});

// 分页获取用料清单
function handleGetPageUsingOrder() {
  getPageUsingOrder(usingOrderQueryForm.value).then(response => {
    usingOrderList.value = response.data.list;
    usingOrderListTotal.value = response.data.total;

    loading.value = false;
  }).catch(() => {
    loading.value = false;
  });
}

// 搜索
function handleUsingOrderQuery() {
  // 分页获取用料清单
  handleGetPageUsingOrder();
}

// 重置查询
function resetUsingOrderQueryForm() {
  usingOrderQueryFormRef.value?.resetFields();
  handleGetPageUsingOrder();
}

// 报工单查询
const usingOrderDetailDialogShow = ref(false);
const usingOrderDetailList = ref([]);
async function handleShowUsingOrderDetail(row) {
  getUsingOrderDetail({erpUsingOrderId: row.erpUsingOrderId}).then(response => {
    usingOrderDetailList.value = response.data
    usingOrderDetailDialogShow.value = true
  })
}

async function handleDeleteUsingOrder(row) {
  modal.confirm('编码：'+row.code+'，确认删除该用料清单？').then(() => {
    return deleteUsingOrder(row);
  }).then(() => {
    modal.msgSuccess("删除用料清单成功");
    handleGetPageUsingOrder();
  })
}

</script>




















