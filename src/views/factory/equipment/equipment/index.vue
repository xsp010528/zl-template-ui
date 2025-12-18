<template>
    <div class="app-container">

      <!-- 设备查询表单 -->
      <el-form :model="equipmentQueryParams" ref="equipmentQueryForm" :inline="true" label-width="80px" key="1">
        <el-form-item label="机台设备编码" prop="code" label-width="100px" >
          <el-input
              v-model="equipmentQueryParams.code"
              placeholder="请输入机台设备编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleEquipmentQuery"
          />
        </el-form-item>
        <el-form-item label="机台设备名称" prop="name" label-width="100px" >
          <el-input
              v-model="equipmentQueryParams.name"
              placeholder="请输入机台设备名称"
              clearable
              style="width: 190px"
              @keyup.enter="handleEquipmentQuery"
          />
        </el-form-item>
        <el-form-item label="设备类别" prop="equipmentCategoryId">
          <el-select
              v-model="equipmentQueryParams.equipmentCategoryId"
              placeholder="请选择设备类别"
              clearable
              filterable
          >
            <el-option
                v-for="item in equipmentCategorySelect"
                :key="item.id"
                :label="item.code + ' [' + item.name + ']'"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="设备状态" prop="status">
          <el-select
              v-model="equipmentQueryParams.status"
              placeholder="请选择设备状态"
              clearable
          >
            <el-option
                v-for="item in equipmentStatusOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleEquipmentQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetEquipmentQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddEquipment"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 设备表格 -->
      <el-table v-loading="loading" :data="equipmentList" stripe border>
        <el-table-column label="机台设备编码" align="center" key="code" prop="code"/>
        <el-table-column label="机台设备名称" align="center" key="name" prop="name"/>
        <el-table-column label="机台设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
        <el-table-column label="下次维保时间" align="center" key="testNextDate" prop="testNextDate"/>
<!--        <el-table-column label="机台设备状态" align="center" key="status" prop="status">-->
<!--          <template #default="scope">-->
<!--            <el-tag class="ml-2" type="danger"-->
<!--            v-if="scope.row.status === 0"-->
<!--            >禁用</el-tag>-->
<!--             <el-tag class="ml-2" type="success" v-if="scope.row.status === 1">启用</el-tag>-->
<!--          </template>-->
<!--        </el-table-column>-->
        <el-table-column label="设备状态" align="center" key="status" prop="status">
          <template #default="scope">
            <el-switch
                v-model="scope.row.status"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
                :active-value="1"
                :inactive-value="0"
                @change="handlePatchEquipmentStatus(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleUpdateEquipment(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteEquipment(scope.row)"
            >
              删除
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleGenerateMaintenancePlan(scope.row)"
            >
              生成保养计划
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="equipmentListTotal"
          v-model:page="equipmentQueryParams.pageNum"
          v-model:limit="equipmentQueryParams.pageSize"
          @pagination="getEquipmentList"
      />

      <!-- 添加或修改设备配置对话框 -->
      <el-dialog :title="equipmentOperateTitle" v-model="equipmentOperateDialogOpen" width="500px" append-to-body
                 draggable>
        <el-form ref="equipmentOperateRef" :model="equipmentOperateForm" :rules="equipmentOperateRules"
                 label-width="120px">
          <el-form-item label="机台设备编码" prop="code">
            <el-input :disabled="equipmentOperateForm.id !== undefined" v-model="equipmentOperateForm.code"
                      style="width: 90%" placeholder="请输入设备编码"/>
          </el-form-item>
          <el-form-item label="机台设备名称" prop="name">
            <el-input v-model="equipmentOperateForm.name" style="width: 90%" placeholder="请输入设备名称"/>
          </el-form-item>
          <el-form-item label="设备类别" prop="type">
            <el-select
                v-model="equipmentOperateForm.equipmentCategoryId"
                placeholder="请选择设备类别"
                clearable
                filterable
            >
              <el-option
                  v-for="item in equipmentCategorySelect"
                  :key="item.id"
                  :label="item.code + ' [' + item.name + ']'"
                  :value="item.id"
              />
            </el-select>
        </el-form-item>
<!--          <el-form-item label="机台设备状态" prop="status">-->
<!--            <el-radio-group v-model="equipmentOperateForm.status">-->
<!--              <el-radio :label="0">禁用</el-radio>-->
<!--              <el-radio :label="1">启用</el-radio>-->
<!--            </el-radio-group>-->
<!--          </el-form-item>-->
          <el-form-item label="备注" prop="remark">
            <el-input v-model="equipmentOperateForm.remark" style="width: 90%" type="textarea"
                      placeholder="请输入内容"/>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddOrUpdateEquipment">取 消</el-button>
            <el-button type="primary" @click="addOrUpdateEquipment">确 定</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>
  import {
    addEquipment,
    updateEquipment,
    getEquipmentList, deleteEquipment, updateEquipmentStatus
  } from '@/api/factory/equipment-management/equipment.js';
  import {getEquipmentCategorySelect} from "@/api/factory/equipment-management/equipmentCategory.js";
  import {generateMaintenancePlan} from "@/api/factory/equipment-management/maintenancePlan.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 设备查询参数
        equipmentQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          name: undefined,
          equipmentCategoryId: undefined
        },
        // 设备列表
        equipmentList: undefined,
        // 设备列表总数
        equipmentListTotal: 0,
        // 设备操作
        equipmentOperateTitle: undefined,
        // 设备操作对话框打开标志
        equipmentOperateDialogOpen: false,
        // 设备操作表单
        equipmentOperateForm: {
          id: undefined,
          code: undefined,
          name: undefined,
          status: undefined,
          equipmentCategoryId: undefined,
          remark: undefined
        },
        equipmentStatusOptions: [
          {
            label: '启用',
            value: 1
          },
          {
            label: '禁用',
            value: 0
          }
        ],

        // 设备操作校验规则
        equipmentOperateRules: {
          code: [
            {
              required: true,
              message: '设备编码不能为空',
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
              message: '设备名称不能为空',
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
            {
              required: true,
              message: '设备类别不能为空',
              trigger: 'blur'
            }
          ]

        },
        equipmentCategorySelect: [],
      };
    },
    mounted() {
      this.getEquipmentList();
      this.getEquipmentCategorySelect();

    },
    methods: {
      // 获取设备列表
      getEquipmentList() {
        getEquipmentList(this.equipmentQueryParams).then(response => {
          this.equipmentList = response.data.list;
          this.equipmentListTotal = response.data.total;
          this.loading = false;
        })
      },

      getEquipmentCategorySelect(){
        getEquipmentCategorySelect().then(response => {
          this.equipmentCategorySelect = response.data;
        })
      },

      // 设备搜索事件
      handleEquipmentQuery() {
        this.equipmentQueryParams.pageNum = 1;
        this.getEquipmentList();
      },

      // 重置设备搜索表单
      resetEquipmentQueryForm() {
        this.resetForm("equipmentQueryForm");
        this.getEquipmentList();
      },

      // 重置设备操作表单
      resetEquipmentOperateForm() {
        this.equipmentOperateForm = {
          id: undefined,
          code: undefined,
          name: undefined,
          type: undefined,
          status: undefined,
          remark: undefined
        }
        this.resetForm('equipmentOperateRef');
      },

      // 添加设备按钮
      handleAddEquipment() {
        this.resetEquipmentOperateForm();
        this.equipmentOperateTitle = '添加设备';
        this.equipmentOperateDialogOpen = true;
        this.equipmentOperateForm.status = 1;
      },

      // 修改设备按钮
      handleUpdateEquipment(row) {
        this.resetEquipmentOperateForm();
        this.equipmentOperateTitle = '修改设备';
        this.equipmentOperateForm = row;
        console.log("this.equipmentOperateForm",this.equipmentOperateForm)
        this.equipmentOperateDialogOpen = true;
      },

      // 设备操作对话框确认按钮-添加或更新设备
      addOrUpdateEquipment() {
        this.$refs['equipmentOperateRef'].validate(valid => {
          if (valid) {
            if (this.equipmentOperateForm.id) {
              // 修改设备信息
              updateEquipment(this.equipmentOperateForm).then(response => {
                this.$modal.msgSuccess("修改设备成功");
                this.equipmentOperateDialogOpen = false;
                this.getEquipmentList();
              })
            } else {
              // 添加设备
              addEquipment(this.equipmentOperateForm).then(response => {
                this.$modal.msgSuccess("添加设备成功");
                this.equipmentOperateDialogOpen = false;
                this.getEquipmentList();
              })
            }
          }
        })
      },

      // 设备操作对话框取消按钮
      cancelAddOrUpdateEquipment() {
        this.resetEquipmentOperateForm();
        this.equipmentOperateDialogOpen = false;
        this.getEquipmentList();
      },

      // 删除
      handleDeleteEquipment(row) {
        this.$modal.confirm('是否确认删除该机台设备？').then(function () {
          return deleteEquipment(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除机台设备成功");
          this.getEquipmentList();
        })
      },
      handlePatchEquipmentStatus(row) {
        updateEquipmentStatus({id: row.id, status: row.status}).then(response => {
          this.$modal.msgSuccess("更新设备状态成功");
          this.getEquipmentList();
        })
      },

      handleGenerateMaintenancePlan(row){
        generateMaintenancePlan(row).then(response => {
          this.$modal.msgSuccess("生成保养计划成功");
          this.getEquipmentList();
        })
      }
    }
  }
  </script>
