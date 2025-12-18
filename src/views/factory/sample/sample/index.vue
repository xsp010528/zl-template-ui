<template>
  <div class="app-container">
    <el-form @submit.prevent :model="queryForm" ref="queryFormRef" :inline="true" key="1">
      <el-form-item label="物料编码" prop="materialCode">
        <el-input
            v-model="queryForm.materialCode"
            placeholder="请输入物料编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleSearch"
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
            :data="sampleList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @row-click="handleSampleRowClick"
        >
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="规格型号" align="center" key="specification" prop="specification" width="150"/>
          <el-table-column label="打样长度" align="center" key="sampleLength" prop="sampleLength" width="150"/>
<!--          <el-table-column label="绒经长度" align="center" key="warpLength" prop="warpLength" width="150"/>-->
<!--          <el-table-column label="绒经满盘长度" align="center" key="warpPlatefulLength" prop="warpPlatefulLength" width="150"/>-->
          <el-table-column label="纬线密度" align="center" key="weftDensity" prop="weftDensity" width="150"/>
          <el-table-column label="开口" align="center" key="shedding" prop="shedding" width="150"/>
<!--          <el-table-column label="幅宽" align="center" key="breadth" prop="breadth" width="150"/>-->
          <el-table-column label="织布转速" align="center" key="greyRotate" prop="greyRotate" width="150"/>
          <el-table-column label="织布产能(H)" align="center" key="greyCapacity" prop="greyCapacity" width="150"/>
          <el-table-column label="绒经产能(H)" align="center" key="warpCapacity" prop="warpCapacity" width="150"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="120" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="150">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleUpdate(scope.row)"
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
            :total="sampleListTotal"
            v-model:page="queryForm.pageNum"
            v-model:limit="queryForm.pageSize"
            @pagination="useGetSampleList"
        />
      </el-col>
    </el-row>

    <el-dialog :title="addEditDialogTitle" v-model="addEditDialogShow" width="1000px" append-to-body draggable>
      <el-form ref="addEditDialogFormRef" :model="addEditDialogForm" :rules="addEditDialogRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品" prop="materialId">
              <el-select-v2
                  v-model="addEditDialogForm.materialId"
                  filterable
                  :options="cpMaterialSelect"
                  @change="handleChangeDjMaterialSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择产品">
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
            <el-form-item label="毛高" prop="pileHeight">
              <el-input v-model="addEditDialogForm.pileHeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入毛高"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="克重" prop="gramWeight">
              <el-input v-model="addEditDialogForm.gramWeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入克重"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="打样长度" prop="sampleLength">
              <el-input v-model="addEditDialogForm.sampleLength"
                        style="width: 90%"
                        placeholder="请输入打样长度"/>
            </el-form-item>
          </el-col>
        </el-row>

<!--        <el-row>-->
<!--          <el-col :span="12">-->
<!--            <el-form-item label="绒经长度" prop="warpLength">-->
<!--              <el-input v-model="addEditDialogForm.warpLength"-->
<!--                        style="width: 90%"-->
<!--                        placeholder="请输入绒经长度"/>-->
<!--            </el-form-item>-->
<!--          </el-col>-->
<!--          <el-col :span="12">-->
<!--            <el-form-item label="绒经重量" prop="warpWeight">-->
<!--              <el-input v-model="addEditDialogForm.warpWeight"-->
<!--                        style="width: 90%"-->
<!--                        placeholder="请输入绒经重量"/>-->
<!--            </el-form-item>-->
<!--          </el-col>-->
<!--        </el-row>-->

        <el-row>
<!--          <el-col :span="12">-->
<!--            <el-form-item label="绒经满盘长度" prop="warpPlatefulLength">-->
<!--              <el-input v-model="addEditDialogForm.warpPlatefulLength"-->
<!--                        style="width: 90%"-->
<!--                        placeholder="请输入绒经满盘长度"/>-->
<!--            </el-form-item>-->
<!--          </el-col>-->
          <el-col :span="12">
            <el-form-item label="纬纱密度" prop="weftDensity">
              <el-input v-model="addEditDialogForm.weftDensity"
                        style="width: 90%"
                        placeholder="请输入纬纱密度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开口" prop="shedding">
              <el-input v-model="addEditDialogForm.shedding"
                        style="width: 90%"
                        placeholder="请输入开口"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
<!--          <el-col :span="12">-->
<!--            <el-form-item label="幅宽" prop="breadth">-->
<!--              <el-input v-model="addEditDialogForm.breadth"-->
<!--                        style="width: 90%"-->
<!--                        placeholder="请输入幅宽"/>-->
<!--            </el-form-item>-->
<!--          </el-col>-->
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="织布产能(H)" prop="greyCapacity">
              <el-input v-model="addEditDialogForm.greyCapacity"
                        style="width: 90%"
                        placeholder="请输入织布产能(H)"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="绒经产能(H)" prop="warpCapacity">
              <el-input v-model="addEditDialogForm.warpCapacity"
                        style="width: 90%"
                        placeholder="请输入绒经产能(H)"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="织布转速" prop="greyRotate">
              <el-input v-model="addEditDialogForm.greyRotate"
                        style="width: 90%"
                        placeholder="请输入织布转速"/>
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
          <el-button type="primary" @click="handleSaveSample">确 定</el-button>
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
import modal from "@/plugins/modal.js";
import {getAllMaterialList} from "@/api/factory/material/material.js";
import {addSample, deleteSample, getSampleList, updateSample} from "@/api/factory/sample/sample.js";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
import * as ruleValidate from "@/common/input-rule-verify.js";

// 查询参数
const queryForm = ref({
  materialCode: undefined,
  equipmentGroupCode: undefined,
  pageNum: 1,
  pageSize: 10
});
const queryFormRef = ref(null);

const actions = [
  { label: '搜索', icon: 'Search', handler: handleSearch },
  { label: '重置', icon: 'Refresh', handler: resetSampleQueryForm },
  { label: '新增', icon: 'Plus', handler: handleAddSample },
  { label: '删除', icon: 'Close', handler: handleDeleteSample },
  // { label: '导出', icon: '', handler: handleExport }
];

// 列表
const sampleList = ref([]);
// 列表总数
const sampleListTotal = ref(0);

// 加载
const loading = ref(true);



// 初始调用
onMounted(() => {
  // 产成品
  useGetCpMaterialList();
  // list
  useGetSampleList();
  // 单位
  useGetUnitList();
});

const unitSelect = ref([]);
async function useGetUnitList() {
  const result = await getBaseUnitSelect();
  unitSelect.value = result.data;
}

// 产成品
const cpMaterialSelect = ref([]);
const materialQuery = ref({
  materialCategoryCode: 'CHLB05_SYS'
});

async function useGetCpMaterialList() {
  const result = await getAllMaterialList(materialQuery.value);
  _.forEach(result.data, material => {
    cpMaterialSelect.value.push({
      value: material.id,
      label: `${material.code} [${material.name}] [${material.specification}]`,
      material
    })
  })

}

// 产品下拉触发事件
async function handleChangeDjMaterialSelect(selectedId) {
  addEditDialogForm.value.unitId = undefined
  addEditDialogForm.value.specification = undefined
  addEditDialogForm.value.yarnNum = undefined
  addEditDialogForm.value.pileHeight = undefined
  addEditDialogForm.value.gramWeight = undefined

  const selectedMaterial = _.find(cpMaterialSelect.value, o => o.value === selectedId);
  if (selectedMaterial) {
    console.log('选中的产品:', selectedMaterial.material);

    addEditDialogForm.value.unitId = selectedMaterial.material.unitId
    addEditDialogForm.value.specification = selectedMaterial.material.specification
    addEditDialogForm.value.yarnNum = selectedMaterial.material.yarnNum
    addEditDialogForm.value.pileHeight = selectedMaterial.material.pileHeight
    addEditDialogForm.value.gramWeight = selectedMaterial.material.gramWeight

  }
}

// 搜索
function handleSearch() {
  useGetSampleList();
}

// 重置查询
function resetSampleQueryForm() {
  queryFormRef.value?.resetFields();
  useGetSampleList();
}

// 删除
function handleDeleteSample() {
  if (currentSample.value) {
    modal.confirm('确认删除该打样信息？').then(function () {
      return deleteSample(currentSample.value.id);
    }).then(() => {
      modal.msgSuccess("删除打样信息成功");
      useGetSampleList();
    })
  } else {
    modal.msgWarning("请选择要删除的打样信息！")
  }
}


// 导出操作
function handleExport() {
  // proxy.download('unitManagement/unitInformation/export', {
  //   ...queryParams.value
  // }, `unitInformation_${new Date().getTime()}.xlsx`)
}



// 新增或修改打样列表
function handleAddSample() {
  resetAddEditDialogForm();

  addEditDialogShow.value = true;
  addEditDialogTitle.value = '新增打样';
}

const currentSample = ref(undefined);
function handleSampleRowClick(row) {
  currentSample.value = row;
}

// 打样操作修改
async function handleUpdate(row) {
  addEditDialogTitle.value = '修改打样';
  console.log(row);
  await handleSampleRowClick(row);
  resetAddEditDialogForm();
  await handleChangeDjMaterialSelect(row.materialId);
  addEditDialogForm.value = {
    ...addEditDialogForm.value,
    id: row.id,
    materialId: row.materialId,
    equipmentGroupId: row.equipmentGroupId,
    sampleLength: row.sampleLength,
    warpLength: row.warpLength,
    warpWeight: row.warpWeight,
    warpPlatefulLength: row.warpPlatefulLength,
    weftDensity: row.weftDensity,
    shedding: row.shedding,
    breadth: row.breadth,
    greyCapacity: row.greyCapacity,
    warpCapacity: row.warpCapacity,
    greyRotate: row.greyRotate,
    remark: row.remark,
  };
  addEditDialogShow.value = true;
}


// 获取打样列表
function useGetSampleList() {
  getSampleList(queryForm.value).then(response => {
    sampleList.value = response.data.list;
    sampleListTotal.value = response.data.total;
    loading.value = false;
  });
}


// ----------------------------------------------------- 新增修改弹窗显示 -----------------------------------------------------
const addEditDialogShow = ref(false);
// 新增修改弹窗标题文本
const addEditDialogTitle = ref('');

// 新增修改弹窗参数
const addEditDialogForm = ref({
  id: undefined,
  materialId: undefined,
  equipmentGroupId: undefined,
  sampleLength: undefined,
  warpLength: undefined,
  warpWeight: undefined,
  warpPlatefulLength: undefined,
  weftDensity: undefined,
  shedding: undefined,
  breadth: undefined,
  greyCapacity: undefined,
  warpCapacity: undefined,
  greyRotate: undefined,
  remark: undefined
});
const addEditDialogFormRef = ref(null);

// 新增修改弹窗规则定义
const addEditDialogRules = {
  materialId: [
    { required: true, message: '物料不能为空', trigger: 'change' }
  ],
  sampleLength: [
    { required: true, message: '打样长度不能为空', trigger: 'change' },
    { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  ],
  // warpLength: [
  //   { required: true, message: '绒经长度不能为空', trigger: 'change' },
  //   { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  // ],
  // warpWeight: [
  //   { required: true, message: '绒经重量不能为空', trigger: 'change' },
  //   { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  // ],
  // warpPlatefulLength: [
  //   { required: true, message: '绒经满盘长度不能为空', trigger: 'change' },
  //   { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  // ],
  weftDensity: [
    { required: true, message: '纬纱密度不能为空', trigger: 'change' },
    { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  ],
  shedding: [
    { required: true, message: '开口不能为空', trigger: 'change' },
    { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  ],
  breadth: [
    { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  ],
  // greyCapacity: [
  //   { required: true, message: '织布产能(H)不能为空', trigger: 'change' },
  //   { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  // ],
  // warpCapacity: [
  //   { required: true, message: '绒经产能(H)不能为空', trigger: 'change' },
  //   { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  // ],
  greyRotate: [
    { required: true, message: '绒经转速不能为空', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (!value || isNaN(value)) {
          callback(new Error('请输入数字'));
        } else if (value <= 0) {
          callback(new Error('数字必须大于0'));
        } else {
          callback();
        }
      },
      trigger: ['blur', 'change']
    },
    { validator: ruleValidate.validateDecimal, trigger: ['blur', 'change'] }
  ],
};

// 重置弹窗表单数据
function resetAddEditDialogForm() {
  addEditDialogForm.value = {
    id: undefined,
    materialId: undefined,
    equipmentGroupId: undefined,
    sampleLength: undefined,
    warpLength: undefined,
    warpWeight: undefined,
    warpPlatefulLength: undefined,
    weftDensity: undefined,
    shedding: undefined,
    breadth: undefined,
    greyCapacity: undefined,
    warpCapacity: undefined,
    greyRotate: undefined,
    remark: undefined
  };
  addEditDialogFormRef.value?.resetFields();
}

// 打样修改保存
function handleSaveSample() {
  addEditDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (addEditDialogForm.value.id) {
        // 修改打样
        console.log(addEditDialogForm.value);
        updateSample(addEditDialogForm.value).then(() => {
          modal.msgSuccess("修改打样成功");
          addEditDialogShow.value = false;
          useGetSampleList();
        })

      } else {
        // 添加打样
        console.log(addEditDialogForm.value);

        addSample(addEditDialogForm.value).then(() => {
          modal.msgSuccess("添加打样成功");
          addEditDialogShow.value = false;
          useGetSampleList();
        })
      }
    }
  });
}

// 打样新增修改取消
function cancelAddAndUpdateDialog() {
  resetAddEditDialogForm();
  addEditDialogShow.value = false;
}


</script>








