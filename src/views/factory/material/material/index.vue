<template>
  <div class="app-container">
    <!-- 物料查询表单 -->
    <el-form :model="materialQueryParams" ref="materialQueryForm" :inline="true" key="1">
      <el-form-item label="物料编码" prop="code">
        <el-input
            v-model="materialQueryParams.code"
            placeholder="请输入物料编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleMaterialQuery"
        />
      </el-form-item>
      <el-form-item label="物料名称" prop="name">
        <el-input
            v-model="materialQueryParams.name"
            placeholder="请输入物料名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleMaterialQuery"
        />
      </el-form-item>
      <el-form-item label="物料规格" prop="specification">
        <el-input
            v-model="materialQueryParams.specification"
            placeholder="请输入物料规格"
            clearable
            style="width: 190px"
            @keyup.enter="handleMaterialQuery"
        />
      </el-form-item>
<!--      <el-form-item label="材质" prop="fabricId">-->
<!--        <el-select-->
<!--            v-model="materialQueryParams.fabricId"-->
<!--            placeholder="请选择材质"-->
<!--            clearable-->
<!--            filterable-->
<!--            style="width: 190px"-->
<!--        >-->
<!--          <el-option-->
<!--              v-for="item in fabricSelect"-->
<!--              :key="item.id"-->
<!--              :label="item.name"-->
<!--              :value="item.id"-->
<!--          />-->
<!--        </el-select>-->
<!--      </el-form-item>-->
      <el-form-item label="存货类别" prop="materialCategoryId">
        <el-select
            v-model="materialQueryParams.materialCategoryId"
            placeholder="请选择存货类别"
            clearable
            filterable
            style="width: 190px"
        >
          <el-option
              v-for="item in materialCategorySelect"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="物料分组" prop="materialGroupId">
        <el-select
            v-model="materialQueryParams.materialGroupId"
            placeholder="请选择物料分组"
            clearable
            filterable
            style="width: 190px"
        >
          <el-option
              v-for="item in materialGroupSelect"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          />
        </el-select>
      </el-form-item>

      <!-- <el-form-item label="计量单位" prop="measuringUnitId">
        <el-select
            v-model="materialQueryParams.measuringUnitId"
            placeholder="请选择计量单位"
            clearable
            filterable
        >
          <el-option
              v-for="item in measuringUnitSelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>
      </el-form-item> -->
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleMaterialQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetMaterialQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddMaterial"
        >新增
        </el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>

    <!-- 物料表格 -->
    <el-table v-loading="loading" :data="materialList" stripe border>
      <el-table-column label="物料编码" align="center" key="code" prop="code"/>
      <el-table-column label="物料名称" align="center" key="name" prop="name"/>
      <!--      <el-table-column label="存货类别编码" align="center" key="materialCategoryCode" prop="materialCategoryCode"/>-->
      <el-table-column label="存货类别名称" align="center" key="materialCategoryName" prop="materialCategoryName"/>
      <el-table-column label="物料分组名称" align="center" key="materialGroupName" prop="materialGroupName"/>
      <el-table-column label="计量单位名称" align="center" key="baseUnitName" prop="baseUnitName"/>
      <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="毛高" align="center" key="pileHeight" prop="pileHeight"/>
      <el-table-column label="克重" align="center" key="gramWeight" prop="gramWeight"/>
      <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>

      <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
      <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
      <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp"/>
      <el-table-column label="烫光" align="center" key="lustring" prop="lustring"/>
      <el-table-column label="刷毛" align="center" key="brushing" prop="brushing"/>
      <el-table-column label="材质" align="center" key="fabric" prop="fabric"/>
      <el-table-column label="根数" align="center" key="yarnNum" prop="yarnNum"/>
      <el-table-column label="纱线线径" align="center" key="lineDiamName" prop="lineDiamName">
      </el-table-column>
      <el-table-column label="工艺编码" align="center" key="routeCode" prop="routeCode"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateMaterial(scope.row)"
          >
            修改
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="materialListTotal"
        v-model:page="materialQueryParams.pageNum"
        v-model:limit="materialQueryParams.pageSize"
        @pagination="getMaterialList"
    />

    <!-- 添加或修改物料对话框 -->
    <el-dialog :title="materialOperateTitle" v-model="materialOperateDialogOpen" width="800px" append-to-body
               draggable>
      <el-form ref="materialOperateRef" :model="materialOperateForm" :rules="materialOperateRules"
               label-width="110px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="物料编码" prop="code">
              <el-input :disabled="materialOperateForm.id !== undefined" v-model="materialOperateForm.code"
                        style="width: 90%" placeholder="请输入物料编码"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="物料名称" prop="name">
              <el-input v-model="materialOperateForm.name" style="width: 90%" placeholder="请输入物料名称"/>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="计量单位" prop="baseUnitId">
              <el-select
                  v-model="materialOperateForm.baseUnitId"
                  placeholder="请选择计量单位"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in baseUnitSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="存货类别" prop="materialCategoryId">
              <el-select
                  v-model="materialOperateForm.materialCategoryId"
                  placeholder="请选择存货类别"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in materialCategorySelect"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="物料分组" prop="materialGroupId">
              <el-select
                  v-model="materialOperateForm.materialGroupId"
                  placeholder="请选择物料分组"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in materialGroupSelect"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备类别" prop="equipmentCategoryId">
              <el-select
                  v-model="materialOperateForm.equipmentCategoryId"
                  placeholder="请选择设备类别"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in equipmentCategorySelect"
                    :key="item.id"
                    :label="item.name + '[' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="规格型号" prop="specification">
              <el-input v-model="materialOperateForm.specification" style="width: 90%" placeholder="请输入物料规格"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="毛高" prop="pileHeight">
              <el-input v-model="materialOperateForm.pileHeight" style="width: 90%" placeholder="请输入毛高"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="克重" prop="gramWeight">
              <el-input v-model="materialOperateForm.gramWeight" style="width: 90%" placeholder="请输入克重"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="彩条数" prop="colorBarNum">
              <el-input-number v-model="materialOperateForm.colorBarNum" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="条距" prop="barSpacing">
              <el-input-number v-model="materialOperateForm.barSpacing" style="width: 90%" :precision="4" ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="坯布克重" prop="greyWeight">
              <el-input-number v-model="materialOperateForm.greyWeight" style="width: 90%" :precision="4"></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="定型温度" prop="shapingTemp">
              <el-input-number v-model="materialOperateForm.shapingTemp" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="烫光" prop="lustring">
              <el-input v-model="materialOperateForm.lustring" style="width: 90%" placeholder="请输入烫光"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="刷毛" prop="brushing">
              <el-input v-model="materialOperateForm.brushing" style="width: 90%" placeholder="请输入刷毛"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="材质" prop="fabricId">
              <el-select
                  v-model="materialOperateForm.fabricId"
                  placeholder="请选择材质"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in fabricSelect"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="线径" prop="lineDiam">
              <!--          <el-input v-model="materialOperateForm.lineDiam" style="width: 90%" placeholder="请输入材质"/>-->
              <el-select
                  v-model="materialOperateForm.lineDiam"
                  placeholder="请选择线径"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in lineDiamSelect"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="根数" prop="yarnNum">
              <el-input-number v-model="materialOperateForm.yarnNum" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="工艺" prop="routeId">
              <el-select
                  v-model="materialOperateForm.routeId"
                  placeholder="请选择工艺"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in routeSelect"
                    :key="item.id"
                    :label="item.name + '[' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>



        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="materialOperateForm.remark" style="width: 96%" type="textarea"
                        placeholder="请输入内容"/>
            </el-form-item>
          </el-col>
        </el-row>


      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateMaterial">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateMaterial">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>

import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
import {addMaterial, getMaterialList, updateMaterial} from "@/api/factory/material/material.js";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
import {getMaterialCategorySelect} from "@/api/factory/material/materialCategory.js";
import {getFabricSelect} from "@/api/factory/material/fabric.js";
import {getMaterialGroupSelect} from "@/api/factory/material/materialGroup.js";
import {getRouteSelect} from "@/api/factory/technique/route.js";
import {getEquipmentCategorySelect} from "@/api/factory/equipment-management/equipmentCategory.js";
import {getLineDiamSelect} from "@/api/factory/line-diam/line-diam.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 物料查询参数
      materialQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
        specification: undefined,
        materialCategoryId: undefined,
        materialGroupId: undefined,
        fabricId: undefined
        // measuringUnitId: undefined
      },
      // 物料列表
      materialList: undefined,
      // 物料列表总数
      materialListTotal: 0,
      // 计量单位下拉
      baseUnitSelect: [],
      //物料分组下拉
      materialGroupSelect: [],
      //存货类别下拉
      materialCategorySelect: [],
      materialOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        materialCategoryId: undefined,
        baseUnitId: undefined,
        materialGroupId: undefined,
        specification:undefined,
        pileHeight: undefined,
        gramWeight: undefined,
        fabricId: undefined,
        routeId: undefined,
        equipmentCategoryId: undefined,
        lineDiam: undefined,
        colorBarNum: undefined,
        yarnNum: undefined,
        barSpacing: undefined,
        greyWeight: undefined,
        shapingTemp: undefined,
        lustring: undefined,
        brushing: undefined,
        remark: undefined
      },
      // packageSelect: [],
      materialOperateTitle: undefined,
      materialOperateDialogOpen: false,
      materialOperateRules: {
        code: [
          {
            required: true,
            message: '物料编码不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        name: [
          {
            required: true,
            message: '物料名称不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        materialCategoryId: [
          {
            required: true,
            message: '存货类别不能为空',
            trigger: 'blur'
          }
        ],
        baseUnitId: [
          {
            required: true,
            message: '物料单位不能为空',
            trigger: 'blur'
          }
        ],
        materialGroupId: [
          {
            required: true,
            message: '物料分组不能为空',
            trigger: 'blur'
          }
        ],
        // barSpacing: [
        //   {
        //     required: true,
        //     message: '条距不能为空',
        //     trigger: 'blur'
        //   }
        // ],
        // greyWeight: [
        //   {
        //     required: true,
        //     message: '坯布克重不能为空',
        //     trigger: 'blur'
        //   }
        // ],
      },
      //线径
      lineDiamSelect: [],
      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,
      fabricSelect: [],
      routeSelect: [],
      equipmentCategorySelect: []
    };
  },
  mounted() {
    this.getLineDiamSelect();
    this.getMaterialList();
    this.getBaseUnitSelect();
    this.getMaterialGroupSelect();
    this.getMaterialCategorySelect();
    this.getFabricSelect();
    this.getRouteSelect();
    this.getEquipmentCategorySelect();
  },
  methods: {

    // 获取物料线径
    async getLineDiamSelect() {
      const result = await getLineDiamSelect();
      this.lineDiamSelect = result.data;
    },

    // 获取物料列表
    getMaterialList() {
      getMaterialList(this.materialQueryParams).then(response => {
        this.materialList = response.data.list;
        this.materialListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("MATERIAL").then(response => {
        if(response.data.status == 0){
          this.statusName = "未同步";
        }else if(response.data.status == 1){
          this.statusName = "同步中";
        }else{
          this.statusName = "同步完成";
        }
        this.lastSyncTime = response.data.lastSyncTime;
      })
    },



    // 获取计量单位下拉
    getBaseUnitSelect() {
      getBaseUnitSelect().then(response => {
        this.baseUnitSelect = response.data;
      })
    },

    // 获取存货类别下拉
    getMaterialCategorySelect() {
      getMaterialCategorySelect().then(response => {
        this.materialCategorySelect = response.data;
      })
    },

    getFabricSelect() {
      getFabricSelect().then(response => {
        this.fabricSelect = response.data;
      })
    },

    getRouteSelect() {
      getRouteSelect().then(response => {
        this.routeSelect = response.data;
      })
    },

    // 获取物料分组下拉
    getMaterialGroupSelect() {
      getMaterialGroupSelect().then(response => {
        this.materialGroupSelect = response.data;
      })
    },

    getEquipmentCategorySelect() {
      getEquipmentCategorySelect().then(response => {
        this.equipmentCategorySelect = response.data;
      })
    },

    // 物料搜索事件
    handleMaterialQuery() {
      this.materialQueryParams.pageNum = 1;
      this.getMaterialList();
    },

    // 重置物料搜索表单
    resetMaterialQueryForm() {
      this.resetForm("materialQueryForm");
      this.getMaterialList();
    },

    resetMaterialOperateForm() {
      this.materialOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        specification: undefined,
        materialCategoryId: undefined,
        baseUnitId: undefined,
        materialGroupId: undefined,
        pileHeight: undefined,
        gramWeight: undefined,
        fabricId: undefined,
        routeId: undefined,
        equipmentCategoryId: undefined,
        lineDiam: undefined,
        colorBarNum: undefined,
        yarnNum: undefined,
        barSpacing: undefined,
        greyWeight: undefined,
        shapingTemp: undefined,
        lustring: undefined,
        brushing: undefined,
        remark: undefined
      };
      this.resetForm('materialOperateRef');
    },

    handleAddMaterial() {
      this.resetMaterialOperateForm();
      this.materialOperateTitle = '添加物料';
      this.materialOperateDialogOpen = true;
    },

    cancelAddOrUpdateMaterial() {
      this.resetMaterialQueryForm();
      this.materialOperateDialogOpen = false;
    },

    addOrUpdateMaterial() {
      this.$refs['materialOperateRef'].validate(valid => {
        if (valid) {
          if (this.materialOperateForm.id) {
            // 修改物料
            updateMaterial(this.materialOperateForm).then(response => {
              this.$modal.msgSuccess("修改物料成功");
              this.materialOperateDialogOpen = false;
              this.getMaterialList();
            })
          } else {
            // 添加物料
            addMaterial(this.materialOperateForm).then(response => {
              this.$modal.msgSuccess("添加物料成功");
              this.materialOperateDialogOpen = false;
              this.getMaterialList();
            })
          }
        }
      })
    },

    handleUpdateMaterial(row) {
      this.resetMaterialOperateForm();
      this.materialOperateTitle = '修改物料';
      this.materialOperateForm = row;
      this.materialOperateDialogOpen = true;
    }
  }
}
</script>
