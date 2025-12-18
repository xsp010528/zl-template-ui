<template>
  <div class="app-container">
    <el-form :model="zbProductionOrderQueryForm" ref="zbProductionOrderQueryFormRef" :inline="true" key="1">
      <el-form-item label="工单编码" prop="code">
        <el-input
            v-model="zbProductionOrderQueryForm.code"
            placeholder="请输入工单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="订单编码" prop="code">
        <el-input
            v-model="zbProductionOrderQueryForm.saleOrderCode"
            placeholder="请输入订单编码"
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
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="zbProductionOrderQueryForm.status"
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
      <el-form-item label="设备类别" prop="equipmentCategoryId">
        <el-select
            v-model="zbProductionOrderQueryForm.equipmentCategoryId"
            placeholder="请输入设备类别名称"
            clearable
            filterable
            style="width: 90%"
        >
          <el-option
              v-for="item in equipmentCategorySelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>

      </el-form-item>
      <el-form-item label="交期时间">
        <el-date-picker
            v-model="dateRange"
            type="daterange"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            start-placeholder="最早交期"
            end-placeholder="最晚交期"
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
            :data="productionOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @rowClick="handleProductionOrderRowClick"
        >
          <el-table-column label="工单编码" align="center" key="code" prop="code" width="180"/>
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="工单状态" align="center" key="status" fixed="right" prop="status" :formatter="formatStatus" width="150">
            <template #default="scope">
              <el-tag class="ml-2" v-if="scope.row.status === 0">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="success" v-if="scope.row.status === 1">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="warning" v-if="scope.row.status === 2">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="warning" v-if="scope.row.status === 3">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="info" v-if="scope.row.status === 4">{{formatStatus(scope.row)}}</el-tag>
            </template>
          </el-table-column>
<!--          <el-table-column label="工单类型" align="center" key="type" prop="type" :formatter="formatType" width="150"/>-->
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="计划下机件数" align="center" key="planPcs" prop="planPcs" width="150"/>
          <el-table-column label="下机米数" align="center" key="cutLength" prop="cutLength" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="150"/>
          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>

          <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName" width="150"/>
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
          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
          <el-table-column label="实际完成件数" align="center" key="actualPcs" prop="actualPcs" width="150"/>
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark" fixed="right" width="180" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="180">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleShowDetail(scope.row)"
              >
                详情
              </el-button>

              <el-button
                  link
                  type="primary"
                  @click="handleShowProduction(scope.row)"
              >
                生产数据
              </el-button>

              <el-button
                  :disabled="scope.row.type === 1"
                  link
                  type="primary"
                  @click="handleUpdateProductionOrder(scope.row)"
              >
                修改
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <pagination
            :total="productionOrderListTotal"
            v-model:page="zbProductionOrderQueryForm.pageNum"
            v-model:limit="zbProductionOrderQueryForm.pageSize"
            @pagination="useGetProductionOrderList"
        />
      </el-col>
    </el-row>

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
          <el-table-column label="销售订单编码" align="center" key="saleOrderCode" prop="saleOrderCode" width="150"/>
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

    <el-dialog :title="addEditDialogTitle" v-model="addEditDialogShow" width="1000px" append-to-body draggable>
      <el-form ref="addEditDialogFormRef" :model="addEditDialogForm" :rules="addEditDialogRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品" prop="cpMaterialId">
              <el-select-v2
                  v-model="addEditDialogForm.cpMaterialId"
                  filterable
                  :options="cpMaterialSelect"
                  @change="handleChangeCpMaterialSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择产品">
              </el-select-v2>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="坯布物料" prop="pbMaterialId">
              <el-select-v2
                  v-model="addEditDialogForm.pbMaterialId"
                  filterable
                  :options="pbMaterialSelect"
                  :disabled="true"
                  style="width: 90%"
                  clearable
                  placeholder="请选择坯布物料">
              </el-select-v2>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备类别" prop="equipmentCategoryId">
              <el-select
                  v-model="addEditDialogForm.equipmentCategoryId"
                  placeholder="请选择设备"
                  clearable
                  filterable
                  :disabled="true"
                  style="width: 90%"
              >
                <el-option
                    v-for="item in equipmentCategorySelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格型号" prop="specification">
              <el-input v-model="addEditDialogForm.specification" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入规格型号"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="毛高" prop="pileHeight">
              <el-input v-model="addEditDialogForm.pileHeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入毛高"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="克重" prop="gramWeight">
              <el-input v-model="addEditDialogForm.gramWeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入克重"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="条距" prop="barSpacing">
              <el-input v-model="addEditDialogForm.barSpacing" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入条距"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="彩条数" prop="colorBarNum">
              <el-input v-model="addEditDialogForm.colorBarNum" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入彩条数"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="坯布克重" prop="greyWeight">
              <el-input v-model="addEditDialogForm.greyWeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入坯布克重"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="幅宽" prop="breadth">
              <el-input v-model="addEditDialogForm.breadth" style="width: 90%"
                        placeholder="请输入幅宽"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="定型温度" prop="shapingTemp">
              <el-input v-model="addEditDialogForm.shapingTemp" style="width: 90%"
                        placeholder="请输入定型温度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="烫光" prop="lustring">
              <el-input v-model="addEditDialogForm.lustring" style="width: 90%"
                        placeholder="请输入烫光"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="刷毛" prop="brushing">
              <el-input v-model="addEditDialogForm.brushing" style="width: 90%"
                        placeholder="请输入刷毛"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="裁条宽度" prop="barWidth">
              <el-input v-model="addEditDialogForm.barWidth" style="width: 90%"
                        placeholder="请输入裁条宽度"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="计划数量" prop="planQuantity">
              <el-input v-model.number="addEditDialogForm.planQuantity"
                        style="width: 90%"
                        placeholder="请输入计划数量"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位" prop="unitId">
              <el-select
                  v-model="addEditDialogForm.unitId"
                  placeholder="请选择单位"
                  clearable
                  filterable
                  :disabled="true"
                  style="width: 90%"
              >
                <el-option
                    v-for="item in unitSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="下机米数" prop="cutLength">
              <el-input v-model.number="addEditDialogForm.cutLength"
                        style="width: 90%"
                        placeholder="请输入下机米数"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划下机件数" prop="planPcs">
              <el-input v-model.number="addEditDialogForm.planPcs" style="width: 90%"
                        placeholder="请输入计划下机件数"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="计划开始时间" prop="planStartTime">
              <el-date-picker
                  clearable
                  v-model="addEditDialogForm.planStartTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择计划开始时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划完成时间" prop="planEndTime">
              <el-date-picker
                  clearable
                  v-model="addEditDialogForm.planEndTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择计划完成时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="包装长度" prop="packageLength">
              <el-input v-model="addEditDialogForm.packageLength" style="width: 90%"
                        placeholder="请输入包装长度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="addEditDialogForm.remark" style="width: 90%" type="textarea"
                        placeholder="请输入内容"/>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddAndUpdateDialog">取 消</el-button>
          <el-button type="primary" @click="handleSaveTransferProductionOrder">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog title="生产数据" v-model="dialogShowProduction" width="1650px" append-to-body draggable>
      <div>
        <h4>报工单</h4>
        <el-table
            :data="productionReportOrderList"
            border
            stripe
            style="margin-bottom: 20px;">
          <el-table-column label="报工单编码" align="center" key="code" prop="code"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" />
          <el-table-column label="工序名称" align="center" key="processName" prop="processName" />
          <el-table-column label="设备" align="center" key="equipmentName" prop="equipmentName" />
          <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName" />
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" />
<!--          <el-table-column label="开始时间" align="center" key="startTime" prop="startTime" width="160"/>-->
<!--          <el-table-column label="完成时间" align="center" key="endTime" prop="endTime" width="160"/>-->
<!--          <el-table-column label="开始布长" align="center" key="startPcsLength" prop="startPcsLength" width="160"/>-->
<!--          <el-table-column label="结束布长" align="center" key="endPcsLength" prop="endPcsLength" width="160"/>-->
          <el-table-column label="报工数量" align="center" key="quantity" prop="quantity" width="150"/>
<!--          <el-table-column label="辅计量单位数量" align="center" key="auxQuantity" prop="auxQuantity" width="150"/>-->
        </el-table>

        <h4>入库单明细</h4>
        <el-table :data="productionInStockOrderDetailList" border stripe>
          <el-table-column label="工序名称" align="center" prop="processName" />
          <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName" />
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" />
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" />
          <el-table-column label="数量" align="center" key="quantity" prop="quantity" />
          <el-table-column label="件数" align="center" key="pcsQuantity" prop="pcsQuantity" />
          <el-table-column label="批次" align="center" key="lot" prop="lot" />

        </el-table>

        <h4>领料单明细</h4>
        <el-table :data="productionPickOrderDetailList" border stripe>
          <el-table-column label="工序名称" align="center" prop="processName" />
          <el-table-column label="物料编码" align="center" prop="materialCode" />
          <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="100"/>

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
import { ref, onMounted, watch } from 'vue';
import _ from "lodash-es";
import {
  getProductionOrderDetailList,
  getMaterialByBomIdAndMaterialGroupCode,
  cancelProductionOrder,
} from "@/api/production-order/production-order.js"
import { getEquipmentCategorySelect } from "@/api/factory/equipment-management/equipmentCategory.js";
import { getBaseUnitSelect } from "@/api/factory/material/unit.js"
import {getFabricSelect} from "@/api/factory/material/fabric.js";
import modal from "@/plugins/modal.js";
import {getProcessSelect} from "@/api/factory/technique/process.js";
import {getRouteSelect} from "@/api/factory/technique/route.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {getAllMaterialList} from "@/api/factory/material/material.js";
import {getAllBomList} from "@/api/factory/bom/bom.js";
import {allListMaterialGroup} from "@/api/factory/material/materialGroup.js";
import * as dic from "@/api/dic.js";
import {getAllSampleList} from "@/api/factory/sample/sample.js";
import * as ruleValidate from "@/common/input-rule-verify.js";
import {
  getExceptionProductionOrderList, getProductionData,
  transferProductionOrder
} from "@/api/production-order/exception-production-order.js";

// 查询参数
const zbProductionOrderQueryForm = ref({
  code: undefined,
  saleOrderCode: undefined,
  customerName: undefined,
  materialCode: undefined,
  earliestDeliveryTime: undefined,
  latestDeliveryTime: undefined,
  status: undefined,
  equipmentCategoryId: undefined,
  pageNum: 1,
  pageSize: 10
});
const zbProductionOrderQueryFormRef = ref(null);

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  zbProductionOrderQueryForm.value.earliestDeliveryTime = value ? value[0] : undefined;
  zbProductionOrderQueryForm.value.latestDeliveryTime = value ? value[1] : undefined;

  console.log(zbProductionOrderQueryForm.value)
}

const actions = [
  { label: '搜索', icon: 'Search', handler: handleProductionOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm },
  // { label: '取消工单', icon: 'Close', handler: handleCancelProductionOrder },
  { label: '转单', icon: 'Plus', handler: handleTransferProductionOrder }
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

// 状态 0:未排程 1:已排程 2:已排产 3:生产中 4:已完成 5:强制结束
const status = ['未排程', '已排程', '已排产', '生产中', '已完成', '强制结束']
const formatStatus = (row) => {
  return status[row.status] || '未知状态';
}


// 初始调用
onMounted(() => {
  // 工单list
  useGetProductionOrderList();
  // 产成品list
  useGetCpMaterialList();
  // 坯布物料list
  useGetPbMaterialList();
  // 单位list
  useGetUnitSelect();
  // 设备类别list
  useGetEquipmentCategorySelect();
  // 材质list
  useGetFabricSelect();
  // 工序list
  useGetProcessList();
  // 工艺list
  useGetRouteList();
  // 设备list
  useGetEquipmentList();
  // bomList
  useGetBomList();
  // materialGroupList
  useGetMaterialGroupList();
});

const materialGroupList = ref([]);
function useGetMaterialGroupList() {
  allListMaterialGroup().then(response => {
    materialGroupList.value = response.data;
  })
}

const bomList = ref([]);
const packageBomSelect = ref([]);

function useGetBomList() {
  const bomQuery = {
    isDefault: 1
  }
  getAllBomList(bomQuery.value).then(response => {
    _.forEach(response.data, bom => {
      bomList.value.push(bom)

      if (bom.bomCategoryCode === 'BZ') {
        packageBomSelect.value.push({
          value: bom.id,
          label: bom.code
        })
      }
    });
  })
}

// 获取设备
const equipmentList = ref([]);
function useGetEquipmentList() {
  getEquipmentSelect().then(response => {
    equipmentList.value = response.data;
  })
}


// 获取工艺
const routeList = ref([]);
function useGetRouteList() {
  getRouteSelect().then(response => {
    routeList.value = response.data;
  })
}

// 获取工序
const processList = ref([]);
function useGetProcessList() {
  getProcessSelect().then(response => {
    processList.value = response.data;
  })
}

// 产成品
const cpMaterialSelect = ref([]);
function useGetCpMaterialList() {
  const materialQuery = {
    // materialCategoryCode: 'CHLB05_SYS'
    materialGroupCode: 'C'
  };
  getAllMaterialList(materialQuery).then(response => {
    _.forEach(response.data, material => {
      cpMaterialSelect.value.push({
        value: material.id,
        label: `${material.code} [${material.name}] [${material.specification}]`,
        material
      })
    })
  })
}
// 坯布物料
const pbMaterialSelect = ref([]);
function useGetPbMaterialList() {
  const materialQuery = {
    materialGroupCode: 'P'
  };
  getAllMaterialList(materialQuery).then(response => {
    _.forEach(response.data, material => {
      pbMaterialSelect.value.push({
        value: material.id,
        label: `${material.code} [${material.name}] [${material.specification}]`,
        material
      })
    })
  })
}


// 产品下拉触发事件
async function handleChangeCpMaterialSelect(selectedId) {
  addEditDialogForm.value.pbMaterialId = undefined
  addEditDialogForm.value.unitId = undefined
  addEditDialogForm.value.equipmentCategoryId = undefined
  addEditDialogForm.value.specification = undefined
  // 毛高，克重，条距，彩条数，坯布克重
  addEditDialogForm.value.pileHeight = undefined
  addEditDialogForm.value.gramWeight = undefined
  addEditDialogForm.value.barSpacing = undefined
  addEditDialogForm.value.colorBarNum = undefined
  addEditDialogForm.value.greyWeight = undefined
  // 幅宽
  addEditDialogForm.value.breadth = undefined
  // 定型温度，烫光，刷毛
  addEditDialogForm.value.shapingTemp = undefined
  addEditDialogForm.value.lustring = undefined
  addEditDialogForm.value.brushing = undefined

  const selectedCpMaterial = _.find(cpMaterialSelect.value, o => o.value === selectedId);
  if (selectedCpMaterial) {
    console.log('选中的产品:', selectedCpMaterial.material);
    // 产品bom
    const bom = _.find(bomList.value, bom => bom.materialId === selectedId);
    if (bom) {
      const query = {
        bomId: bom?.id,
        materialGroupCode: 'P'
      }
      const result = await getMaterialByBomIdAndMaterialGroupCode(query);
      // 坯布物料
      addEditDialogForm.value.pbMaterialId = result.data[0].materialId
    }
    addEditDialogForm.value.unitId = selectedCpMaterial.material.unitId
    addEditDialogForm.value.equipmentCategoryId = selectedCpMaterial.material.equipmentCategoryId
    addEditDialogForm.value.specification = selectedCpMaterial.material.specification
    addEditDialogForm.value.pileHeight = selectedCpMaterial.material.pileHeight
    addEditDialogForm.value.gramWeight = selectedCpMaterial.material.gramWeight
    addEditDialogForm.value.barSpacing = selectedCpMaterial.material.barSpacing
    addEditDialogForm.value.colorBarNum = selectedCpMaterial.material.colorBarNum
    addEditDialogForm.value.greyWeight = selectedCpMaterial.material.greyWeight
    addEditDialogForm.value.shapingTemp = selectedCpMaterial.material.shapingTemp
    addEditDialogForm.value.lustring = selectedCpMaterial.material.lustring
    addEditDialogForm.value.brushing = selectedCpMaterial.material.brushing

    const result_1 = (await getAllSampleList({
      materialCode: selectedCpMaterial.material.code
    }))?.data;
    // 幅宽
    addEditDialogForm.value.breadth = result_1[0]?.breadth;

  }
}




// 单位下拉
const unitSelect = ref([]);
function useGetUnitSelect() {
  getBaseUnitSelect().then(response => {
    unitSelect.value = response.data;
  })
}
// 设备类别下拉
const equipmentCategorySelect = ref([]);
function useGetEquipmentCategorySelect() {
  getEquipmentCategorySelect().then(response => {
    equipmentCategorySelect.value = response.data;
  });
}
// 材质下拉
const fabricSelect = ref([]);
function useGetFabricSelect() {
  getFabricSelect().then(response => {
    fabricSelect.value = response.data;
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
  zbProductionOrderQueryForm.value.earliestDeliveryTime = undefined
  zbProductionOrderQueryForm.value.latestDeliveryTime = undefined
  useGetProductionOrderList();
}

// 取消工单
function handleCancelProductionOrder() {
  if (currentProductionOrder.value) {
    console.log(currentProductionOrder.value);
    // 判断状态 >= 3生产中 不可取消工单
    if (currentProductionOrder.value.status >= 3) {
      modal.msgWarning("工单状态：" + currentProductionOrder.value.status + "，不可取消！")
      return;
    }

    modal.confirm('工单编码：'+currentProductionOrder.value.code+'，确认取消该工单？').then(function () {
      const data = {
        id: currentProductionOrder.value.id
      }
      return cancelProductionOrder(data);
    }).then(() => {
      modal.msgSuccess("取消工单成功");
      useGetProductionOrderList();
    })

  } else {
    modal.msgWarning("请选择要取消的工单！")
  }
}

// 转单工单列表
function handleTransferProductionOrder() {
  if (_.isEmpty(currentProductionOrder.value)) {
    modal.msgWarning('请选择工单！')
    return
  }
  resetAddEditDialogForm();
  addEditDialogForm.value.status = 2;
  addEditDialogForm.value.type = 3;
  addEditDialogForm.value.planQuantity = 0;
  addEditDialogForm.value.cutLength = 0;
  addEditDialogForm.value.planPcs = 0;
  addEditDialogShow.value = true;
  addEditDialogTitle.value = '转单工单';
}

// 工单操作修改
async function handleUpdateProductionOrder(row) {
  addEditDialogTitle.value = '修改备库工单';
  console.log(row);
  // 获取工单明细list
  const result = await getProductionOrderDetailList({ productionOrderId: row.id });
  productionOrderDetailList.value = result.data;
  console.log(productionOrderDetailList.value[0])

  // 仅MTS方式可修改，且未排产前可修改，条件 type=0 && status = 0
  if (row.type === 0 && row.status === 0) {
    resetAddEditDialogForm();
    // 产品下拉触发
    await handleChangeCpMaterialSelect(row.materialId);

    addEditDialogForm.value = {
      ...addEditDialogForm.value,
      id: row.id,
      productionOrderDetailId: productionOrderDetailList.value[0].id,
      code: row.code,
      cpMaterialId: row.materialId, // 产品
      type: row.type,
      status: row.status,
      earliestDeliveryTime: row.earliestDeliveryTime,
      latestDeliveryTime: row.latestDeliveryTime,
      planQuantity: row.planQuantity,
      cutLength: row.cutLength,
      planPcs: row.planPcs,
      planStartTime: row.planStartTime,
      planEndTime: row.planEndTime,
      actualQuantity: row.actualQuantity,
      actualPcs: row.actualPcs,
      actualStartTime: row.actualStartTime,
      actualEndTime: row.actualEndTime,
      shapingTemp: row.shapingTemp,
      lustring: row.lustring,
      brushing: row.brushing,
      barWidth: row.barWidth,
      packageLength: row.packageLength,
      breadth: row.breadth,
      remark: row.remark,
    };

    addEditDialogShow.value = true;
  } else {
    modal.msgWarning('工单状态：' + status[row.status]+'，不可修改');
  }
}

// 获取工单列表
function useGetProductionOrderList() {
  getExceptionProductionOrderList(zbProductionOrderQueryForm.value).then(response => {
    productionOrderList.value = response.data.list;
    productionOrderListTotal.value = response.data.total;
    productionOrderDetailList.value = [];
    loading.value = false;
  });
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

const dialogShowProduction = ref(false)
// 生产报工单
const productionReportOrderList = ref([]);
// 生产入库单
const productionInStockOrderDetailList = ref([]);
// 生产领料单
const productionPickOrderDetailList = ref([]);

// 显示生产数据 报工单 入库单 领料单
async function handleShowProduction(row) {
  dialogShowProduction.value = true;

  const result = await getProductionData({id: row.id});

  productionReportOrderList.value = result.data.productionReportOrderList
  productionInStockOrderDetailList.value = result.data.productionInStockOrderDetailList
  productionPickOrderDetailList.value = result.data.productionPickOrderDetailList

}


function handleCloseDetail() {
  detailDialogShow.value = false;
}

// ----------------------------------------------------- 新增修改弹窗显示 -----------------------------------------------------
const addEditDialogShow = ref(false);
// 新增修改弹窗标题文本
const addEditDialogTitle = ref('');

// 新增修改弹窗参数
const addEditDialogForm = ref({
  id: undefined,
  code: undefined,
  cpMaterialId: undefined,
  pbMaterialId: undefined,
  unitId: undefined,
  equipmentCategoryId: undefined,
  type: 0,
  status: 0,
  earliestDeliveryTime: undefined,
  latestDeliveryTime: undefined,
  planQuantity: 0,
  planPcs: 0,
  cutLength: 0,
  planStartTime: undefined,
  planEndTime: undefined,
  actualQuantity: 0,
  actualPcs: 0,
  actualStartTime: undefined,
  actualEndTime: undefined,
  specification: undefined,
  shapingTemp: undefined,
  lustring: undefined,
  brushing: undefined,
  barWidth: undefined,
  packageLength: undefined,
  pileHeight: undefined,
  gramWeight: undefined,
  breadth: undefined,
  barSpacing: undefined,
  colorBarNum: undefined,
  greyWeight: undefined,
  remark: undefined,
  currentProductionOrder: undefined
});
const addEditDialogFormRef = ref(null);

// 新增修改弹窗规则定义
const addEditDialogRules = {
  cpMaterialId: [
    { required: true, message: '产品不能为空', trigger: 'change' }
  ],
  pbMaterialId: [
    { required: true, message: '坯布物料不能为空', trigger: 'change' }
  ],
  equipmentCategoryId: [
    { required: true, message: '设备类别不能为空', trigger: 'change' }
  ],
  breadth: [
    { required: true, message: '幅宽不能为空', trigger: 'change' },
    { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  ],
  shapingTemp: [
    { required: true, message: '定型温度不能为空', trigger: 'change' }
  ],
  planQuantity: [
    { required: true, message: '计划数量不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '计划数量必须>=0', trigger: 'blur' }
  ],
  cutLength: [
    { required: true, message: '下机米数不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '下机米数必须>=0', trigger: 'blur' }
  ],
  planPcs: [
    { required: true, message: '计划下机件数不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '计划下机件数必须>=0', trigger: 'blur' }
  ],
  planStartTime: [
    { required: true, message: '计划开始时间不能为空', trigger: 'blur' },
  ],
  planEndTime: [
    { required: true, message: '计划结束时间不能为空', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        const startTime = addEditDialogForm.value.planStartTime;
        // 如果开始时间和结束时间都已填写，且结束时间早于或等于开始时间，则提示错误
        if (startTime && value && new Date(startTime) >= new Date(value)) {
          callback(new Error('计划完成时间必须晚于计划开始时间'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

watch(
    () => [addEditDialogForm.value.planQuantity, addEditDialogForm.value.cutLength],
    () => {
      updatePlanPcs();
    }
);

// 计划下机件数 = 计划数量/下机米数
function updatePlanPcs() {
  const { equipmentCategoryId, planQuantity, cutLength } = addEditDialogForm.value;
  if (equipmentCategoryId && planQuantity && cutLength > 0) {
    if (planQuantity < cutLength) {
      modal.msgWarning('计划数量要大于下机米数！')
      addEditDialogForm.value.planPcs = 0;
      return;
    }

    const equipmentCategory = _.find(equipmentCategorySelect.value, equipmentCategory => equipmentCategory.id === equipmentCategoryId);
    console.log(equipmentCategory)
    const num = equipmentCategory.code === dic.equipmentCategoryCode["平机"] ? 2 : (equipmentCategory.code === dic.equipmentCategoryCode["小经编"] ? 2 : (equipmentCategory.code === dic.equipmentCategoryCode["大经编"] ? 4 : undefined) )
    if (!num) {
      modal.msgWarning('设备类别不正确！')
      return
    }

    const divisor = cutLength * num; // 计算除数
    const quotient = Math.floor(planQuantity / divisor); // 计算商
    const remainder = planQuantity % divisor; // 计算余数
    if (remainder !== 0) {
      addEditDialogForm.value.planPcs = quotient * num + num;
    } else {
      addEditDialogForm.value.planPcs = quotient * num;
    }
  } else {
    // modal.msgWarning('请选择设备类别，计划数量不能为0，下机米数不能为0！');
    addEditDialogForm.value.planPcs = 0;
  }
}

// 重置弹窗表单数据
function resetAddEditDialogForm() {
  addEditDialogForm.value = {
    id: undefined,
    code: undefined,
    cpMaterialId: undefined,
    pbMaterialId: undefined,
    unitId: undefined,
    equipmentCategoryId: undefined,
    type: 0,
    status: 0,
    earliestDeliveryTime: undefined,
    latestDeliveryTime: undefined,
    planQuantity: 0,
    planPcs: 0,
    cutLength: 0,
    planStartTime: undefined,
    planEndTime: undefined,
    actualQuantity: 0,
    actualPcs: 0,
    actualStartTime: undefined,
    actualEndTime: undefined,
    specification: undefined,
    shapingTemp: undefined,
    lustring: undefined,
    brushing: undefined,
    barWidth: undefined,
    packageLength: undefined,
    pileHeight: undefined,
    gramWeight: undefined,
    breadth: undefined,
    barSpacing: undefined,
    colorBarNum: undefined,
    greyWeight: undefined,
    remark: undefined
  };
  addEditDialogFormRef.value?.resetFields();
}

// 转单保存
function handleSaveTransferProductionOrder() {
  addEditDialogFormRef.value.validate((valid) => {
    if (valid) {
      // 工单转单
      addEditDialogForm.value.currentProductionOrder = currentProductionOrder.value;
      console.log(addEditDialogForm.value);
      transferProductionOrder(addEditDialogForm.value).then(response => {
        modal.msgSuccess("转单成功");
        addEditDialogShow.value = false;
        useGetProductionOrderList();
      })
    }
  });
}

// 工单新增修改取消
function cancelAddAndUpdateDialog() {
  resetAddEditDialogForm();
  addEditDialogShow.value = false;
}


</script>








