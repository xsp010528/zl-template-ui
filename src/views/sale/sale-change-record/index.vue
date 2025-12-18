<template>
  <div class="app-container">
    <el-form :model="queryForm" ref="queryFormRef" :inline="true" key="1">
      <el-form-item label="订单编码" prop="saleOrderCode">
        <el-input
            v-model="queryForm.saleOrderCode"
            placeholder="请输入订单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearchQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
            v-model="queryForm.customerName"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearchQuery"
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
            :data="saleChangeRecordOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="订单编码" align="center" key="saleOrderCode" prop="saleOrderCode" width="150"/>
          <el-table-column label="客户编码" align="center" key="customerCode" prop="customerCode" width="150"/>
          <el-table-column label="客户名称" align="center" key="customerName" prop="customerName" width="150"/>
          <el-table-column label="变更类型 " align="center" key="changeType" prop="changeType" :formatter="formatChangeType" width="150">
            <template #default="scope">
              <el-tag class="ml-2" type="warning">{{formatChangeType(scope.row)}}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="变更内容" align="center" key="changeContent" prop="changeContent" width="550"/>

          <el-table-column label="状态" align="center" key="status" prop="status" :formatter="formatStatus" width="150">
            <template #default="scope">
              <el-tag class="ml-2" v-if="scope.row.status === 0">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="success" v-if="scope.row.status === 1">{{formatStatus(scope.row)}}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="120" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="处理" align="center" fixed="right" width="150">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  :disabled="scope.row.status === 1"
                  @click="handleChangeRecordOrder(scope.row)"
              >
                处理
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <pagination
            :total="saleChangeRecordOrderListTotal"
            v-model:page="queryForm.pageNum"
            v-model:limit="queryForm.pageSize"
            @pagination="useGetSaleChangeRecordList"
        />
      </el-col>
    </el-row>

  </div>
</template>

<style scoped>
</style>

<script setup>
import {onMounted, ref} from 'vue';
import _ from "lodash-es";
import {getSaleChangeRecordList, handleChangeRecord} from "@/api/sale/saleChangeRecordOrder.js";
import modal from "@/plugins/modal.js";

// 查询参数
const queryForm = ref({
  saleOrderCode: undefined,
  customerName: undefined,
  pageNum: 1,
  pageSize: 10
});
const queryFormRef = ref(null);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleSearchQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm }
];

// 订单变更记录
const saleChangeRecordOrderList = ref([]);
// 列表总数
const saleChangeRecordOrderListTotal = ref(0);

// 加载
const loading = ref(true);

// 变更类型 0:其他 1:新增明细 2:移除明细 3:变更数量 4:变更交期
const changeType = ['其他', '新增明细', '移除明细', '变更数量', '变更交期']
function formatChangeType(row) {
  return changeType[row.changeType] || '未知状态';
}

// 处理状态 0:未处理 1:已处理
const status = ['未处理', '已处理']
function formatStatus(row) {
  return status[row.status] || '未知状态';
}


// 初始调用
onMounted(() => {
  // 订单变更记录list
  useGetSaleChangeRecordList();

});

// 搜索
function handleSearchQuery() {
  // 获取订单变更记录数据
  useGetSaleChangeRecordList();
}

// 重置查询
function resetProductionOrderQueryForm() {
  queryFormRef.value?.resetFields();
  useGetSaleChangeRecordList();
}

// 获取列表
function useGetSaleChangeRecordList() {
  getSaleChangeRecordList(queryForm.value).then(response => {
    saleChangeRecordOrderList.value = response.data.list;
    saleChangeRecordOrderListTotal.value = response.data.total;
    loading.value = false;
  })
}

// 处理
function handleChangeRecordOrder(row) {
  handleChangeRecord({id: row.id}).then(reponse => {
    useGetSaleChangeRecordList()
    modal.msgSuccess(row.saleOrderCode + '订单已处理')
  })
}

</script>








