<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" key="1" label-width="100px">
      <el-form-item label="销售订单编码" prop="saleOrderCode">
        <el-input
            v-model="queryParams.saleOrderCode"
            placeholder="请输入销售订单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearchQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
            v-model="queryParams.customerName"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearchQuery"
        />
      </el-form-item>

      <el-form-item label="产品编码" prop="materialCode">
        <el-input
            v-model="queryParams.materialCode"
            placeholder="请输入产品编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearchQuery"
        />
      </el-form-item>
      <el-form-item label="产品名称" prop="materialName">
        <el-input
            v-model="queryParams.materialName"
            placeholder="请输入产品名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearchQuery"
        />
      </el-form-item>
      <el-form-item label="交货日期">
        <el-date-picker
            v-model="dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            @change="handleDateRangeChange">
        </el-date-picker>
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
            :data="saleOrderDetailList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="订单编码" align="center" prop="saleOrderCode"/>
          <el-table-column label="客户" align="center" prop="customerName" width="180"/>
          <el-table-column label="产品编码" align="center" prop="materialCode"/>
          <el-table-column label="产品名称" align="center" prop="materialName"/>
          <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
          <el-table-column label="单位" align="center" prop="unitName"/>
          <el-table-column label="交货日期" align="center" prop="deliveryTime" width="180"/>
          <el-table-column label="已编制数量" align="center" key="handleQuantity" prop="handleQuantity" width="110"/>
          <el-table-column label="下机米数" align="center" key="cutLength" prop="cutLength"/>
          <el-table-column label="包装米数" align="center" key="packageLength" prop="packageLength"/>
          <el-table-column label="下机件数" align="center" key="cutPcs" prop="cutPcs"/>
          <el-table-column label="计划完成时间" align="center" prop="deliveryTime" width="180"/>
          <el-table-column label="工艺名称" align="center" prop="routeName"/>
          <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
          <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
          <el-table-column label="毛高mm" align="center" key="pileHeight" prop="pileHeight"/>
          <el-table-column label="克重g" align="center" key="gramWeight" prop="gramWeight"/>
          <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
          <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>
          <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
          <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
          <el-table-column label="刷毛" align="center" key="brushing" prop="brushing"/>
          <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp"/>
          <el-table-column label="烫光" align="center" key="lustring" prop="lustring"/>
          <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth"/>
          <el-table-column label="材质" align="center" key="fabricName" prop="fabricName"/>
          <el-table-column label="包装BOM" align="center" prop="packageBomCode" width="110"/>

          <el-table-column label="状态" align="center" key="status" prop="status" fixed="right" width="150">
            <template #default="scope">
              <el-tag class="ml-2" :type="getStatusType(scope.row.status)">{{ formatStatus(scope.row.status) }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column label="备注" align="center" prop="remark"/>
          <el-table-column label="查看" align="center" fixed="right" width="150">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleProductInfo(scope.row)"
              >
                查看
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <pagination
            :total="saleOrderDetailListTotal"
            v-model:page="queryParams.pageNum"
            v-model:limit="queryParams.pageSize"
            @pagination="useGetSaleOrderDetailList"
        />
      </el-col>
    </el-row>

    <el-dialog title="生产详情" v-model="dialogShow" width="1650px" append-to-body draggable>
      <el-tabs
          v-model="activeTab"
          type="card"
          @tab-click="handleTabClick">
        <el-tab-pane label="绒经" name="rj"></el-tab-pane>
        <el-tab-pane label="织布" name="zb"></el-tab-pane>
      </el-tabs>

      <div>
        <h4>生产计划</h4>
        <el-table
            :data="equipmentPlanList"
            border
            stripe
            style="margin-bottom: 20px;"
            @rowClick="handleEquipmentPlanClick"
        >
          <el-table-column label="计划编码" align="center" key="code" prop="code" width="150"/>
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="计划下机件数" align="center" key="planPcs" prop="planPcs" width="120"/>
          <el-table-column label="入库数量" align="center" key="inStockQuantity" prop="inStockQuantity" width="120"/>
          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
          <el-table-column label="实际完成件数" align="center" key="actualPcs" prop="actualPcs" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="100"/>
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>
          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>

          <el-table-column label="状态" align="center" key="status" prop="status" fixed="right" width="150">
            <template #default="scope">
              <el-tag class="ml-2" :type="getEquipmentPlanStatusType(scope.row.status)">{{ formatEquipmentPlanStatus(scope.row.status) }}</el-tag>
            </template>
          </el-table-column>
        </el-table>

        <h4>领料信息</h4>
        <el-table :data="mergePickMaterialList" border stripe>
          <el-table-column label="物料编码" align="center" prop="materialCode" />
          <el-table-column label="物料名称" align="center" prop="materialName" />
          <el-table-column label="应领数量" align="center" prop="quantity" />
          <el-table-column label="已领数量 " align="center" prop="actualQuantity" />
          <el-table-column label="未领数量 " align="center" prop="unPickedQuantity">
            <template #default="scope">
              {{ scope.row.quantity - scope.row.actualQuantity }}
            </template>
          </el-table-column>
          <el-table-column label="单位" align="center" prop="unitName" />
        </el-table>
      </div>
    </el-dialog>

  </div>

</template>

<style scoped>
</style>

<script setup>
import {onMounted, ref} from 'vue';
import {
  getEquipmentPlanList,
  getInStockMaterialList,
  getOrderDetailList,
  getPickMaterialList
} from "@/api/sale/saleOrderQuery.js";
import * as dic from '@/api/dic.js';
import _ from 'lodash-es';
// 查询参数
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  saleOrderCode: undefined,
  customerName: undefined,
  materialCode: undefined,
  materialName: undefined,
  status: undefined,
  startTime: undefined,
  endTime: undefined,
  deliveryTime: []
});
const queryParamsRef = ref(null);

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  queryParams.value.startTime = value ? value[0] : undefined;
  queryParams.value.endTime = value ? value[1] : undefined;

  console.log(queryParams.value)
}

// 销售订单明细状态 0:未审核 1:已审核 2:编制工单 3:已排程 4:已排产 5:生产中 6:已完成 7:强制结束
const statusMap = [
  { label: '未审核', type: 'info' },
  { label: '已审核', type: '' },
  { label: '编制工单', type: 'warning' },
  { label: '已排程', type: 'warning' },
  { label: '已排产', type: 'warning' },
  { label: '生产中', type: 'success' },
  { label: '已完成', type: 'success' },
  { label: '强制结束', type: 'danger' }
];
const formatStatus = (status) => {
  return statusMap[status]?.label || '未知状态';
};
const getStatusType = (status) => {
  return statusMap[status]?.type;
};

// 机台计划状态 0:未排产 1:已排产 2:产前准备 3:生产中 4:已完成
const equipmentPlanStatusMap = [
  { label: '未排产', type: 'info' },
  { label: '已排产', type: '' },
  { label: '产前准备', type: 'warning' },
  { label: '生产中', type: 'warning' },
  { label: '已完成', type: 'success' }
];
const formatEquipmentPlanStatus = (status) => {
  return equipmentPlanStatusMap[status]?.label || '未知状态';
};
const getEquipmentPlanStatusType = (status) => {
  return equipmentPlanStatusMap[status]?.type;
};


const actions = [
  { label: '搜索', icon: 'Search', handler: handleSearchQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm }
];

// 订单变更记录
const saleOrderDetailList = ref([]);
// 列表总数
const saleOrderDetailListTotal = ref(0);

// 加载
const loading = ref(true);


// 初始调用
onMounted(() => {
  // 订单变更记录list
  useGetSaleOrderDetailList();

});

// 搜索
function handleSearchQuery() {
  // 获取订单变更记录数据
  useGetSaleOrderDetailList();
}

// 重置查询
function resetProductionOrderQueryForm() {
  queryParamsRef.value?.resetFields();
  useGetSaleOrderDetailList();
}

// 获取列表
function useGetSaleOrderDetailList() {
  getOrderDetailList(queryParams.value).then(response => {
    if(response.data.list == null){
      saleOrderDetailList.value = [];
    }else{
      saleOrderDetailList.value = response.data.list;
    }
    saleOrderDetailListTotal.value = response.data.total;
    loading.value = false;
  })
}

const currentSaleOrderDetail = ref(undefined);
// 查看
function handleProductInfo(row) {
  dialogShow.value = true
  currentSaleOrderDetail.value = row
  handleTabClick('rj')
}

// ------------------------------------------------ dialog ------------------------------------------------

const dialogShow = ref(false)

const activeTab = ref("rj");

// 机台计划
const equipmentPlanList = ref([]);
// 领料信息(相同物料，合并数量)
const mergePickMaterialList = ref([]);

async function handleTabClick(tab) {
  console.log("切换到标签页：", tab?.props?.name);
  console.log("订单明细：", currentSaleOrderDetail.value);

  if (tab?.props?.name === "rj" || tab?.props?.name === undefined) {
    console.log('绒经标签页数据');
    activeTab.value = 'rj'
    await fetchAndProcessEquipmentPlanList(dic.ProcessCode["绒经整经"]);
  }

  if (tab?.props?.name === "zb") {
    console.log('织布标签页数据');
    activeTab.value = 'zb'
    await fetchAndProcessEquipmentPlanList(dic.ProcessCode["织布"]);
  }
}

async function fetchAndProcessEquipmentPlanList(processCode) {
  equipmentPlanList.value = [];
  mergePickMaterialList.value = [];
  const params = {
    saleOrderDetailId: currentSaleOrderDetail.value.id,
    processCode: processCode
  };
  equipmentPlanList.value = (await getEquipmentPlanList(params))?.data;
  for (const item of equipmentPlanList.value) {
    const result = (await getInStockMaterialList({ equipmentPlanId: item.id }))?.data;
    item.inStockQuantity = result?.quantity || 0;
  }
}


// 点击机台计划数据
async function handleEquipmentPlanClick(row) {
  console.log("机台计划数据", row)
  mergePickMaterialList.value = (await getPickMaterialList({
    equipmentPlanId: row.id
  }))?.data;
}


</script>


















