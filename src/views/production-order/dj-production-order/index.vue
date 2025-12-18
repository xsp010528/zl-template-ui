<template>
  <div class="app-container">
    <el-form :model="djProductionOrderQueryForm" ref="djProductionOrderQueryFormRef" :inline="true" key="1">
      <el-form-item label="物料编码" prop="materialCode">
        <el-input
            v-model="djProductionOrderQueryForm.materialCode"
            placeholder="请输入物料编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="根数" prop="yarnNum">
        <el-input
            v-model="djProductionOrderQueryForm.yarnNum"
            placeholder="请输入根数"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>

      <el-form-item label="状态" prop="status">
        <el-select
            v-model="djProductionOrderQueryForm.status"
            placeholder="请选择状态"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        >
          <el-option
              v-for="(item, index) in statusMap"
              :key="index"
              :label="item.label"
              :value="index"
          />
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
            :data="productionOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @row-click="handleProductionOrderRowClick"
        >
          <el-table-column label="工单编码" align="center" key="code" prop="code" width="160"/>
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="规格型号" align="center" key="specification" prop="specification" width="150"/>
          <el-table-column label="根数" align="center" key="materialYarnNum" prop="materialYarnNum" width="150"/>

          <el-table-column label="工单状态" align="center" key="status" prop="status" fixed="right" width="150">
            <template #default="scope">
              <el-tag class="ml-2" :type="getStatusType(scope.row.status)">{{ formatStatus(scope.row.status) }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="150"/>

          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>
          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="120" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="150">
            <template #default="scope">
              <el-button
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
            v-model:page="djProductionOrderQueryForm.pageNum"
            v-model:limit="djProductionOrderQueryForm.pageSize"
            @pagination="useGetProductionOrderList"
        />
      </el-col>
    </el-row>

    <el-dialog :title="addEditDialogTitle" v-model="addEditDialogShow" width="1000px" append-to-body draggable>
      <el-form ref="addEditDialogFormRef" :model="addEditDialogForm" :rules="addEditDialogRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="底径物料" prop="djMaterialId">
              <el-select-v2
                  v-model="addEditDialogForm.djMaterialId"
                  filterable
                  :options="djMaterialSelect"
                  @change="handleChangeDjMaterialSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择底径物料">
              </el-select-v2>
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
            <el-form-item label="根数" prop="yarnNum">
              <el-input v-model="addEditDialogForm.yarnNum" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入根数"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="线径" prop="lineDiam">
              <el-input v-model="addEditDialogForm.lineDiam" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入线径"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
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
          <el-col :span="12">
            <el-form-item label="设备" prop="equipmentId">
              <el-select-v2
                  v-model="addEditDialogForm.equipmentId"
                  filterable
                  :options="equipmentList"
                  @change="handleChangeEquipmentSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择设备">
              </el-select-v2>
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
            <el-form-item label="计划数量" prop="planQuantity">
              <el-input v-model.number="addEditDialogForm.planQuantity" style="width: 90%"
                        placeholder="请输入计划数量"/>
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
          <el-button type="primary" @click="handleSaveProductionOrder">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<style scoped>
</style>

<script setup>
import {onMounted, ref} from 'vue';
import _ from "lodash-es";
import * as dic from '@/api/dic.js';
import {
  addDjProductionOrder,
  deleteDjProductionOrder, forcedEndOrder,
  getDjProductionOrderList,
  getProductionOrderDetailList,
  updateDjProductionOrder
} from "@/api/production-order/production-order.js"
import {getEquipmentCategorySelect} from "@/api/factory/equipment-management/equipmentCategory.js";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js"
import {getFabricSelect} from "@/api/factory/material/fabric.js";
import modal from "@/plugins/modal.js";
import {getProcessSelect} from "@/api/factory/technique/process.js";
import {getRouteSelect} from "@/api/factory/technique/route.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {getAllMaterialList} from "@/api/factory/material/material.js";
import {getAllBomList} from "@/api/factory/bom/bom.js";

// 查询参数
const djProductionOrderQueryForm = ref({
  materialCode: undefined,
  yarnNum: undefined,
  status: undefined,
  type: 2,
  pageNum: 1,
  pageSize: 10
});
const djProductionOrderQueryFormRef = ref(null);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleProductionOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm },
  { label: '新增', icon: 'Plus', handler: handleAddProductionOrder },
  { label: '删除', icon: 'Close', handler: handleDeleteProductionOrder },
  { label: '强制结束', icon: 'Close', handler: handleForcedEnd },
  // { label: '导出', icon: '', handler: handleExport }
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


// 初始调用
onMounted(() => {
  // 工单list
  useGetProductionOrderList();
  // 产成品和自制半成品list
  useGetCpMaterialList();

  // 底径物料list
  useGetDjMaterialList();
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
});


// 根据bom类别获取bomList
const bomList = ref([]);
const packageBomSelect = ref([]);

function useGetBomList() {
  const bomQuery = {
    isDefault: 1
  }
  getAllBomList(bomQuery.value).then(response => {
    response.data.forEach(bom => {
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

// 获取底径设备
const equipmentList = ref([]);
function useGetEquipmentList() {
  getEquipmentSelect().then(response => {
    _.forEach(response.data, equipment => {
      if (equipment.equipmentCategoryCode === dic.equipmentCategoryCode["平机-底径"] ||
          equipment.equipmentCategoryCode === dic.equipmentCategoryCode["经编-底径"]) {

        equipmentList.value.push({
          value: equipment.id,
          label: `${equipment.code} [${equipment.name}]`,
          obj: equipment
        })

      }
    })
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
const materialQuery = ref({
  materialCategoryCode: 'CHLB05_SYS'
});

async function useGetCpMaterialList() {
  const result = await getAllMaterialList(materialQuery);
  _.forEach(result.data, material => {
    cpMaterialSelect.value.push({
      value: material.id,
      label: `${material.code} [${material.name}] [${material.specification}]`,
      material
    })
  })

  materialQuery.value.materialCategoryCode = 'CHLB03_SYS'
  const result_2 = await getAllMaterialList(materialQuery);
  _.forEach(result_2.data, material => {
    cpMaterialSelect.value.push({
      value: material.id,
      label: `${material.code} [${material.name}] [${material.specification}]`,
      material
    })
  })
}

// 底径物料
const djMaterialSelect = ref([]);
function useGetDjMaterialList() {
  const materialQuery = {
    materialGroupCode: 'D'
  };
  getAllMaterialList(materialQuery).then(response => {
    _.forEach(response.data, material => {
      djMaterialSelect.value.push({
        value: material.id,
        label: `${material.code} [${material.name}] [${material.specification}]`,
        material
      })
    })
  })
}


// 产品下拉触发事件
async function handleChangeDjMaterialSelect(selectedId) {
  addEditDialogForm.value.unitId = undefined
  addEditDialogForm.value.specification = undefined
  addEditDialogForm.value.yarnNum = undefined
  addEditDialogForm.value.lineDiam = undefined

  const selectedDjMaterial = _.find(cpMaterialSelect.value, o => o.value === selectedId);
  if (selectedDjMaterial) {
    console.log('选中的产品:', selectedDjMaterial.material);

    addEditDialogForm.value.unitId = selectedDjMaterial.material.unitId
    addEditDialogForm.value.specification = selectedDjMaterial.material.specification
    addEditDialogForm.value.yarnNum = selectedDjMaterial.material.yarnNum
    addEditDialogForm.value.lineDiam = selectedDjMaterial.material.lineDiam
  }
  // 底径工序
  const process = _.find(processList.value, o => o.code === dic.ProcessCode['底经整经']);
  addEditDialogForm.value.processId = process.id || null
}

// 设备下拉触发事件
function handleChangeEquipmentSelect(selectId) {
  const equipment = _.find(equipmentList.value, o => o.obj.id === selectId)?.obj;
  addEditDialogForm.value.equipmentCategoryId = equipment.equipmentCategoryId;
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
  djProductionOrderQueryFormRef.value?.resetFields();
  useGetProductionOrderList();
}

// 删除
function handleDeleteProductionOrder() {
  if (currentProductionOrder.value) {

    // 判断状态未排产
    if (currentProductionOrder.value.status > 1) {
      modal.msgWarning("请选择状态为未排产的工单！")
      return;
    }

    modal.confirm('工单编码：'+currentProductionOrder.value.code+'，确认删除该工单？').then(function () {
      return deleteDjProductionOrder(currentProductionOrder.value.id);
    }).then(() => {
      modal.msgSuccess("删除工单成功");
      useGetProductionOrderList();
      currentProductionOrder.value = null;
    })
  } else {
    modal.msgWarning("请选择要删除的工单！")
  }
}


// 导出操作
function handleExport() {
  // proxy.download('unitManagement/unitInformation/export', {
  //   ...queryParams.value
  // }, `unitInformation_${new Date().getTime()}.xlsx`)
}



// 新增或修改工单列表
function handleAddProductionOrder() {
  resetAddEditDialogForm();

  addEditDialogShow.value = true;
  addEditDialogTitle.value = '新增底径工单';
}

// 工单操作修改
async function handleUpdateProductionOrder(row) {
  addEditDialogTitle.value = '修改底径工单';
  console.log(row);
  await handleProductionOrderRowClick(row);
  console.log(productionOrderDetailList.value[0].materialId)

  // 仅底径MTS方式可修改，且未排产前可修改，条件 type=2 && status = 0
  if (row.type === 2 && row.status < 2) {
    resetAddEditDialogForm();

    await handleChangeDjMaterialSelect(row.materialId);

    addEditDialogForm.value = {
      ...addEditDialogForm.value,
      id: row.id,
      code: row.code,
      type: row.type,
      status: row.status,
      djMaterialId: row.materialId, // 底径物料
      equipmentId: row.processOrderEquipmentId,
      equipmentCategoryId: row.equipmentCategoryId,
      planQuantity: row.planQuantity,
      actualQuantity: row.actualQuantity,
      planStartTime: row.planStartTime,
      planEndTime: row.planEndTime,
      processId: row.processOrderProcessId,
      isSlot: 0,
      remark: row.remark,
    };


    addEditDialogShow.value = true;
  } else {
    modal.msgWarning('订单状态：' + statusMap[row.status].label+'，不可修改');
  }
}


// 获取工单列表
function useGetProductionOrderList() {
  getDjProductionOrderList(djProductionOrderQueryForm.value).then(response => {
    productionOrderList.value = response.data.list;
    productionOrderListTotal.value = response.data.total;
    productionOrderDetailList.value = [];
    loading.value = false;
  });
}


// ----------------------------------------------------- 生产工单明细 -----------------------------------------------------
const productionOrderDetailList = ref([]);
const detailLoading = ref(false);
const currentProductionOrder = ref(undefined);

// 工单点击,显示对应工单明细
async function handleProductionOrderRowClick(row) {
  currentProductionOrder.value = row;

  detailLoading.value = true;
  const result = await getProductionOrderDetailList({ productionOrderId: row.id });
  productionOrderDetailList.value = result.data;
  detailLoading.value = false;
}

// ----------------------------------------------------- 强制结束 -----------------------------------------------------
function handleForcedEnd(){
  modal.confirm("请确认是否强制结束!").then(function () {
    return forcedEndOrder({id: currentProductionOrder.value.id, type: 4});
  }).then(() => {
    modal.msgSuccess("强制结束工单成功！");
    useGetProductionOrderList();
  })
}

// ----------------------------------------------------- 新增修改弹窗显示 -----------------------------------------------------
const addEditDialogShow = ref(false);
// 新增修改弹窗标题文本
const addEditDialogTitle = ref('');

// 新增修改弹窗参数
const addEditDialogForm = ref({
  id: undefined,
  code: undefined,
  djMaterialId: undefined,
  specification: undefined,
  yarnNum: undefined,
  lineDiam: undefined,
  unitId: undefined,
  equipmentId: undefined,
  equipmentCategoryId: undefined,
  planQuantity: 0,
  actualQuantity: 0,
  planStartTime: undefined,
  planEndTime: undefined,
  processId: null,
  isSlot: 0,
  remark: undefined
});
const addEditDialogFormRef = ref(null);

// 新增修改弹窗规则定义
const addEditDialogRules = {
  djMaterialId: [
    { required: true, message: '底径物料不能为空', trigger: 'change' }
  ],
  equipmentId: [
    { required: true, message: '设备不能为空', trigger: 'change' }
  ],
  planQuantity: [
    { required: true, message: '计划数量不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '计划数量必须>=0', trigger: 'blur' }
  ],
  planEndTime: [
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

// 重置弹窗表单数据
function resetAddEditDialogForm() {
  addEditDialogForm.value = {
    id: undefined,
    code: undefined,
    djMaterialId: undefined,
    specification: undefined,
    yarnNum: undefined,
    lineDiam: undefined,
    unitId: undefined,
    equipmentId: undefined,
    planQuantity: 0,
    planStartTime: undefined,
    planEndTime: undefined,
    remark: undefined
  };
  addEditDialogFormRef.value?.resetFields();
}

// 工单修改保存
function handleSaveProductionOrder() {
  addEditDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (addEditDialogForm.value.id) {
        // 修改工单
        console.log(addEditDialogForm.value);
        updateDjProductionOrder(addEditDialogForm.value).then(response => {
          modal.msgSuccess("修改MTS工单成功");
          addEditDialogShow.value = false;
          useGetProductionOrderList();
        })

      } else {
        // 添加工单
        console.log(addEditDialogForm.value);

        addDjProductionOrder(addEditDialogForm.value).then(response => {
          modal.msgSuccess("添加MTS工单成功");
          addEditDialogShow.value = false;
          useGetProductionOrderList();
        })
      }
    }
  });
}

// 工单新增修改取消
function cancelAddAndUpdateDialog() {
  resetAddEditDialogForm();
  addEditDialogShow.value = false;
}

</script>








