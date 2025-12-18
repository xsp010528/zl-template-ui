<template>
    <div class="app-container">

      <!-- 设备组查询表单 -->
      <el-form :model="queryParams" ref="queryForm" :inline="true" key="1">
        <el-form-item label="设备组编码" prop="code">
          <el-input
              v-model="queryParams.code"
              placeholder="请输入设备组编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item label="设备组名称" prop="name">
          <el-input
              v-model="queryParams.name"
              placeholder="请输入设备组名称"
              clearable
              style="width: 190px"
              @keyup.enter="handleQuery"
          />
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddEquipmentGroup"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 设备组表格 -->
      <el-table v-loading="loading" :data="equipmentGroupList" stripe border>
        <el-table-column label="设备组编码" align="center" key="code" prop="code"/>
        <el-table-column label="设备组名称" align="center" key="name" prop="name"/>
        <el-table-column label="设备类别名称" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
        <el-table-column label="材质名称" align="center" key="fabricName" prop="fabricName"/>
        <el-table-column label="毛高下限" align="center" key="pileHeightMin" prop="pileHeightMin"/>
        <el-table-column label="毛高上限" align="center" key="pileHeightMax" prop="pileHeightMax"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewEquipmentGroup(scope.row)">
              查看
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleUpdateEquipmentGroup(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteEquipmentGroup(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="equipmentGroupListTotal"
          v-model:page="queryParams.pageNum"
          v-model:limit="queryParams.pageSize"
          @pagination="getEquipmentGroupList"
      />

      <!-- 设备组操作对话框 -->
      <el-dialog :title="operateDialogTitle" v-model="operateDialogOpen" width="1000px" append-to-body
                 draggable>
        <el-form ref="operateRef" :model="operateForm" :rules="operateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="设备组编码" prop="code">
                <el-input :disabled="operateForm.id !== undefined" v-model="operateForm.code"
                          style="width: 90%"
                          placeholder="请输入设备组编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="设备组名称" prop="name">
                <el-input v-model="operateForm.name" style="width: 90%" placeholder="请输入设备组名称"/>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="设备类别" prop="equipmentCategoryId">
                <el-select-v2
                    v-model="operateForm.equipmentCategoryId"
                    filterable
                    :options="equipmentCategoryList"
                    style="width: 90%"
                    @change="handleChangeEquipmentCategory"
                    clearable
                    placeholder="请选择设备类别">
                </el-select-v2>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="材质" prop="fabricId">
                <el-select-v2
                    v-model="operateForm.fabricId"
                    filterable
                    :options="fabricList"
                    style="width: 90%"
                    clearable
                    placeholder="请选择材质">
                </el-select-v2>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="毛高下限" prop="pileHeightMin">
                <el-input v-model="operateForm.pileHeightMin"
                          style="width: 90%"
                          placeholder="请输入毛高下限"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="毛高上限" prop="pileHeightMax">
                <el-input v-model="operateForm.pileHeightMax"
                          style="width: 90%"
                          placeholder="请输入毛高上限"/>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="operateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">设备</el-divider>
        <el-button
            type="primary"
            plain
            icon="Plus"
            style="margin-bottom: 20px"
            @click="handleAddEquipment"
        >新增
        </el-button>
        <el-table :data="operateForm.equipmentList" fit stripe border>
          <el-table-column label="设备" align="center" key="equipmentId" prop="equipmentId">
            <template #default="scope">
              <el-select
                  v-model="scope.row.equipmentId"
                  placeholder="请选择设备"
                  clearable
                  filterable
              >
                <el-option
                    v-for="item in equipmentSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleDeleteEquipment(scope.row)">
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateEquipmentGroup">取 消</el-button>
            <el-button type="primary" @click="addAndUpdateEquipmentGroup">确 定</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 查看设备组对话框 -->
      <el-dialog title="查看设备组" v-model="viewDialogOpen" width="1000px" append-to-body draggable>
        <el-form ref="viewRef" :model="viewForm" :rules="operateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="设备组编码" prop="code">
                <el-input disabled v-model="viewForm.code" style="width: 90%"
                          placeholder="请输入设备组编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="设备组名称" prop="name">
                <el-input disabled v-model="viewForm.name" style="width: 90%" placeholder="请输入设备组名称"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input disabled v-model="viewForm.remark" style="width: 90%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
<!--        <el-divider content-position="center">设备</el-divider>-->
        <el-table :data="viewForm.equipmentList" fit stripe border>
          <el-table-column label="设备" align="center" key="equipmentId" prop="equipmentId">
            <template #default="scope">
              <el-select
                  v-model="scope.row.equipmentId"
                  placeholder="请选择设备"
                  clearable
                  filterable
                  disabled
              >
                <el-option
                    v-for="item in equipmentSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </template>
          </el-table-column>

        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewEquipmentGroup">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>
import {addEquipmentGroup, deleteEquipmentGroup, getEquipmentGroupList, getEquipmentGroupDetailList, updateEquipmentGroup} from "@/api/factory/equipment-management/equipmentGroup.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {
  getEquipmentCategorySelect
} from "@/api/factory/equipment-management/equipmentCategory.js";
import _ from "lodash-es";
import {getFabricSelect} from "@/api/factory/material/fabric.js";
import * as ruleValidate from "@/common/input-rule-verify.js";
import {validateInteger} from "@/common/input-rule-verify.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 设备组查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined
      },
      // 设备组列表
      equipmentGroupList: undefined,
      // 设备类别
      equipmentCategoryList: [],
      // 材质
      fabricList: [],
      // 设备组列表总数
      equipmentGroupListTotal: 0,
      // 设备组操作对话框打开标志
      operateDialogOpen: false,
      operateDialogTitle: undefined,
      // 设备组操作表单
      operateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        equipmentCategoryId: undefined,
        fabricId: undefined,
        pileHeightMin: undefined,
        pileHeightMax: undefined,
        remark: undefined,
        equipmentList: []
      },
      // 设备组操作校验规则
      operateRules: {
        code: [
          {
            required: true,
            message: '设备组编码不能为空',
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
            message: '设备组名称不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        equipmentCategoryId: [
          { required: true, message: '设备组类别不能为空', trigger: 'blur' }
        ],
        fabricId: [
          { required: true, message: '材质不能为空', trigger: 'blur' }
        ],
        pileHeightMin: [
          { required: true, message: '毛高下限不能为空', trigger: 'blur' },
          { validator: ruleValidate.validateInteger, trigger: ['blur', 'change'] }
        ],
        pileHeightMax: [
          { required: false, message: '毛高上限不能为空', trigger: 'blur' },
          { validator: ruleValidate.validateInteger, trigger: ['blur', 'change'] }
        ]
      },
      equipmentSelect: [],
      viewDialogOpen: false,
      viewForm: {
        code: undefined,
        name: undefined,
        remark: undefined,
        equipmentList: []
      },
    };
  },
  mounted() {
    this.getEquipmentGroupList();
    this.getEquipmentSelect();
    this.getEquipmentCategorySelect();
    this.getFabricSelect();
  },
  methods: {
    handleChangeEquipmentCategory(newVal) {
      const equipmentCategory = _.find(this.equipmentCategoryList, o => o.value === newVal);
      if (equipmentCategory.code === 'PJ') {
        // 动态设置 pileHeightMax 为必填
        this.operateRules.pileHeightMax[0].required = true;
        this.operateRules.pileHeightMax[0].message = '毛高上限不能为空';
      } else {
        // 动态设置 pileHeightMax 为非必填
        this.operateRules.pileHeightMax[0].required = false;
        this.operateRules.pileHeightMax[0].message = '毛高上限可为空';
      }
      // 手动清除 pileHeightMax 字段的校验状态
      this.$refs.operateRef.clearValidate('pileHeightMax');
    },
    // 获取材质列表
    getFabricSelect() {
      getFabricSelect().then(response => {
        _.forEach(response.data, item => {
          this.fabricList.push({
            value: item.id,
            label: `${item.code} [${item.name}]`,
          })
        })
      })
    },

    // 获取设备组列表
    getEquipmentCategorySelect() {
      getEquipmentCategorySelect().then(response => {
        _.forEach(response.data, item => {
          this.equipmentCategoryList.push({
            value: item.id,
            label: `${item.code} [${item.name}]`,
            code: item.code,
            name: item.name
          })
        })
      })
    },

    // 获取设备组列表
    getEquipmentGroupList() {
      getEquipmentGroupList(this.queryParams).then(response => {
        this.equipmentGroupList = response.data.list;
        this.equipmentGroupListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 获取设备下拉
    getEquipmentSelect() {
      getEquipmentSelect().then(response => {
        this.equipmentSelect = response.data;
      })
    },

    // 设备组搜索事件
    handleQuery() {
      this.queryParams.pageNum = 1;
      this.getEquipmentGroupList();
    },

    // 重置设备组搜索表单
    resetQueryForm() {
      this.resetForm("queryForm");
      this.getEquipmentGroupList();
    },

    // 重置设备组添加表单
    resetEquipmentGroupOperateForm() {
      this.operateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        equipmentCategoryId: undefined,
        fabricId: undefined,
        pileHeightMin: undefined,
        pileHeightMax: undefined,
        remark: undefined,
        equipmentList: []
      }
      this.resetForm('operateRef');
    },

    // 重置设备组查看表单
    resetEquipmentGroupViewForm() {
      this.viewForm = {
        code: undefined,
        name: undefined,
        remark: undefined,
        equipmentList: []
      };
      this.resetForm('viewRef');
    },

    // 添加设备组按钮
    handleAddEquipmentGroup() {
      this.resetEquipmentGroupOperateForm();
      this.operateDialogOpen = true;
      this.operateDialogTitle = '添加设备组'
    },

    // 修改设备组按钮
    handleUpdateEquipmentGroup(row) {
      this.resetEquipmentGroupOperateForm();
      getEquipmentGroupDetailList(row.id).then(response => {
        let equipmentList = [];
        for (let i = 0; i < response.data.length; i++) {
          equipmentList.push({
            index: i,
            ...response.data[i]
          })
        }
        this.operateForm = {
          id: row.id,
          code: row.code,
          name: row.name,
          equipmentCategoryId: row.equipmentCategoryId,
          fabricId: row.fabricId,
          pileHeightMin: row.pileHeightMin,
          pileHeightMax: row.pileHeightMax,
          remark: row.remark,
          equipmentList: equipmentList
        }
        this.operateDialogOpen = true;
        this.operateDialogTitle = '修改设备组'
      });
    },

    // 设备组操作对话框确认按钮-添加或更新设备组
    addAndUpdateEquipmentGroup() {
      this.$refs['operateRef'].validate(valid => {
        if (valid) {
          if (this.operateForm.equipmentList.length === 0) {
            this.$modal.msgError("请选择设备！");
            return;
          }
          if (this.operateForm.id) {
            updateEquipmentGroup(this.operateForm).then(response => {
              this.$modal.msgSuccess("修改设备组成功");
              this.operateDialogOpen = false;
              this.getEquipmentGroupList();
            })
          } else {
            // 添加设备组
            addEquipmentGroup(this.operateForm).then(response => {
              this.$modal.msgSuccess("添加设备组成功");
              this.operateDialogOpen = false;
              this.getEquipmentGroupList();
            })
          }
        }
      })
    },

    // 设备组添加对话框取消按钮
    cancelAddAndUpdateEquipmentGroup() {
      this.resetEquipmentGroupOperateForm();
      this.operateDialogOpen = false;
    },

    // 添加设备
    handleAddEquipment() {
      this.operateForm.equipmentList.push({
        index: this.operateForm.equipmentList.length
      })
    },

    // 移除设备组明细
    handleDeleteEquipment(row) {
      console.log(row)
      // delete this.operateForm.equipmentList[row.index];
      this.operateForm.equipmentList.splice(row.index, 1);
    },

    // 查看设备组按钮
    handleViewEquipmentGroup(row) {
      this.resetEquipmentGroupViewForm();
      getEquipmentGroupDetailList(row.id).then(response => {
          this.viewForm = {
            code: row.code,
            name: row.name,
            remark: row.remark,
            equipmentList: response.data
          };
          this.viewDialogOpen = true;
      })
    },

    // 取消查看设备组
    cancelViewEquipmentGroup() {
      this.resetEquipmentGroupViewForm();
      this.viewDialogOpen = false;
    },

    // 删除设备组
    handleDeleteEquipmentGroup(row) {
      this.$modal.confirm('是否确认删除该设备组？').then(function () {
        return deleteEquipmentGroup(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除设备组成功");
        this.getEquipmentGroupList();
      })
    },

  }
}
  </script>
