<template>
  <div class="app-container">
    <el-form :model="zbProductionOrderQueryForm" ref="zbProductionOrderQueryFormRef" :inline="true" key="1">
      <el-form-item label="erp单据编号" prop="erpOrderCode">
        <el-input
            v-model="zbProductionOrderQueryForm.erpOrderCode"
            placeholder="请输入erp单据编号"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
            v-model="zbProductionOrderQueryForm.customerName"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="产品编码" prop="materialCode">
        <el-input
            v-model="zbProductionOrderQueryForm.materialCode"
            placeholder="请输入产品编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="工单编码" prop="productOrderCode">
        <el-input
            v-model="zbProductionOrderQueryForm.productOrderCode"
            placeholder="请输入工单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="zbProductionOrderQueryForm.status"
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
<!--      <el-form-item label="设备类别" prop="equipmentCategoryId">-->
<!--        <el-select-->
<!--            v-model="zbProductionOrderQueryForm.equipmentCategoryId"-->
<!--            placeholder="请输入设备类别名称"-->
<!--            clearable-->
<!--            filterable-->
<!--            style="width: 90%"-->
<!--        >-->
<!--          <el-option-->
<!--              v-for="item in equipmentCategorySelect"-->
<!--              :key="item.id"-->
<!--              :label="item.code + ' [' + item.name + ']'"-->
<!--              :value="item.id"-->
<!--          />-->
<!--        </el-select>-->

<!--      </el-form-item>-->
      <el-form-item label="账期时间">
        <el-date-picker
            v-model="zbProductionOrderQueryForm.accountTime"
            type="month"
            format="YYYY-MM"
            value-format="YYYYMM"
            placeholder="请选择账期"
            clearable
            style="width: 200px"
        />
      </el-form-item>

      <el-form-item label="实际完成时间">
        <el-date-picker
            v-model="dateRange"
            type="daterange"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            start-placeholder="最早完成时间"
            end-placeholder="最晚完成时间"
            clearable
            style="width: 300px"
            @change="handleDateRangeChange"
        />
      </el-form-item>

      <el-form-item prop="unfinishedInStock">
        <el-checkbox v-model="zbProductionOrderQueryForm.unfinishedInStock">未完全入库</el-checkbox>
      </el-form-item>
      <el-form-item prop="unfinishedReceiving">
        <el-checkbox v-model="zbProductionOrderQueryForm.unfinishedReceiving">未完全领料</el-checkbox>
      </el-form-item>
      <el-form-item prop="unfinishedPush">
        <el-checkbox v-model="zbProductionOrderQueryForm.unfinishedPush">未完全推送入库</el-checkbox>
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
            :data="productionOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="erp单据编号" align="center" key="erpBillNo" prop="erpBillNo" width="160"/>
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="客户" align="center" key="customerName" prop="customerName" width="160"/>
          <el-table-column label="国外客户" align="center" key="foreignCustomerName" prop="foreignCustomerName" width="160"/>

          <el-table-column label="状态" align="center" key="status" prop="status" width="150">
            <template #default="scope">
              <el-tag class="ml-2" :type="getStatusType(scope.row.status)">{{ formatStatus(scope.row.status) }}</el-tag>
            </template>
          </el-table-column>

<!--          <el-table-column label="工单类型" align="center" key="type" prop="type" :formatter="formatType" width="150"/>-->
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
          <!--          <el-table-column label="计划下机件数" align="center" key="planPcs" prop="planPcs" width="150"/>-->
<!--          <el-table-column label="下机米数" align="center" key="cutLength" prop="cutLength" width="150"/>-->
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="150"/>
          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>

<!--          <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName" width="150"/>-->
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

          <el-table-column label="最早交期" align="center" key="earliestDeliveryTime" prop="earliestDeliveryTime" width="160"/>
          <el-table-column label="最晚交期" align="center" key="latestDeliveryTime" prop="latestDeliveryTime" width="160"/>
<!--          <el-table-column label="实际完成件数" align="center" key="actualPcs" prop="actualPcs" width="150"/>-->
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>
          <el-table-column label="工单编码" align="center" key="code" prop="code" width="180"/>

<!--          <el-table-column label="erp行号" align="center" key="erpTreeEntityFseq" prop="erpTreeEntityFseq" width="160"/>-->
<!--          <el-table-column label="源单类型" align="center" key="erpSrcBillType" prop="erpSrcBillType" width="160"/>-->
<!--          <el-table-column label="源单编号" align="center" key="erpSrcBillNo" prop="erpSrcBillNo" width="160"/>-->
<!--          <el-table-column label="源单分录行号" align="center" key="erpSrcBillEntrySeq" prop="erpSrcBillEntrySeq" width="160"/>-->
          <el-table-column label="设备类别" align="center" key="erpFPhkdScsb" prop="erpFPhkdScsb" width="160"/>


          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="180" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="180">
            <template #default="scope">
<!--              <el-button-->
<!--                  link-->
<!--                  type="primary"-->
<!--                  @click="handleShowDetail(scope.row)"-->
<!--              >-->
<!--                详情-->
<!--              </el-button>-->
              <el-button
                  link
                  type="primary"
                    @click="handleShowProductionInStock(scope.row)"
              >
                查看入库
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleShowProductionPickOrder(scope.row)"
              >
                查看领料
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleShowProductionProcessOrder(scope.row)"
              >
                查看工序工单
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

<!--    <el-row>-->
<!--      <el-col :span="24">-->
<!--        <pagination-->
<!--            :total="productionOrderListTotal"-->
<!--            v-model:page="zbProductionOrderQueryForm.pageNum"-->
<!--            v-model:limit="zbProductionOrderQueryForm.pageSize"-->
<!--            @pagination="useGetProductionOrderList"-->
<!--        />-->
<!--      </el-col>-->
<!--    </el-row>-->

    <el-dialog :title="detailDialogTitle" v-model="detailDialogShow" width="1300px" append-to-body draggable>
      <div>
        <h3>工单明细</h3>
        <el-table
            :data="productionOrderDetailList"
            height="400"
            v-loading="detailLoading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="erp源单编码" align="center" key="erpOrderCode" prop="erpOrderCode" width="150"/>
          <el-table-column label="客户名称" align="center" key="customerName" prop="customerName" width="150"/>
<!--          <el-table-column label="客户编码" align="center" key="customerCode" prop="customerCode" width="150"/>-->
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="150"/>
          <el-table-column label="计划交期" align="center" key="deliveryTime" prop="deliveryTime" width="160"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="120" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
        </el-table>
      </div>
      <template #footer>
        <el-button
            type="primary"
            plain
            @click="handleCloseDetail">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog :title="selectInStockDialogTitle" v-model="selectInStockDialogShow" width="1300px" append-to-body draggable>
      <div>
<!--        <h3>生产入库信息</h3>-->
        <el-table
            :data="productionInStockList"
            v-loading="productionInStockLoading"
            highlight-current-row
            stripe
            border
        >
<!--          <el-table-column label="生产订单编码" align="center" key="productionOrderCode" prop="productionOrderCode"/>-->
          <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
          <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
          <el-table-column label="已生产数量" align="center" key="actualQuantity" prop="actualQuantity"/>
          <el-table-column label="已入库数量" align="center" key="quantity" prop="quantity"/>
          <el-table-column label="坯布重量" align="center" key="auxQuantity" prop="auxQuantity"/>
          <el-table-column label="批号" align="center" key="lot" prop="lot"/>
          <el-table-column label="备注" align="center" key="remark" prop="remark"/>
          <el-table-column label="账期" align="center" key="accountTime" prop="accountTime"/>

          <el-table-column label="状态" align="center" key="pushStatus" prop="pushStatus" width="150">
            <template #default="scope">
              <el-tag class="ml-2" :type="getPushStatusType(scope.row.pushStatus)">{{ formatPushStatus(scope.row.pushStatus)
                }}</el-tag>
            </template>
          </el-table-column>

        </el-table>
      </div>
      <template #footer>
        <el-button
            type="primary"
            plain
            @click="handleCloseProductionInStock">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog :title="viewPickOrderTitle" v-model="viewPickOrderDialog" width="1200px" append-to-body>
      <el-table v-loading="viewPickOrderLoading" :data="productionPickOrderList" stripe border>
<!--        <el-table-column label="生产订单编码" align="center" prop="productionOrderCode"/>-->
        <el-table-column label="仓库" align="center" prop="stockName"/>
        <el-table-column label="工序" align="center" prop="processName"/>
        <el-table-column label="产品编码" align="center" prop="materialCode"/>
        <el-table-column label="产品名称" align="center" prop="materialName"/>
        <el-table-column label="规格型号" align="center" prop="specification"/>
        <el-table-column label="单位" align="center" prop="unitName"/>
        <el-table-column label="应领数量" align="center" key="quantity" prop="quantity" width="110"
                         :formatter="formatQuantity"/>
        <el-table-column label="已领数量" align="center" key="actualQuantity" prop="actualQuantity" width="110" :formatter="formatQuantity"/>
        <el-table-column label="备注" align="center" prop="remark"/>
        <el-table-column label="操作" align="center" fixed="right" width="180">
          <template #default="scope">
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
      <template #footer >
        <div class="dialog-footer">
          <el-button @click="viewPickOrderCancel">关闭</el-button>
        </div>
      </template>
    </el-dialog>


    <el-dialog :title="viewProductionProcessOrderTitle" v-model="viewProductionProcessOrderDialog" width="1200px" append-to-body>
      <el-table v-loading="viewProductionProcessOrderLoading" :data="productionProcessOrderList" stripe border>
        <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="150"/>
        <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="150"/>
        <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
        <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="100"/>
        <el-table-column label="设备类型" align="center" prop="erpFPhkdScsb" width="150" />

        <el-table-column label="工单编码" align="center" prop="code" width="170" />
        <el-table-column label="工序名称" align="center" prop="processName" width="150" />
        <el-table-column label="工序编码" align="center" prop="processCode" width="150" />

        <el-table-column label="设备名称" align="center" key="equipmentName" prop="equipmentName" width="150"/>
        <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
        <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>
        <!--          <el-table-column label="设备编码" align="center" key="equipmentCode" prop="equipmentCode" width="150"/>-->
        <el-table-column label="状态" align="center" key="status" prop="status" fixed="right" width="150">
          <template #default="scope">
            <el-tag
                v-if="scope.row.status === 0"
                class="ml-2"
                effect="light"
                type="info">
              未排产
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 1"
                class="ml-2"
                effect="light"
                type="">
              已排产
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 2"
                class="ml-2"
                effect="light"
                type="success">
              生产中
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 3"
                class="ml-2"
                effect="light"
                type="warning">
              已完成
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 4"
                class="ml-2"
                effect="light"
                type="danger">
              强制结束
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="类型" align="center" prop="type" :formatter="formatProcessOrderType" width="150" />

        <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
        <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
        <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>

        <el-table-column label="erp单据编号" align="center" key="erpBillNo" prop="erpBillNo" width="160"/>
        <el-table-column label="erp行号" align="center" key="erpTreeEntityFseq" prop="erpTreeEntityFseq" width="160"/>
        <el-table-column label="源单类型" align="center" key="erpSrcBillType" prop="erpSrcBillType" width="160"/>
        <el-table-column label="源单编号" align="center" key="erpSrcBillNo" prop="erpSrcBillNo" width="160"/>
        <el-table-column label="源单分录行号" align="center" key="erpSrcBillEntrySeq" prop="erpSrcBillEntrySeq" width="160"/>
        <el-table-column label="设备" align="center" key="erpFPhkdScsb" prop="erpFPhkdScsb" width="160"/>

        <el-table-column label="备注" align="center" key="remark" prop="remark"  width="180" />
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
        <el-table-column label="备注" align="center" prop="remark"/>
      </el-table>
      <template #footer >
        <div class="dialog-footer">
          <el-button @click="viewProductionProcessOrderCancel">关闭</el-button>
        </div>
      </template>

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
import { ref, onMounted, watch } from 'vue';
import _ from "lodash-es";
import {
  getOrderByErp,
  getProductionOrderDetailList,
  queryProductionOrderList
} from "@/api/production-order/production-order.js"
import { getEquipmentCategorySelect } from "@/api/factory/equipment-management/equipmentCategory.js";

import modal from "@/plugins/modal.js";

import {getProductionInStockList } from "@/api/stock/productionInStockOrder.js";
import {replacePickMaterial, selectProductionPickOrder} from "@/api/stock/productionPickOrder.js";
import {getProductionProcessOrderList, processOrderChangeEquipment} from "@/api/process-order/process-order.js";
import {getMaterialSelect} from "@/api/factory/material/material.js";

// 查询参数
const zbProductionOrderQueryForm = ref({
  erpOrderCode: undefined,
  customerName: undefined,
  materialCode: undefined,
  productOrderCode: undefined,
  accountTime: undefined,
  actualEndTime_1: undefined,
  actualEndTime_2: undefined,
  status: undefined,
  equipmentCategoryId: undefined,
  unfinishedInStock: false,
  unfinishedReceiving: false,
  unfinishedPush: false
  // pageNum: 1,
  // pageSize: 10
});
const zbProductionOrderQueryFormRef = ref(null);

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  zbProductionOrderQueryForm.value.actualEndTime_1 = value ? value[0] : undefined;
  zbProductionOrderQueryForm.value.actualEndTime_2 = value ? value[1] : undefined;

  console.log(zbProductionOrderQueryForm.value)
}

const actions = [
  { label: '搜索', icon: 'Search', handler: handleProductionOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm },
];

// ----------------------------------------------------- 生产工单 -----------------------------------------------------
// 工单列表
const productionOrderList = ref([]);
// 列表总数
const productionOrderListTotal = ref(0);

// 加载
const loading = ref(true);
// 工单类型 0:MTS 1:MTO 2:底经MTS
const type = ['MTS', 'MTO', '底径MTS']
const formatType = (row) => {
  return type[row.type] || '未知类型';
}

// 工序工单状态 0:未排程 1:已排程 2:已排产 3:生产中 4:已完成 5:强制结束
const statusMap = [
  { label: '未排程', type: '' },
  { label: '已排程', type: 'success' },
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

// 入库单推送状态 0:待推送 1:保存推送 2:提交推送 3:审核推送 4:推送失败
const pushStatusMap = [
  { label: '待推送', type: '' },
  { label: '保存推送', type: 'warning' },
  { label: '提交推送', type: 'warning' },
  { label: '审核推送', type: 'warning' },
  { label: '推送失败', type: 'danger' },
];
const formatPushStatus = (status) => {
  return pushStatusMap[status]?.label || '未知状态';
};
const getPushStatusType = (status) => {
  return pushStatusMap[status]?.type;
};




// 初始调用
onMounted(() => {
  // 工单list
  useGetProductionOrderList();
  // 设备类别list
  useGetEquipmentCategorySelect();
  allMaterialSelect();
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
  // 获取工单数据
  useGetProductionOrderList();
  productionOrderDetailList.value = [];
}

// 重置查询
function resetProductionOrderQueryForm() {
  zbProductionOrderQueryFormRef.value?.resetFields();
  dateRange.value = []
  zbProductionOrderQueryForm.value.accountTime = undefined
  zbProductionOrderQueryForm.value.actualEndTime_1 = undefined
  zbProductionOrderQueryForm.value.actualEndTime_2 = undefined
  useGetProductionOrderList();
}

// // 分页获取工单列表
// async function useGetProductionOrderList() {
//   const result = await getProductionOrderList(zbProductionOrderQueryForm.value);
//   productionOrderList.value = result.data.list;
//   productionOrderListTotal.value = result.data.total;
//   productionOrderDetailList.value = [];
//   loading.value = false;
// }
// 获取工单列表
async function useGetProductionOrderList() {
  const result = await queryProductionOrderList(zbProductionOrderQueryForm.value);
  productionOrderList.value = result.data;
  productionOrderDetailList.value = [];
  loading.value = false;
}



// ----------------------------------------------------- 生产工单明细 -----------------------------------------------------
const detailDialogTitle = ref('工单明细');
const detailDialogShow = ref(false);
const productionOrderDetailList = ref([]);
const detailLoading = ref(false);
const currentProductionOrder = ref(undefined);

async function handleProductionOrderRowClick(row) {
  currentProductionOrder.value = row;
  const result = await getProductionOrderDetailList({productionOrderId: row.id});
  productionOrderDetailList.value = result.data;
}

// 详情按钮点击,显示对应工单明细
async function handleShowDetail(row) {
  currentProductionOrder.value = row;
  detailDialogShow.value = true;
  detailLoading.value = true;
  const result = await getProductionOrderDetailList({ productionOrderId: row.id });
  productionOrderDetailList.value = result.data;
  detailLoading.value = false;
}
function handleCloseDetail() {
  detailDialogShow.value = false;
}

// ----------------------------------------------------- 查看入库 -----------------------------------------------------
const selectInStockDialogTitle = ref("查看入库信息");
const selectInStockDialogShow = ref(false);
const productionInStockList = ref([]);
const productionInStockLoading = ref(false);

async function handleShowProductionInStock(row) {
  selectInStockDialogShow.value = true;
  productionInStockLoading.value = true;

  const data = {
    erpBillNo: row.erpBillNo,
    erpTreeEntityFseq: row.erpTreeEntityFseq
  };
  console.log(data)
  const result = await getProductionInStockList(data);
  productionInStockList.value = result.data;
  productionInStockLoading.value = false;

}

function handleCloseProductionInStock() {
  selectInStockDialogShow.value = false;
}


// 查询领料
const viewPickOrderTitle = ref("查看领料信息");
const viewPickOrderDialog = ref(false);
const productionPickOrderList = ref([]);
const viewPickOrderLoading = ref(false);

async function handleShowProductionPickOrder(row) {
  viewPickOrderDialog.value = true;
  viewPickOrderLoading.value = true;
  const data = {
    erpBillNo: row.erpBillNo,
    erpTreeEntityFseq: row.erpTreeEntityFseq
  };
  console.log(data)
  const result = await selectProductionPickOrder(data);
  productionPickOrderList.value = result.data;
  viewPickOrderLoading.value = false;

}

function viewPickOrderCancel() {
  viewPickOrderDialog.value = false;
}

//查询工序工单

// 工单类型 1:绒经工单 2:织布工单 3:底径工单 4:产品
const processOrderType = ['', '绒经工单', '织布工单', '底径工单', '产品']
const formatProcessOrderType = (row) => {
  return processOrderType[row.type] || '未知状态';
}

// 工序工单状态 0:未排产 1:已排产 2:生产中 3:已完成
const processOrderStatus = ['未排产', '已排产', '生产中', '已完成'];
const formatProcessOrderStatus = (row) => {
  return processOrderStatus[row.status] || '未知状态';
}

const viewProductionProcessOrderTitle = ref("查看工序工单信息");
const viewProductionProcessOrderDialog = ref(false);
const productionProcessOrderList = ref([]);
const viewProductionProcessOrderLoading = ref(false);

async function handleShowProductionProcessOrder(row){
  viewProductionProcessOrderDialog.value = true;
  viewProductionProcessOrderLoading.value = true;

  const data = {
    erpBillNo: row.erpBillNo,
    erpTreeEntityFseq: row.erpTreeEntityFseq
  };
  console.log(data)
  const processOrderErpList = await getOrderByErp(data);
  productionProcessOrderList.value = processOrderErpList.data;

  // const result = await getProductionProcessOrderList({productionOrderId: row.id});
  // productionProcessOrderList.value = result.data;


  viewProductionProcessOrderLoading.value = false;
}

function viewProductionProcessOrderCancel() {
  viewProductionProcessOrderDialog.value = false;
}

//保留四位小数
function formatQuantity(row, column, value) {
  return value.toFixed(4);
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
async function handleReplaceMaterial(row){

  // await resetAddEditDialogForm();
  replaceMaterialDialogShow.value = true;
  replaceMaterialDialogTitle.value = "更换物料";
  replaceMaterialDialogForm.value = row;
  //执行查询erpbom替换聊和库存

}

// 新增修改弹窗规则定义
const replaceMaterialDialogRules = {
  replaceMaterialId: [
    { required: true, message: '请选择新物料', trigger: 'change' }
  ]
};

// 重置弹窗表单数据
function resetAddEditDialogForm() {
  replaceMaterialDialogForm.value = {
    id: undefined,
    materialCode: undefined,
    materialName: undefined,
    replaceMaterialId: undefined,
  };
  replaceMaterialDialogFormRef.value?.resetFields();
}

function cancelDialog(){
  replaceMaterialDialogShow.value = false;
  viewPickOrderDialog.value = false;
  useGetProductionOrderList();
}

function submitDialog() {

  replaceMaterialDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (replaceMaterialDialogForm.value.id) {
        modal.loading("正在替换...")
        replacePickMaterial(replaceMaterialDialogForm.value).then(response => {
          modal.msgSuccess("替换物料成功");
          replaceMaterialDialogShow.value = false;
          viewPickOrderDialog.value = false;
          useGetProductionOrderList();
        }).finally(() => {
          modal.closeLoading();
        })
      }
    }
  });
}

</script>








