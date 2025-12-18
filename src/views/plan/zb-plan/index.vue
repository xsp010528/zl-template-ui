<template>
  <div class="app-container">
    <el-form :model="equipmentPlanQueryForm" ref="equipmentPlanQueryFormRef" :inline="true" key="1">
      <el-form-item label="订单编码" prop="saleOrderCode">
        <el-input
            v-model="equipmentPlanQueryForm.saleOrderCode"
            placeholder="请输入订单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleEquipmentPlanQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
            v-model="equipmentPlanQueryForm.customerName"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleEquipmentPlanQuery"
        />
      </el-form-item>
      <el-form-item label="物料编码" prop="materialCode">
        <el-input
            v-model="equipmentPlanQueryForm.materialCode"
            placeholder="请输入物料编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleEquipmentPlanQuery"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="equipmentPlanQueryForm.status"
            placeholder="请选择状态"
            clearable
            style="width: 190px"
        >
          <el-option
              v-for="(item, index) in status"
              :key="index"
              :label="item"
              :value="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备" prop="equipmentId">
        <el-select
            v-model="equipmentPlanQueryForm.equipmentId"
            filterable
            clearable
            placeholder="请选择设备">
          <el-option
              v-for="equipment in equipmentList"
              :key="equipment.id"
              :label="equipment.name"
              :value="equipment.id">
          </el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="计划时间">
        <el-date-picker
            v-model="dateRange"
            type="daterange"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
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
            :data="equipmentPlanList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @selectionChange="handleSelectionChange"
        >
          <el-table-column type="selection" width="55"></el-table-column>
          <el-table-column label="订单编码" align="center" key="saleOrderCode" prop="saleOrderCode" width="150"/>
          <el-table-column label="客户名称" align="center" key="customerName" prop="customerName" width="150"/>
<!--          <el-table-column label="客户编码" align="center" key="customerCode" prop="customerCode" width="150"/>-->
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="100"/>
          <el-table-column label="设备名称" align="center" key="equipmentName" prop="equipmentName" width="150"/>
          <el-table-column label="交期" align="center" key="deliveryTime" prop="deliveryTime" width="160"/>
          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>
<!--          <el-table-column label="设备编码" align="center" key="equipmentCode" prop="equipmentCode" width="150"/>-->
          <el-table-column label="状态" align="center" key="status" prop="status" :formatter="formatStatus" fixed="right" width="150">
            <template #default="scope">
              <el-tag class="ml-2" v-if="scope.row.status === 0">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="success" v-if="scope.row.status === 1">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="success" v-if="scope.row.status === 2">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="warning" v-if="scope.row.status === 3">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="info" v-if="scope.row.status === 4">{{formatStatus(scope.row)}}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="规格型号" align="center" key="materialSpecification" prop="materialSpecification" width="150"/>
          <el-table-column label="毛高" align="center" key="productionOrderPileHeight" prop="productionOrderPileHeight" width="150"/>
          <el-table-column label="克重" align="center" key="productionOrderGramWeight" prop="productionOrderGramWeight" width="150"/>
          <el-table-column label="幅宽" align="center" key="productionOrderBreadth" prop="productionOrderBreadth" width="150"/>
          <el-table-column label="条距" align="center" key="productionOrderBarSpacing" prop="productionOrderBarSpacing" width="150"/>
          <el-table-column label="彩条数" align="center" key="productionOrderColorBarNum" prop="productionOrderColorBarNum" width="150"/>
          <el-table-column label="坯布克重" align="center" key="productionOrderGreyWeight" prop="productionOrderGreyWeight" width="150"/>
          <el-table-column label="计划下机件数" align="center" key="planPcs" prop="planPcs" width="120"/>

<!--          <el-table-column label="类型" align="center" key="type" prop="type" :formatter="formatType" width="150"/>-->
<!--          <el-table-column label="工序名称" align="center" key="processName" prop="processName" width="150"/>-->
<!--          <el-table-column label="工序编码" align="center" key="processCode" prop="processCode" width="150"/>-->
<!--          <el-table-column label="下道工序名称" align="center" key="nextProcessName" prop="nextProcessName" width="150"/>-->
<!--          <el-table-column label="下道工序编码" align="center" key="nextProcessCode" prop="nextProcessCode" width="150"/>-->
          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
          <el-table-column label="实际完成件数" align="center" key="actualPcs" prop="actualPcs" width="150"/>
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>
          <el-table-column label="机台计划编码" align="center" key="code" prop="code" width="160"/>
          <el-table-column label="工单编码" align="center" key="productionOrderCode" prop="productionOrderCode" width="160"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="120" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="150">
            <template #default="scope">
              <el-button
                  :disabled="scope.row.type === 1"
                  link
                  type="primary"
                  @click="handleUpdateEquipment(scope.row)"
              >
                设备变更
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <pagination
            :total="equipmentPlanListTotal"
            v-model:page="equipmentPlanQueryForm.pageNum"
            v-model:limit="equipmentPlanQueryForm.pageSize"
            @pagination="useGetEquipmentPlanList"
        />
      </el-col>
    </el-row>


    <el-dialog :title="updateEquDialogTitle" v-model="updateEquDialogShow" width="500px" append-to-body draggable>
      <el-form ref="updateEquDialogFormRef" :model="updateEquDialogForm" :rules="updateEquDialogRules" label-width="120px">

        <el-row>
          <el-col :span="24">
            <el-form-item label="当前设备" prop="curEquipmentName">
              <el-input
                  v-model="updateEquDialogForm.curEquipmentName"
                  placeholder=""
                  clearable
                  :disabled="true"
                  style="width: 90%"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="更新设备" prop="newEquipmentId">
              <el-select
                  v-model="updateEquDialogForm.newEquipmentId"
                  placeholder="请选择新设备"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in equipmentList"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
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
  </div>
</template>

<style scoped>
</style>

<script setup>
import { ref, onMounted } from 'vue';
import {
  equipmentPlanCancelProduction,
  equipmentPlanChangeEquipment,
  equipmentPlanProduction,
  getZbEquipmentPlanList
} from "@/api/plan/plan.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import modal from "@/plugins/modal.js";
import {mtsAddProductionOrder, mtsUpdateProductionOrder} from "@/api/production-order/production-order.js";
import * as commonPlan from "@/api/plan/common.js";

// 查询参数
const equipmentPlanQueryForm = ref({
  type: 2,
  equipmentId: undefined,
  customerName: undefined,
  materialCode: undefined,
  saleOrderCode: undefined,
  status: undefined,
  planStartTime: undefined,
  planEndTime: undefined,
  pageNum: 1,
  pageSize: 10
});

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  equipmentPlanQueryForm.value.planStartTime = value ? value[0] : undefined;
  equipmentPlanQueryForm.value.planEndTime = value ? value[1] : undefined;

  console.log(equipmentPlanQueryForm.value)
}

const equipmentPlanQueryFormRef = ref(null);
// 列表总数
const equipmentPlanListTotal = ref(0);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleEquipmentPlanQuery },
  { label: '重置', icon: 'Refresh', handler: resetEquipmentPlanQueryForm },
  { label: '排产', icon: '', handler: handleProduction },
  { label: '撤销排产', icon: '', handler: handleDeleteProduction },
  // { label: '导出', icon: '', handler: handleExport }
];

// ----------------------------------------------------- 织布机台计划 -----------------------------------------------------
// 织布机台计划列表
const equipmentPlanList = ref([]);
// 加载
const loading = ref(true);

// 计划类型：0:底径 1:绒经 2:织布
const type = ['底径', '绒经', '织布']
const formatType = (row) => {
  return type[row.type] || '未知状态';
}

// 机台计划状态 0:未排产 1:已排产 2:产前准备 3:生产中 4:已完成
const status = ['未排产', '已排产', '产前准备', '生产中', '已完成'];
const formatStatus = (row) => {
  return status[row.status] || '未知状态';
}


// 初始调用
onMounted(() => {
  // 获取织布机台计划列表
  useGetEquipmentPlanList();
  // 设备list
  useGetEquipmentList();
});

// 获取设备
const equipmentList = ref([]);
function useGetEquipmentList() {
  getEquipmentSelect().then(response => {
    equipmentList.value = response.data;
  })
}

// 获取织布机台计划列表
function useGetEquipmentPlanList() {
  getZbEquipmentPlanList(equipmentPlanQueryForm.value).then(response => {
    equipmentPlanList.value = response.data.list;
    equipmentPlanListTotal.value = response.data.total;
    loading.value = false;
  });
}

// 搜索
function handleEquipmentPlanQuery() {
  // 获取织布机台计划数据
  useGetEquipmentPlanList();
}

// 重置查询
function resetEquipmentPlanQueryForm() {
  equipmentPlanQueryFormRef.value?.resetFields();
  dateRange.value = []
  equipmentPlanQueryForm.value.planStartTime = undefined
  equipmentPlanQueryForm.value.planEndTime = undefined
  useGetEquipmentPlanList();
}

const selectEquipmentPlanList = ref([]);
function handleSelectionChange(val) {
  selectEquipmentPlanList.value = val;
}

// 排产
async function handleProduction() {
  await commonPlan.handleProduction(selectEquipmentPlanList.value);
  // 获取织布机台计划列表
  useGetEquipmentPlanList();
}

// 撤销排产
async function handleDeleteProduction() {
  await commonPlan.handleDeleteProduction(selectEquipmentPlanList.value);
  // 获取织布机台计划列表
  useGetEquipmentPlanList();
}

// 导出操作
function handleExport() {
  // proxy.download('unitManagement/unitInformation/export', {
  //   ...queryParams.value
  // }, `unitInformation_${new Date().getTime()}.xlsx`)
}

const currentEquipmentPlan = ref(undefined);
// 选中一条机台计划
function handleEquipmentPlanRowClick(row) {
  currentEquipmentPlan.value = row;
}


// ----------------------------------------------------- 新增修改弹窗显示 -----------------------------------------------------
const updateEquDialogShow = ref(false);
// 新增修改弹窗标题文本
const updateEquDialogTitle = ref('');

// 新增修改弹窗参数
const updateEquDialogForm = ref({
  id: undefined,
  curEquipmentName: undefined,
  newEquipmentId: undefined
});
const updateEquDialogFormRef = ref(null);

// 新增修改弹窗规则定义
const updateEquDialogRules = {
  newEquipmentId: [
    { required: true, message: '请选择新设备', trigger: 'change' }
  ]
};

// 设备变更
async function handleUpdateEquipment(row) {
  try{
    resetAddEditDialogForm();
    updateEquDialogTitle.value="设备变更"
    updateEquDialogShow.value = true;
    updateEquDialogForm.value = {
      id: row.id,
      curEquipmentName: row.equipmentName
    }
  } catch (e) {
    console.log(e)
  }
}

// 重置弹窗表单数据
function resetAddEditDialogForm() {
  updateEquDialogForm.value = {
    id: undefined,
    curEquipmentName: undefined,
    newEquipmentId: undefined
  };
  updateEquDialogFormRef.value?.resetFields();
}

// 保存设备变更
function submitDialog() {
  updateEquDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (updateEquDialogForm.value.id) {
        // 设备变更
        console.log(updateEquDialogForm.value);

        equipmentPlanChangeEquipment(updateEquDialogForm.value).then(response => {
          modal.msgSuccess("设备变更成功");
          updateEquDialogShow.value = false;
          useGetEquipmentPlanList();
        })
      }
    }
  });
}

// 织布机台计划新增修改取消
function cancelDialog() {
  resetAddEditDialogForm();
  updateEquDialogShow.value = false;
};

</script>
