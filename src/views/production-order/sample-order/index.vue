<template>
  <div class="app-container">
    <!-- 打样工单查询表单 -->
    <el-form :model="sampleOrderQueryParams" ref="sampleOrderQueryForm" :inline="true" key="1">
      <el-form-item label="打样工单编码" prop="code">
        <el-input
            v-model="sampleOrderQueryParams.code"
            placeholder="请输入打样工单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleSampleOrderQuery"
        />
      </el-form-item>
      <el-form-item label="物料" prop="materialId">
        <el-select-v2
            v-model="sampleOrderQueryParams.materialId"
            filterable
            :options="materialSelect"
            style="width: 400px"
            clearable
            placeholder="请选择物料">
        </el-select-v2>
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleSampleOrderQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetSampleOrderQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddSampleOrder"
        >新增
        </el-button>
      </el-col>
    </el-row>

    <!-- 打样工单表格 -->
    <el-table v-loading="loading" :data="sampleOrderList" stripe border>
      <el-table-column label="编码" align="center" key="code" prop="code"/>
      <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="产品名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="毛高" align="center" key="pileHeight" prop="pileHeight"/>
      <el-table-column label="克重" align="center" key="gramWeight" prop="gramWeight"/>
      <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>
      <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
      <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
      <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
      <el-table-column label="纬密" align="center" key="weftDensity" prop="weftDensity"/>
      <el-table-column label="开口" align="center" key="opening" prop="opening"/>
      <el-table-column label="打样长度" align="center" key="sampleLength" prop="sampleLength"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="状态" align="center" key="status" prop="status">
        <template #default="scope">
          <el-tag
              v-if="scope.row.status === 0"
              class="ml-2"
              effect="light"
              type="info">
            未开始
          </el-tag>
          <el-tag
              v-else-if="scope.row.status === 1"
              class="ml-2"
              effect="light"
              type="">
            生产中
          </el-tag>
          <el-tag
              v-else-if="scope.row.status === 2"
              class="ml-2"
              effect="plain"
              type="warning">
            已完成
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" align="center" fixed="right" width="170px">
        <template #default="scope">
          <el-button
              :disabled="scope.row.status !== 0"
              link
              type="primary"
              @click="handleUpdateSampleOrder(scope.row)"
          >
            修改
          </el-button>
          <el-button
              :disabled="scope.row.status !== 0"
              link
              type="primary"
              @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleComplete(scope.row)"
          >
            完成
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="sampleOrderListTotal"
        v-model:page="sampleOrderQueryParams.pageNum"
        v-model:limit="sampleOrderQueryParams.pageSize"
        @pagination="getSampleOrderList"
    />

    <!-- 添加或修改打样工单对话框 -->
    <el-dialog :title="sampleOrderOperateTitle" v-model="sampleOrderOperateDialogOpen" width="800px" append-to-body
               draggable>
      <el-form ref="sampleOrderOperateRef" :model="sampleOrderOperateForm" :rules="sampleOrderOperateRules"
               label-width="110px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="物料" prop="materialId">
              <el-select-v2
                  v-model="sampleOrderOperateForm.materialId"
                  filterable
                  :options="materialSelect"
                  style="width: 90%"
                  @change="handleChange(sampleOrderOperateForm.materialId)"
                  clearable
                  placeholder="请选择物料">
              </el-select-v2>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位" prop="unitId">
              <el-select
                  v-model="sampleOrderOperateForm.unitId"
                  placeholder="请选择单位"
                  clearable
                  filterable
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
            <el-form-item label="规格型号" prop="specification">
              <el-input disabled v-model="sampleOrderOperateForm.specification" style="width: 90%" placeholder="请输入规格型号"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备类别" prop="equipmentCategoryId">
              <el-select
                  v-model="sampleOrderOperateForm.equipmentCategoryId"
                  placeholder="请选择设备类别"
                  clearable
                  filterable
                  disabled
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
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="毛高" prop="pileHeight">
              <el-input disabled v-model="sampleOrderOperateForm.pileHeight" style="width: 90%" placeholder="请输入毛高"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="克重" prop="gramWeight">
              <el-input disabled v-model="sampleOrderOperateForm.gramWeight" style="width: 90%" placeholder="请输入克重"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="彩条数" prop="colorBarNum">
              <el-input disabled v-model="sampleOrderOperateForm.colorBarNum" style="width: 90%" placeholder="请输入彩条数"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="坯布克重" prop="greyWeight">
              <el-input disabled v-model="sampleOrderOperateForm.greyWeight" style="width: 90%" placeholder="请输入坯布克重"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="条距" prop="barSpacing">
              <el-input disabled v-model="sampleOrderOperateForm.barSpacing" style="width: 90%" placeholder="请输入条距"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="幅宽" prop="breadth">
              <el-input-number v-model="sampleOrderOperateForm.breadth" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="纬密" prop="weftDensity">
              <el-input-number v-model="sampleOrderOperateForm.weftDensity" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开口" prop="opening">
              <el-input-number v-model="sampleOrderOperateForm.opening" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="打样长度" prop="sampleLength">
              <el-input-number v-model="sampleOrderOperateForm.sampleLength" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="sampleOrderOperateForm.remark" style="width: 96%" type="textarea"
                        placeholder="请输入内容"/>
            </el-form-item>
          </el-col>
        </el-row>


      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateSampleOrder">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateSampleOrder">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>


import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
import {
  addSampleOrder, completeSampleOrder,
  deleteSampleOrder,
  getSampleOrderList,
  updateSampleOrder
} from "@/api/production-order/sample-order.js";
import {getMaterialInfo, getMaterialSelect} from "@/api/factory/material/material.js";
import equipmentCategory from "@/views/factory/equipment/equipment-category/index.vue";
import {getEquipmentCategorySelect} from "@/api/factory/equipment-management/equipmentCategory.js";
import {delBom} from "@/api/factory/bom/bom.js";

export default {
  computed: {
    equipmentCategory() {
      return equipmentCategory
    }
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 打样工单查询参数
      sampleOrderQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        materialId: undefined,
      },
      // 打样工单列表
      sampleOrderList: undefined,
      // 打样工单列表总数
      sampleOrderListTotal: 0,

      // 计量单位下拉
      unitSelect: [],
      //物料下拉
      materialSelect: [],
      //设备类别下拉
      equipmentCategorySelect: [],
      //打样工单分组下拉
      sampleOrderGroupSelect: [],
      //存货类别下拉
      sampleOrderCategorySelect: [],
      sampleOrderOperateForm: {
        id: undefined,
        code: undefined,
        unitId: undefined,
        specification:undefined,
        pileHeight: undefined,
        gramWeight: undefined,
        equipmentCategoryId: undefined,
        colorBarNum: undefined,
        barSpacing: undefined,
        greyWeight: undefined,
        breadth: undefined,
        weftDensity: undefined,
        opening: undefined,
        sampleLength: undefined,
        remark: undefined
      },
      // packageSelect: [],
      sampleOrderOperateTitle: undefined,
      sampleOrderOperateDialogOpen: false,
      sampleOrderOperateRules: {
        code: [
          {
            required: true,
            message: '打样工单编码不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        materialId: [
          {
            required: true,
            message: '产品不能为空',
            trigger: 'blur'
          }
        ],
        unitId: [
          {
            required: true,
            message: '单位不能为空',
            trigger: 'blur'
          }
        ],
        sampleLength: [
          {
            required: true,
            message: '打样长度不能为空',
            trigger: 'blur'
          }
        ],
      },
    };
  },
  mounted() {
    this.getSampleOrderList();
    this.getUnitSelect();
    this.getMaterialSelect();
    this.getEquipmentCategorySelect();
  },
  methods: {
    // 获取打样工单列表
    getSampleOrderList() {
      getSampleOrderList(this.sampleOrderQueryParams).then(response => {
        this.sampleOrderList = response.data.list;
        this.sampleOrderListTotal = response.data.total;
        this.loading = false;
      })
    },

    //新增修改时物料变化时自动加载物料的其他属性
    handleChange(materialId){
      if(materialId == null || materialId == ""){
        this.sampleOrderOperateForm.equipmentCategoryId = undefined;
        this.sampleOrderOperateForm.specification = undefined;
        this.sampleOrderOperateForm.pileHeight = undefined;
        this.sampleOrderOperateForm.gramWeight = undefined;
        this.sampleOrderOperateForm.equipmentCategoryId = undefined;
        this.sampleOrderOperateForm.colorBarNum = undefined;
        this.sampleOrderOperateForm.barSpacing = undefined;
        this.sampleOrderOperateForm.greyWeight = undefined;
      }else{
        getMaterialInfo({id: materialId}).then(response => {
          this.sampleOrderOperateForm.equipmentCategoryId = response.data.equipmentCategoryId;
          this.sampleOrderOperateForm.specification = response.data.specification;
          this.sampleOrderOperateForm.pileHeight = response.data.pileHeight;
          this.sampleOrderOperateForm.gramWeight = response.data.gramWeight;
          this.sampleOrderOperateForm.equipmentCategoryId = response.data.equipmentCategoryId;
          this.sampleOrderOperateForm.colorBarNum = response.data.colorBarNum;
          this.sampleOrderOperateForm.barSpacing = response.data.barSpacing;
          this.sampleOrderOperateForm.greyWeight = response.data.greyWeight;
        })
      }

    },

    // 获取计量单位下拉
    getUnitSelect() {
      getBaseUnitSelect().then(response => {
        this.unitSelect = response.data;
      })
    },

    // 获取物料下拉
    getMaterialSelect() {
      getMaterialSelect().then(response => {
        response.data.forEach(material => {
          this.materialSelect.push({
            value: material.id,
            label: material.code + ' [' + material.name + ']'+ ' [' + material.specification + ']'
          })
        });
      })
    },

    //设备类别下拉
    getEquipmentCategorySelect() {
      getEquipmentCategorySelect().then(response => {
        this.equipmentCategorySelect = response.data;
      })
    },

    // 打样工单搜索事件
    handleSampleOrderQuery() {
      this.sampleOrderQueryParams.pageNum = 1;
      this.getSampleOrderList();
    },

    // 重置打样工单搜索表单
    resetSampleOrderQueryForm() {
      this.resetForm("sampleOrderQueryForm");
      this.getSampleOrderList();
    },

    resetSampleOrderOperateForm() {
      this.sampleOrderOperateForm = {
        id: undefined,
        code: undefined,
        unitId: undefined,
        specification:undefined,
        pileHeight: undefined,
        gramWeight: undefined,
        equipmentCategoryId: undefined,
        colorBarNum: undefined,
        barSpacing: undefined,
        greyWeight: undefined,
        breadth: undefined,
        weftDensity: undefined,
        opening: undefined,
        sampleLength: undefined,
        remark: undefined
      };
      this.resetForm('sampleOrderOperateRef');
    },

    handleAddSampleOrder() {
      this.resetSampleOrderOperateForm();
      this.sampleOrderOperateTitle = '添加打样工单';
      this.sampleOrderOperateDialogOpen = true;
    },

    cancelAddOrUpdateSampleOrder() {
      this.resetSampleOrderQueryForm();
      this.sampleOrderOperateDialogOpen = false;
    },

    addOrUpdateSampleOrder() {
      this.$refs['sampleOrderOperateRef'].validate(valid => {
        if (valid) {
          if (this.sampleOrderOperateForm.id) {
            // 修改打样工单
            updateSampleOrder(this.sampleOrderOperateForm).then(response => {
              this.$modal.msgSuccess("修改打样工单成功");
              this.sampleOrderOperateDialogOpen = false;
              this.getSampleOrderList();
            })
          } else {
            // 添加打样工单
            addSampleOrder(this.sampleOrderOperateForm).then(response => {
              this.$modal.msgSuccess("添加打样工单成功");
              this.sampleOrderOperateDialogOpen = false;
              this.getSampleOrderList();
            })
          }
        }
      })
    },

    handleUpdateSampleOrder(row) {
      this.resetSampleOrderOperateForm();
      this.sampleOrderOperateTitle = '修改打样工单';
      this.sampleOrderOperateForm = row;
      this.sampleOrderOperateDialogOpen = true;
    },

    handleDelete(row){
      this.$modal.confirm('是否删除编号为"' + row.code + '"的数据项？').then(function() {
        return deleteSampleOrder(row.id);
      }).then(() => {
        this.getSampleOrderList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },

    //手动完成
    handleComplete(row){
      completeSampleOrder(row).then(response => {
        this.$modal.msgSuccess("手动完成成功");
        this.getSampleOrderList();
      })
    }
  }
}
</script>
