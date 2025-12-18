<template>
  <div class="app-container">
    <el-form :model="queryForm" ref="queryFormRef" :inline="true" key="1">

      <el-form-item label="账期时间">
        <el-date-picker
            v-model="queryForm.accountTime"
            type="month"
            format="YYYY-MM"
            value-format="YYYYMM"
            placeholder="请选择账期"
            clearable
            style="width: 200px"
        />
      </el-form-item>

      <el-form-item label="创建时间">
        <el-date-picker
            v-model="dateRange"
            type="daterange"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            start-placeholder="最早时间"
            end-placeholder="最晚时间"
            clearable
            style="width: 300px"
            @change="handleDateRangeChange"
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
            :data="materialList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="入库产品名称" align="center" key="inStockMaterialName" prop="inStockMaterialName" />
          <el-table-column label="入库产品编码" align="center" key="inStockMaterialCode" prop="inStockMaterialCode" />

          <el-table-column label="领料名称" align="center" key="pickMaterialName" prop="pickMaterialName" />
          <el-table-column label="领料编码" align="center" key="pickMaterialCode" prop="pickMaterialCode" />
          <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName" />
          <el-table-column label="仓库编码" align="center" key="stockCode" prop="stockCode" />
          <el-table-column label="应领数量" align="center" key="quantity" prop="quantity" />
          <el-table-column label="实际领料数量" align="center" key="actualQuantity" prop="actualQuantity" />
          <el-table-column label="未领数量" align="center" key="unPickQuantity" prop="unPickQuantity" />

        </el-table>
      </el-col>
    </el-row>

    <!--    <el-row>-->
    <!--      <el-col :span="24">-->
    <!--        <pagination-->
    <!--            :total="materialListTotal"-->
    <!--            v-model:page="queryForm.pageNum"-->
    <!--            v-model:limit="queryForm.pageSize"-->
    <!--            @pagination="useGetProductionOrderList"-->
    <!--        />-->
    <!--      </el-col>-->
    <!--    </el-row>-->

  </div>

  <el-dialog :title="accountPeriodMaterialDialogTitle" v-model="accountPeriodMaterialDialogShow" width="500px" append-to-body draggable>
    <el-form ref="accountPeriodMaterialDialogFormRef" :model="accountPeriodMaterialDialogForm" :rules="accountPeriodMaterialDialogRules" label-width="120px">

      <el-row>
        <el-col :span="24">
          <el-form-item label="账期选择" prop="newEquipmentId">
            <el-date-picker
                v-model="accountPeriodMaterialDialogForm.accountTime"
                type="month"
                format="YYYY-MM"
                value-format="YYYYMM"
                placeholder="请选择账期"
                clearable
                style="width: 200px"
            />
          </el-form-item>
        </el-col>
      </el-row>

    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="cancelDialog">取 消</el-button>
        <el-button type="primary" @click="submitDialog">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style scoped>
</style>

<script setup>
import { ref, onMounted, watch } from 'vue';
import _ from "lodash-es";
import {
  unfinishedReceiveMaterialList
} from "@/api/production-order/production-order.js"

import modal from "@/plugins/modal.js";
import {supplementUnclaimedPickedOrder} from "@/api/process-order/process-order.js";


// 查询参数
const queryForm = ref({
  accountTime: undefined,
  startTime: undefined,
  endTime: undefined
  // pageNum: 1,
  // pageSize: 10
});
const queryFormRef = ref(null);

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  queryForm.value.startTime = value ? value[0] : undefined;
  queryForm.value.endTime = value ? value[1] : undefined;

  console.log(queryForm.value)
}

const actions = [
  { label: '搜索', icon: 'Search', handler: handleProductionOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm },
  { label: '账期补领', icon: '', handler: handleAccountPeriodMaterial },
];

// ----------------------------------------------------- 数据列表 -----------------------------------------------------
// 列表
const materialList = ref([]);
// 加载
const loading = ref(true);


// 初始调用
onMounted(() => {
  // list
  useGetMaterialList();
});

// 搜索
function handleProductionOrderQuery() {
  // 获取数据
  useGetMaterialList();
}

// 重置查询
function resetProductionOrderQueryForm() {
  queryFormRef.value?.resetFields();
  queryForm.value.accountTime = undefined
  dateRange.value = []
  queryForm.value.startTime = undefined
  queryForm.value.endTime = undefined
  useGetMaterialList();
}

// 获取列表
async function useGetMaterialList() {
  const result = await unfinishedReceiveMaterialList(queryForm.value);
  materialList.value = result.data;
  loading.value = false;
}

const accountPeriodMaterialDialogShow = ref(false);
// 新增弹窗标题文本
const accountPeriodMaterialDialogTitle = ref('');

// 新增修改弹窗参数
const accountPeriodMaterialDialogForm = ref({
  accountTime: undefined,
  type: undefined
});
const accountPeriodMaterialDialogFormRef = ref(null);

// 新增修改弹窗规则定义
const accountPeriodMaterialDialogRules = {
  accountTime: [
    { required: true, message: '请选择账期', trigger: 'change' }
  ]
};

// 重置弹窗表单数据
function resetAccountPeriodMaterialDialogForm() {
  accountPeriodMaterialDialogForm.value = {
    accountTime: undefined,
    type: undefined
  };
  accountPeriodMaterialDialogFormRef.value?.resetFields();
}


function handleAccountPeriodMaterial(){
  resetAccountPeriodMaterialDialogForm();
  accountPeriodMaterialDialogTitle.value = "账期补领";
  accountPeriodMaterialDialogShow.value = true;
  accountPeriodMaterialDialogForm.value = {
    accountTime: undefined,
    type: 1
  };
}

// 账期补领
function submitDialog() {
  accountPeriodMaterialDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (accountPeriodMaterialDialogForm.value.accountTime && accountPeriodMaterialDialogForm.value.type) {
        supplementUnclaimedPickedOrder(accountPeriodMaterialDialogForm.value).then(response => {
          modal.msgSuccess("账期补领成功");
          accountPeriodMaterialDialogShow.value = false;
          useGetMaterialList();
        })
      }
    }
  });
}

// 账期补领取消
function cancelDialog() {
  resetAccountPeriodMaterialDialogForm();
  accountPeriodMaterialDialogShow.value = false;
}


</script>








