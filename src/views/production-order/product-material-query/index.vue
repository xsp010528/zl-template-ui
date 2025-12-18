<template>
  <div class="app-container">
    <el-form :model="queryForm" ref="queryFormRef" :inline="true" key="1">
      <el-form-item label="设备类别" prop="equipmentCategoryCode">
        <el-select
            v-model="queryForm.equipmentCategoryCode"
            placeholder="请输入设备类别名称"
            clearable
            filterable
            style="width: 90%"
        >
          <el-option
              v-for="item in equipmentCategorySelect"
              :key="item.code"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.code"
          />
        </el-select>

      </el-form-item>
      <el-form-item label="完工时间">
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
<!--      <el-form-item prop="unfinishedInStock">-->
<!--        <el-checkbox v-model="queryForm.unfinishedInStock">未完全入库</el-checkbox>-->
<!--      </el-form-item>-->
<!--      <el-form-item prop="unfinishedReceiving">-->
<!--        <el-checkbox v-model="queryForm.unfinishedReceiving">未完全领料</el-checkbox>-->
<!--      </el-form-item>-->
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
            :data="productionOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName" />
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode" />
          <el-table-column label="规格型号" align="center" key="specification" prop="specification" />
          <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
          <el-table-column label="报工数量" align="center" key="reportQuantity" prop="reportQuantity" />
<!--          <el-table-column label="入库数量" align="center" key="inStockQuantity" prop="inStockQuantity" />-->
<!--          <el-table-column label="应领数量" align="center" key="pickQuantity" prop="pickQuantity" />-->
<!--          <el-table-column label="实际领料数量" align="center" key="pickActualQuantity" prop="pickActualQuantity"/>-->

        </el-table>
      </el-col>
    </el-row>

<!--    <el-row>-->
<!--      <el-col :span="24">-->
<!--        <pagination-->
<!--            :total="productionOrderListTotal"-->
<!--            v-model:page="queryForm.pageNum"-->
<!--            v-model:limit="queryForm.pageSize"-->
<!--            @pagination="useGetMaterialOrderList"-->
<!--        />-->
<!--      </el-col>-->
<!--    </el-row>-->

  </div>
</template>

<style scoped>
</style>

<script setup>
import { ref, onMounted, watch } from 'vue';
import _ from "lodash-es";
import {
  productionMaterialCountList
} from "@/api/production-order/production-order.js"
import { getEquipmentCategorySelect } from "@/api/factory/equipment-management/equipmentCategory.js";

import modal from "@/plugins/modal.js";

// 查询参数
const queryForm = ref({
  equipmentCategoryCode: undefined,
  startTime: undefined,
  endTime: undefined,
  unfinishedInStock: false,
  unfinishedReceiving: false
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
];

// ----------------------------------------------------- 生产 -----------------------------------------------------
// 列表
const productionOrderList = ref([]);
// 加载
const loading = ref(true);


// 初始调用
onMounted(() => {
  // list
  useGetMaterialOrderList();
  // 设备类别list
  useGetEquipmentCategorySelect();
});

// 设备类别下拉
const equipmentCategorySelect = ref([]);
function useGetEquipmentCategorySelect() {
  getEquipmentCategorySelect().then(response => {
    equipmentCategorySelect.value = response.data;
  });
}

// 搜索
function handleProductionOrderQuery() {
  // 获取数据
  useGetMaterialOrderList();
}

// 重置查询
function resetProductionOrderQueryForm() {
  queryFormRef.value?.resetFields();
  dateRange.value = []
  queryForm.value.startTime = undefined
  queryForm.value.endTime = undefined
  useGetMaterialOrderList();
}

// // 分页获取列表
// async function useGetMaterialOrderList() {
//   const result = await getProductionOrderList(queryForm.value);
//   productionOrderList.value = result.data.list;
//   productionOrderListTotal.value = result.data.total;
//   loading.value = false;
// }
// 获取列表
async function useGetMaterialOrderList() {
  const result = await productionMaterialCountList(queryForm.value);
  productionOrderList.value = result.data;
  loading.value = false;
}

</script>








