<template>
    <div class="app-container">
      <!-- 工序查询表单 -->
      <el-form :model="processQueryParams" ref="processQueryForm" :inline="true" key="1">
        <el-form-item label="工序编码" prop="code">
          <el-input
              v-model="processQueryParams.code"
              placeholder="请输入工序编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleProcessQuery"
          />
        </el-form-item>
        <el-form-item label="工序名称" prop="name">
          <el-input
              v-model="processQueryParams.name"
              placeholder="请输入工序名称"
              clearable
              style="width: 190px"
              @keyup.enter="handleProcessQuery"
          />
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleProcessQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetProcessQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddProcess"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 工序表格 -->
      <el-table v-loading="loading" :data="processList" stripe border>
        <el-table-column label="工序编码" align="center" key="code" prop="code"/>
        <el-table-column label="工序名称" align="center" key="name" prop="name"/>
        <el-table-column label="关联设备" align="center" key="equipmentNames" prop="equipmentNames"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                :disabled="scope.row.type === 0"
                link
                type="primary"
                @click="handleUpdateProcess(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteProcess(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="processListTotal"
          v-model:page="processQueryParams.pageNum"
          v-model:limit="processQueryParams.pageSize"
          @pagination="getProcessList"
      />

      <!-- 工序操作对话框 -->
      <el-dialog :title="processOperateDialogTitle" v-model="processOperateDialogOpen" width="1000px" append-to-body
                 draggable>
        <el-form ref="processOperateRef" :model="processOperateForm" :rules="processOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="工序编码" prop="code">
                <el-input :disabled="processOperateForm.id !== undefined" v-model="processOperateForm.code"
                          style="width: 90%"
                          placeholder="请输入工序编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="工序名称" prop="name">
                <el-input v-model="processOperateForm.name" style="width: 90%" placeholder="请输入工序名称"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="关联设备" prop="equipmentIdList">
                <el-select
                    v-model="processOperateForm.equipmentIdList"
                    placeholder="请选择设备"
                    clearable
                    filterable
                    multiple
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in equipmentSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="processOperateForm.remark" style="width: 90%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateProcess">取 消</el-button>
            <el-button type="primary" @click="submitAddAndUpdateProcess">确 定</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>
  import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
  import {
    addProcess, deleteProcess,
    getProcessEquipmentIdList,
    getProcessList,
    updateProcess
  } from "@/api/factory/technique/process.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 工序查询参数
        processQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          name: undefined
        },
        // 工序列表
        processList: undefined,
        // 工序列表总数
        processListTotal: 0,
        processDetailList: [],
        // 工序操作对话框打开标志
        processOperateDialogOpen: false,
        processOperateDialogTitle: undefined,
        // 工序操作表单
        processOperateForm: {
          id: undefined,
          code: undefined,
          name: undefined,
          remark: undefined,
          equipmentIdList: []
        },
        // 工序操作校验规则
        processOperateRules: {
          code: [
            {
              required: true,
              message: '工序编码不能为空',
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
              message: '工序名称不能为空',
              trigger: 'blur'
            },
            {
              min: 1,
              max: 50,
              message: '长度需介于1和50之间',
              trigger: 'blur'
            }
          ]
        },
        equipmentSelect: []
      };
    },
    mounted() {
      this.getProcessList();
      this.getEquipmentSelect();
    },
    methods: {
      // 获取工序列表
      getProcessList() {
        getProcessList(this.processQueryParams).then(response => {
          this.processList = response.data.list;
          this.processListTotal = response.data.total;
          this.loading = false;
        })
      },

      // 获取设备下拉
      getEquipmentSelect() {
        getEquipmentSelect().then(response => {
          this.equipmentSelect = response.data;
        })
      },

      // 工序搜索事件
      handleProcessQuery() {
        this.processQueryParams.pageNum = 1;
        this.getProcessList();
      },

      // 重置工序搜索表单
      resetProcessQueryForm() {
        this.resetForm("processQueryForm");
        this.getProcessList();
      },

      // 重置工序添加表单
      resetProcessOperateForm() {
        this.processOperateForm = {
          id: undefined,
          code: undefined,
          name: undefined,
          remark: undefined,
          equipmentIdList: []
        }
        this.resetForm('processOperateRef');
      },

      // 添加工序按钮
      handleAddProcess() {
        this.resetProcessOperateForm();
        this.processOperateDialogOpen = true;
        this.processOperateDialogTitle = '添加工序'
      },

      // 修改工序按钮
      handleUpdateProcess(row) {
        this.resetProcessOperateForm();
        getProcessEquipmentIdList(row.id).then(response => {
          this.processOperateForm = {
            id: row.id,
            code: row.code,
            name: row.name,
            remark: row.remark,
            equipmentIdList: response.data
          };
          this.processOperateDialogOpen = true;
        })
      },

      // 工序操作对话框确认按钮-添加或更新工序
      submitAddAndUpdateProcess() {
        this.$refs['processOperateRef'].validate(valid => {
          if (valid) {
            if (this.processOperateForm.id) {
              updateProcess(this.processOperateForm).then(response => {
                this.$modal.msgSuccess("修改工序成功");
                this.processOperateDialogOpen = false;
                this.getProcessList();
              })
            } else {
              // 添加工序
              addProcess(this.processOperateForm).then(response => {
                this.$modal.msgSuccess("添加工序成功");
                this.processOperateDialogOpen = false;
                this.getProcessList();
              })
            }
          }
        })
      },

      // 工序添加对话框取消按钮
      cancelAddAndUpdateProcess() {
        this.resetProcessOperateForm();
        this.processOperateDialogOpen = false;
      },

      // 删除工序
      handleDeleteProcess(row) {
        this.$modal.confirm('是否确认删除该工序？').then(function () {
          return deleteProcess(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除工序成功");
          this.getProcessList();
        })
      }
    }
  }
  </script>
