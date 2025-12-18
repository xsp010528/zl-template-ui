<template>
  <div class="app-container">
    <el-form :model="processOrderQueryForm" ref="processOrderQueryFormRef" :inline="true" key="1">
<!--      <el-form-item label="工单编码" prop="productionOrderCode">-->
<!--        <el-input-->
<!--            v-model="processOrderQueryForm.productionOrderCode"-->
<!--            placeholder="请输入工单编码"-->
<!--            clearable-->
<!--            style="width: 190px"-->
<!--            @keyup.enter="handleProcessOrderQuery"-->
<!--        />-->
<!--      </el-form-item>-->

      <el-form-item label="erp单据编号" prop="erpOrderCode">
        <el-input
            v-model="processOrderQueryForm.erpOrderCode"
            placeholder="请输入erp单据编号"
            clearable
            style="width: 190px"
            @keyup.enter="handleProcessOrderQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
            v-model="processOrderQueryForm.customerName"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleProcessOrderQuery"
        />
      </el-form-item>
      <el-form-item label="国外客户名称" prop="foreignCustomerName">
        <el-input
            v-model="processOrderQueryForm.foreignCustomerName"
            placeholder="请输入国外客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleProcessOrderQuery"
        />
      </el-form-item>
      <el-form-item label="物料编码" prop="materialCode">
        <el-input
            v-model="processOrderQueryForm.materialCode"
            placeholder="请输入物料编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProcessOrderQuery"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="processOrderQueryForm.status"
            placeholder="请选择状态"
            clearable
            style="width: 190px"
        >
          <el-option
              v-for="(item, index) in statusMap"
              :key="index"
              :label="item.label"
              :value="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备" prop="equipmentId">
        <el-select
            v-model="processOrderQueryForm.equipmentId"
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

      <el-form-item label="入库状态" prop="inStockOrderStatus">
        <el-select
            v-model="processOrderQueryForm.inStockOrderStatus"
            filterable
            clearable
            placeholder="请选择入库状态">
          <el-option
              v-for="status in inStockOrderStatusMap"
              :key="status.label"
              :label="status.name"
              :value="status.label">
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="领料状态" prop="pickOrderStatus">
        <el-select
            v-model="processOrderQueryForm.pickOrderStatus"
            filterable
            clearable
            placeholder="请选择领料状态">
          <el-option
              v-for="status in pickOrderStatusMap"
              :key="status.label"
              :label="status.name"
              :value="status.label">
          </el-option>
        </el-select>
      </el-form-item>

      <el-form-item prop="scheduleEquipment">
        <el-checkbox v-model="processOrderQueryForm.scheduleEquipment">已排设备</el-checkbox>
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
            :data="processOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @selectionChange="handleSelectionChange"
        >
          <el-table-column type="selection" width="55"></el-table-column>
          <el-table-column label="erp单据编号" align="center" key="erpBillNo" prop="erpBillNo" width="160"/>

          <!--          <el-table-column label="订单编码" align="center" key="saleOrderCode" prop="saleOrderCode" width="150"/>-->
          <el-table-column label="客户名称" align="center" key="customerName" prop="customerName" width="150"/>
<!--          <el-table-column label="客户编码" align="center" key="customerCode" prop="customerCode" width="150"/>-->
          <el-table-column label="国外客户名称" align="center" key="foreignCustomerName" prop="foreignCustomerName" width="150"/>
<!--          <el-table-column label="国外客户编码" align="center" key="foreignCustomerCode" prop="foreignCustomerCode" width="150"/>-->

          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="规格型号" align="center" key="materialSpecification" prop="materialSpecification" width="150"/>
<!--          <el-table-column label="根数" align="center" key="materialYarnNum" prop="materialYarnNum" width="100"/>-->
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="100"/>
          <el-table-column label="设备名称" align="center" key="equipmentName" prop="equipmentName" width="150"/>
          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>
<!--          <el-table-column label="设备编码" align="center" key="equipmentCode" prop="equipmentCode" width="150"/>-->

          <el-table-column label="生产状态" align="center" key="status" prop="status" fixed="right" width="150">
            <template #default="scope">
              <el-tag class="ml-2" :type="getStatusType(scope.row.status)">{{ formatStatus(scope.row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="入库状态" align="center" key="inStockOrderStatus" prop="inStockOrderStatus" fixed="right" width="150">
            <template #default="scope">
              {{ getInStockStatus(scope.row.inStockOrderStatus) }}
            </template>
          </el-table-column>
          <el-table-column label="领料状态" align="center" key="pickOrderStatus" prop="pickOrderStatus" fixed="right" width="150">
            <template #default="scope">
              {{ getPickStatus(scope.row.pickOrderStatus) }}
            </template>
          </el-table-column>

<!--          <el-table-column label="类型" align="center" key="type" prop="type" :formatter="formatType" width="150"/>-->
<!--          <el-table-column label="工序名称" align="center" key="processName" prop="processName" width="150"/>-->
<!--          <el-table-column label="工序编码" align="center" key="processCode" prop="processCode" width="150"/>-->
<!--          <el-table-column label="下道工序名称" align="center" key="nextProcessName" prop="nextProcessName" width="150"/>-->
<!--          <el-table-column label="下道工序编码" align="center" key="nextProcessCode" prop="nextProcessCode" width="150"/>-->

          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
<!--          <el-table-column label="实际完成件数" align="center" key="actualPcs" prop="actualPcs" width="150"/>-->
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>

<!--          <el-table-column label="erp行号" align="center" key="erpTreeEntityFseq" prop="erpTreeEntityFseq" width="160"/>-->
          <el-table-column label="源单类型" align="center" key="erpSrcBillType" prop="erpSrcBillType" width="160"/>
          <el-table-column label="源单编号" align="center" key="erpSrcBillNo" prop="erpSrcBillNo" width="160"/>
<!--          <el-table-column label="源单分录行号" align="center" key="erpSrcBillEntrySeq" prop="erpSrcBillEntrySeq" width="160"/>-->
          <el-table-column label="设备" align="center" key="erpFPhkdScsb" prop="erpFPhkdScsb" width="160"/>
          <el-table-column label="工单编码" align="center" key="code" prop="code" width="180"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="180" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="180">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleShowReportOrder(scope.row)"
              >
                报工单
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleShowPickOrder(scope.row)"
              >
                领料单
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleShowInStockOrder(scope.row)"
              >
                入库单
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleAccountPeriodMaterial(scope.row)"
              >
                工单补领
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleUpdateRemark(scope.row)"
              >
                修改备注
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleUpdateEquipment(scope.row)"
              >
                设备变更
              </el-button>
              <el-button
                  :disabled="scope.row.status === 3 || scope.row.status === 4"
                  link
                  type="primary"
                  @click="handleForcedEnd(scope.row)"
              >
                强制结束
              </el-button>
              <el-button
                  link
                  type="danger"
                  @click="handleDelete(scope.row)"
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
            :total="processOrderListTotal"
            v-model:page="processOrderQueryForm.pageNum"
            v-model:limit="processOrderQueryForm.pageSize"
            @pagination="useGetProcessOrderList"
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
                    v-for="item in filterEquipmentList"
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

    <el-dialog :title="updateRemarkDialogTitle" v-model="updateRemarkDialogShow" width="500px" append-to-body draggable>
      <el-form ref="updateRemarkDialogFormRef" :model="updateRemarkDialogForm" :rules="updateRemarkDialogRules" label-width="120px">

        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input
                  v-model="updateRemarkDialogForm.remark"
                  clearable
                  placeholder=""
                  style="width: 90%"
              />
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelRemarkDialog">取 消</el-button>
          <el-button type="primary" @click="submitRemarkDialog">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog title="报工单" v-model="reportOrderDialogShow" width="1300px" append-to-body draggable>
      <div>
        <el-table
            :data="reportOrderList"
            highlight-current-row
            stripe
            border
            style="width: 100%">
<!--          <el-table-column label="工单编码" align="center" prop="code" width="170" />-->
          <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
          <el-table-column label="物料名称" align="center" prop="materialName" width="150" />
          <el-table-column label="物料编码" align="center" prop="materialCode" width="150" />
          <el-table-column label="报工数量" align="center" prop="quantity" width="150" />
          <el-table-column label="单位" align="center" prop="unitName" width="150" />
          <el-table-column label="工序名称" align="center" prop="processName" width="150" />
          <el-table-column label="工序编码" align="center" prop="processCode" width="150" />
          <el-table-column label="设备" align="center" prop="equipmentName" width="150" />
          <el-table-column label="开工时间" align="center" prop="startTime" width="160" />
          <el-table-column label="完工时间" align="center" prop="endTime" width="160" />
<!--          <el-table-column label="开始布长" align="center" prop="startPcsLength" width="150" />-->
<!--          <el-table-column label="结束布长" align="center" prop="endPcsLength" width="150" />-->
<!--          <el-table-column label="备注" align="center" prop="remark" width="120" />-->
        </el-table>
      </div>
    </el-dialog>

    <el-dialog title="领料单明细" v-model="pickOrderDialogShow" width="1300px" append-to-body draggable>
      <div>
        <el-table
            :data="pickOrderList"
            highlight-current-row
            stripe
            border
            style="width: 100%">
          <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
          <el-table-column label="账期" align="center" prop="accountTime" width="170" />
          <el-table-column label="仓库" align="center" prop="stockName" width="150" />
          <el-table-column label="物料名称" align="center" prop="materialName" width="150" />
          <el-table-column label="物料编码" align="center" prop="materialCode" width="150" />
          <el-table-column label="实际领料数量" align="center" prop="actualQuantity" width="160" />
          <el-table-column label="应领数量" align="center" prop="quantity" width="160" />
          <el-table-column label="单位" align="center" prop="unitName" width="150" />
<!--          <el-table-column label="批次" align="center" prop="lot" width="150" />-->
<!--          <el-table-column label="备注" align="center" prop="remark" width="120" />-->
          <el-table-column label="操作" align="center" fixed="right" width="180">
            <template #default="scope">
<!--              <el-button-->
<!--                  link-->
<!--                  type="primary"-->
<!--                  @click="handleAccountPeriodMaterial(scope.row)"-->
<!--              >-->
<!--                账期补料-->
<!--              </el-button>-->
              <el-button
                  link
                  type="primary"
                  @click="handleSingleMaterial(scope.row)"
              >
                单一补料
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleRevokePickStock(scope.row)"
              >
                撤销领料
              </el-button>
              <el-button
                  link
                  type="primary"
                  :disabled="scope.row.quantity - scope.row.actualQuantity <= 0"
                  @click="handleReplaceMaterial(scope.row)"
              >
                替换料
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>

    <el-dialog title="入库单明细" v-model="inStockOrderDialogShow" width="1300px" append-to-body draggable>
      <div>
        <el-table
            :data="inStockOrderList"
            highlight-current-row
            stripe
            border
            style="width: 100%">
          <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
          <el-table-column label="账期" align="center" prop="accountTime" width="170" />
          <el-table-column label="仓库" align="center" prop="stockName" width="150" />
          <el-table-column label="物料名称" align="center" prop="materialName" width="150" />
          <el-table-column label="物料编码" align="center" prop="materialCode" width="150" />
          <el-table-column label="数量" align="center" prop="quantity"  />
<!--          <el-table-column label="入库重量" align="center" prop="auxQuantity" width="160" />-->
          <el-table-column label="单位" align="center" prop="unitName" width="160" />
<!--          <el-table-column label="批次" align="center" prop="lot" width="150" />-->
<!--          <el-table-column label="件数" align="center" prop="pcsQuantity" width="160" />-->
<!--          <el-table-column label="备注" align="center" prop="remark" width="120" />-->
          <el-table-column label="操作" align="center" fixed="right" width="180">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleRevokeInStock(scope.row)"
              >
                撤销入库
              </el-button>
            </template>
          </el-table-column>
        </el-table>

      </div>
    </el-dialog>

    <el-dialog :title="replaceMaterialDialogTitle" v-model="replaceMaterialDialogShow" width="500px" append-to-body draggable>
      <el-form ref="replaceMaterialDialogFormRef" :model="replaceMaterialDialogForm" :rules="replaceMaterialDialogRules" label-width="120px">

        <el-row>
          <el-col :span="24">
            <el-form-item label="当前物料编码" prop="materialCode">
              <el-input
                  v-model="replaceMaterialDialogForm.materialCode"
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
            <el-form-item label="当前物料名称" prop="materialName">
              <el-input
                  v-model="replaceMaterialDialogForm.materialName"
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
            <el-form-item label="更新物料" prop="replaceMaterialId">
              <el-select-v2
                  v-model="replaceMaterialDialogForm.replaceMaterialId"
                  filterable
                  clearable
                  :options="materialSelect"
                  style="width: 90%"
                  placeholder="请选择物料">
              </el-select-v2>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelReplaceMaterialDialog">取 消</el-button>
          <el-button type="primary" @click="submitReplaceMaterialDialog">确 定</el-button>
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
  processOrderChangeEquipment,
  getRjProcessOrderList,
  processOrderChangeRemark,
  deleteProcessOrder,
  getReportOrderByProcessOrderId,
  getPickOrderDetailByProcessOrderId,
  getInStockOrderDetailByProcessOrderId, supplementUnclaimedPickedOrder, revokePickStock, revokeInStock
} from "@/api/process-order/process-order.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import modal from "@/plugins/modal.js";
import * as commonFun from "@/api/process-order/process-order-common.js";
import _ from "lodash-es";
import * as dic from '@/api/dic.js';
import {forcedEndOrder} from "@/api/production-order/production-order.js";
import {replacePickMaterialDetail} from "@/api/stock/productionPickOrder.js";
import {getMaterialSelect} from "@/api/factory/material/material.js";

// 查询参数
const processOrderQueryForm = ref({
  type: 1,
  productionOrderCode: undefined,
  equipmentId: undefined,
  customerName: undefined,
  foreignCustomerName: undefined,
  materialCode: undefined,
  erpOrderCode: undefined,
  status: undefined,
  planStartTime: undefined,
  planEndTime: undefined,
  inStockOrderStatus: undefined,
  pickOrderStatus: undefined,
  scheduleEquipment: false,
  pageNum: 1,
  pageSize: 10
});

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  processOrderQueryForm.value.planStartTime = value ? value[0] : undefined;
  processOrderQueryForm.value.planEndTime = value ? value[1] : undefined;

  console.log(processOrderQueryForm.value)
}

const processOrderQueryFormRef = ref(null);
// 列表总数
const processOrderListTotal = ref(0);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleProcessOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetProcessOrderQueryForm },
  { label: '排产', icon: '', handler: handleProduction },
  { label: '撤销排产', icon: '', handler: handleDeleteProduction },
  // { label: '导出', icon: '', handler: handleExport }
];

// ----------------------------------------------------- 工序工单 -----------------------------------------------------
// 工序工单列表
const processOrderList = ref([]);
// 加载
const loading = ref(true);
//当前工单
const currentProductionOrder = ref(undefined);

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

// 入库状态
const inStockOrderStatusMap = [
  { label: 0, name: '未入库' },
  { label: 1, name: '未完全入库' },
  { label: 2, name: '已入库' }
]
const getInStockStatus = (id) => {
  return inStockOrderStatusMap[id]?.name || '未知状态';
}
// 领料状态
const pickOrderStatusMap = [
  { label: 0, name: '未领料' },
  { label: 1, name: '未完全领料' },
  { label: 2, name: '已领料' }
]
const getPickStatus = (id) => {
  return pickOrderStatusMap[id]?.name || '未知状态';
}

// 初始调用
onMounted(() => {
  // 获取工序工单列表
  useGetProcessOrderList();
  // 设备list
  useGetEquipmentList();
  allMaterialSelect();
});

// 获取设备
const equipmentList = ref([]);
function useGetEquipmentList() {
  getEquipmentSelect().then(response => {
    equipmentList.value = response.data;
  })
}

// 获取工序工单列表
function useGetProcessOrderList() {
  getRjProcessOrderList(processOrderQueryForm.value).then(response => {
    let list = response.data.list;
    // 前端筛选入库状态
    if (processOrderQueryForm.value.inStockOrderStatus !== undefined &&
        processOrderQueryForm.value.inStockOrderStatus !== null &&
        processOrderQueryForm.value.inStockOrderStatus !== "") {
      list = list.filter(item => item.inStockOrderStatus === processOrderQueryForm.value.inStockOrderStatus);
    }
    // 前端筛选领料状态
    if (processOrderQueryForm.value.pickOrderStatus !== undefined &&
        processOrderQueryForm.value.pickOrderStatus !== null &&
        processOrderQueryForm.value.pickOrderStatus !== "") {
      list = list.filter(item => item.pickOrderStatus === processOrderQueryForm.value.pickOrderStatus);
    }

    processOrderList.value = list;
    processOrderListTotal.value = list.length;
    loading.value = false;
  });
}

// 搜索
function handleProcessOrderQuery() {
  // 获取工序工单数据
  useGetProcessOrderList();
}

// 重置查询
function resetProcessOrderQueryForm() {
  processOrderQueryFormRef.value?.resetFields();
  dateRange.value = []
  processOrderQueryForm.value.planStartTime = undefined
  processOrderQueryForm.value.planEndTime = undefined
  useGetProcessOrderList();
}


const selectProcessOrderList = ref([]);
function handleSelectionChange(val) {
  selectProcessOrderList.value = val;
  console.log('选中的工序工单List：', selectProcessOrderList.value);
}

// 排产
async function handleProduction() {
  await commonFun.handleProduction(selectProcessOrderList.value);
  // 获取工序工单列表
  useGetProcessOrderList();
}

// 撤销排产
async function handleDeleteProduction() {
  await commonFun.handleDeleteProduction(selectProcessOrderList.value);
  // 获取工序工单列表
  useGetProcessOrderList();
}


// 导出操作
function handleExport() {
  // proxy.download('unitManagement/unitInformation/export', {
  //   ...queryParams.value
  // }, `unitInformation_${new Date().getTime()}.xlsx`)
}

// 删除工单方法
const handleDelete = (row) => {
  // 设置当前操作的工单
  currentProductionOrder.value = row;
  handleDeleteProductionOrder();
};

// 删除工单逻辑
function handleDeleteProductionOrder() {
  if (currentProductionOrder.value) {
    // 判断状态未排产
    if (currentProductionOrder.value.status >= 2) {
      modal.msgWarning("请选择状态为未生产的工单！");
      return;
    }
    if (currentProductionOrder.value.erpBillNo == null || currentProductionOrder.value.erpTreeEntityFseq == null) {
      modal.msgWarning("未获取到erp单据编号和erp行号！");
      return; // 添加返回，避免继续执行
    }

    modal.confirm(`单据编号为：${currentProductionOrder.value.erpBillNo}，行号为：${currentProductionOrder.value.erpTreeEntityFseq}，确认删除该工单？`)
        .then(() => {
          // 用户确认删除，执行删除操作
          return deleteProcessOrder(currentProductionOrder.value);
        })
        .then(() => {
          modal.msgSuccess("删除工单成功");
          useGetProcessOrderList();  // 刷新列表
          currentProductionOrder.value = null;
        })
        .catch(error => {
          // 添加判断：只有当错误不是由于取消操作引起时才显示错误
          if (error !== 'cancel' && error !== 'cancelled') {
            modal.msgError(`删除失败: ${error.message || '此状态不允许删除'}`);
          }
        });
  } else {
    modal.msgWarning("请选择要删除的工单！");
  }
}



// ----------------------------------------------------- 设备变更弹窗显示 -----------------------------------------------------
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

const filterEquipmentList = ref([]);
// 设备变更
async function handleUpdateEquipment(row) {
  try{
    resetAddEditDialogForm();
    updateEquDialogTitle.value="设备变更"
    updateEquDialogShow.value = true;

    // if (row.equipmentCategoryCode != null) {
    //   if (row.equipmentCategoryCode === dic.equipmentCategoryCode['大经编'] || row.equipmentCategoryCode === dic.equipmentCategoryCode['小经编']) {
    //     filterEquipmentList.value = _.filter(equipmentList.value, o => o.equipmentCategoryCode === dic.equipmentCategoryCode['经编-绒经']);
    //   }
    //   if (row.equipmentCategoryCode.includes(dic.equipmentCategoryCode['平机'])) {
    //     filterEquipmentList.value = _.filter(equipmentList.value, o => o.equipmentCategoryCode === dic.equipmentCategoryCode['平机-绒经']);
    //   } else {
    //     filterEquipmentList.value = _.filter(equipmentList.value, o => o.equipmentCategoryCode === dic.equipmentCategoryCode['经编-绒经']);
    //   }
    //   console.log(equipmentList.value)
    //   console.log(filterEquipmentList.value);
    // }

    filterEquipmentList.value = equipmentList.value;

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

        processOrderChangeEquipment(updateEquDialogForm.value).then(response => {
          modal.msgSuccess("设备变更成功");
          updateEquDialogShow.value = false;
          useGetProcessOrderList();
        })
      }
    }
  });
}

// 工序工单新增修改取消
function cancelDialog() {
  resetAddEditDialogForm();
  updateEquDialogShow.value = false;
}

// ----------------------------------------------------- 修改备注弹窗显示 -----------------------------------------------------
const updateRemarkDialogShow = ref(false);
// 修改备注弹窗标题文本
const updateRemarkDialogTitle = ref('');

// 修改备注弹窗参数
const updateRemarkDialogForm = ref({
  id: undefined,
  remark: undefined
});
const updateRemarkDialogFormRef = ref(null);

// 修改备注弹窗规则定义
const updateRemarkDialogRules = {
  remark: [
    { required: false, message: '请输入备注信息', trigger: 'change' }
  ]
};

// 报工单查询
const reportOrderDialogShow = ref(false);
const reportOrderList = ref([]);
async function handleShowReportOrder(row) {
  const result = await getReportOrderByProcessOrderId({id: row.id});
  reportOrderList.value = result.data;
  reportOrderDialogShow.value = true;
}

// 领料单查询
const pickOrderDialogShow = ref(false);
const pickOrderList = ref([]);
async function handleShowPickOrder(row) {
  const result = await getPickOrderDetailByProcessOrderId({id: row.id});
  pickOrderList.value = result.data;
  pickOrderDialogShow.value = true;
}

// 入库单查询
const inStockOrderDialogShow = ref(false);
const inStockOrderList = ref([]);
async function handleShowInStockOrder(row) {
  const result = await getInStockOrderDetailByProcessOrderId({id: row.id});
  inStockOrderList.value = result.data;
  inStockOrderDialogShow.value = true;
}


// 备注修改
async function handleUpdateRemark(row) {
  resetAddEditRemarkDialogForm();
  updateRemarkDialogTitle.value="设备变更"
  updateRemarkDialogShow.value = true;

  updateRemarkDialogForm.value = {
    id: row.id,
    remark: row.remark
  }
}

// 重置弹窗表单数据
function resetAddEditRemarkDialogForm() {
  updateRemarkDialogForm.value = {
    id: undefined,
    remark: undefined
  };}

// 保存修改备注
function submitRemarkDialog() {
  updateRemarkDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (updateRemarkDialogForm.value.id) {
        // 设备变更
        console.log(updateRemarkDialogForm.value);

        processOrderChangeRemark(updateRemarkDialogForm.value).then(response => {
          modal.msgSuccess("备注修改成功");
          updateRemarkDialogShow.value = false;
          useGetProcessOrderList();
        })
      }
    }
  });
}

// 工序工单新增修改取消
function cancelRemarkDialog() {
  resetAddEditRemarkDialogForm();
  updateRemarkDialogShow.value = false;
}


// ----------------------------------------------------- 强制结束 -----------------------------------------------------
function handleForcedEnd(row){
  modal.confirm("请确认是否强制结束!").then(function () {
    return forcedEndOrder({id: row.id, type: 2});
  }).then(() => {
    modal.msgSuccess("强制结束工单成功！");
    useGetProcessOrderList();
  })
}

// ----------------------------------------------------- 工单补料 -----------------------------------------------------
function handleAccountPeriodMaterial(row){
  modal.loading("正在工单补领...")
  modal.confirm("请确认是否补全该工单下的所有未完成领料的领料单!").then(function () {
    row.type = 3;
    return supplementUnclaimedPickedOrder(row);
  }).then(() => {
    modal.msgSuccess("工单补领成功！");
    useGetProcessOrderList();
    pickOrderDialogShow.value = false;
  }).finally(() =>{
    modal.closeLoading();
  })
}

// ----------------------------------------------------- 单一补料 -----------------------------------------------------
function handleSingleMaterial(row){
  if (row.actualQuantity >= row.quantity){
    modal.msgError("此领料单明细已全部领料！");
  }else{
    modal.loading("正在单一补领料...")
    modal.confirm("请确认是否只为该订单明细进行补领!").then(function () {
      row.type = 2;
      return supplementUnclaimedPickedOrder(row);
    }).then(() => {
      modal.msgSuccess("补领成功！");
      useGetProcessOrderList();
      pickOrderDialogShow.value = false;
    }).finally(() =>{
      modal.closeLoading();
    })
  }
}

//撤销领料
function handleRevokePickStock(row){
  modal.loading("正在撤销领料...")
  revokePickStock(row).then(response => {
    modal.msgSuccess("撤销成功");
    useGetProcessOrderList();
    pickOrderDialogShow.value = false;
  }).finally(() =>{
    modal.closeLoading();
  })
}


// ----------------------------------------------------- 替换料 -----------------------------------------------------
const replaceMaterialDialogShow = ref(false);
const replaceMaterialDialogTitle = ref('');

// 新增修改弹窗参数
const replaceMaterialDialogForm = ref({});
const replaceMaterialDialogFormRef = ref(null);

const materialSelect = ref([]);

// 获取物料下拉
function allMaterialSelect() {
  getMaterialSelect().then(response => {
    response.data.forEach(material => {
      materialSelect.value.push({
        value: material.id,
        label: material.code + ' [' + material.name + ']'+ ' [' + material.specification + ']'
      })
    });
  })
}

//替换料
function handleReplaceMaterial(row){

  // resetReplaceMaterialDialogForm();
  replaceMaterialDialogShow.value = true;
  replaceMaterialDialogTitle.value = "更换物料";
  replaceMaterialDialogForm.value = row;
  console.log(replaceMaterialDialogForm.value)
}

// 新增修改弹窗规则定义
const replaceMaterialDialogRules = {
  replaceMaterialId: [
    { required: true, message: '请选择新物料', trigger: 'change' }
  ]
};

// 重置弹窗表单数据
function resetReplaceMaterialDialogForm() {
  replaceMaterialDialogForm.value = {
    id: undefined,
    materialCode: undefined,
    materialName: undefined,
    replaceMaterialId: undefined,
  };
  replaceMaterialDialogFormRef.value?.resetFields();
}

function cancelReplaceMaterialDialog(){
  replaceMaterialDialogShow.value = false;
  pickOrderDialogShow.value = false;
  useGetProcessOrderList();
}

function submitReplaceMaterialDialog() {

  replaceMaterialDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (replaceMaterialDialogForm.value.id) {
        modal.loading("正在替换...")
        replacePickMaterialDetail(replaceMaterialDialogForm.value).then(response => {
          modal.msgSuccess("替换物料成功");
          replaceMaterialDialogShow.value = false;
          pickOrderDialogShow.value = false;
          useGetProcessOrderList();
        }).finally(() => {
          modal.closeLoading();
        })
      }
    }
  });
}

//撤销入库
function handleRevokeInStock(row){
  modal.loading("正在撤销入库...")
  // row.isRevokeInStock = true;
  revokeInStock({id: row.productionInStockOrderId, isRevokeInStock: true}).then(response => {
    modal.msgSuccess("撤销成功");
    // getProductionInStockOrderList({"processOrderId":tableRow.value.processOrderId}).then(response => {
    //   tableDataList.value = response.data;
    // })
    useGetProcessOrderList();
    inStockOrderDialogShow.value = false;
  }).finally(() =>{
    modal.closeLoading();
  })
}
</script>
