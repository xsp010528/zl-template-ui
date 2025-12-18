<template>
    <div class="app-container">
  
      <!-- 班次查询表单 -->
      <el-form :model="workShiftQueryParams" ref="workShiftQueryForm" :inline="true" label-width="68px" key="1">
        <el-form-item label="班次编码" prop="code">
          <el-input
              v-model="workShiftQueryParams.code"
              placeholder="请输入班次编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleWorkShiftQuery"
          />
        </el-form-item>
        <el-form-item label="班次名称" prop="name">
          <el-input
              v-model="workShiftQueryParams.name"
              placeholder="请输入班次名称"
              clearable
              style="width: 190px"
              @keyup.enter="handleWorkShiftQuery"
          />
        </el-form-item>
      </el-form>
  
      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleWorkShiftQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetWorkShiftQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddWorkShift"
          >新增
          </el-button>
        </el-col>
      </el-row>
  
      <!-- 班次表格 -->
      <el-table v-loading="loading" :data="workShiftList" stripe border>
        <el-table-column label="班次编码" align="center" key="code" prop="code"/>
        <el-table-column label="班次名称" align="center" key="name" prop="name"/>
        <el-table-column label="开始时间" align="center" key="startTime" prop="startTime"/>
        <el-table-column label="结束时间" align="center" key="endTime" prop="endTime"/>
        <el-table-column label="工作时长" align="center" key="workHours" prop="workHours"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleUpdateWorkShift(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteWorkShift(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="workShiftListTotal"
          v-model:page="workShiftQueryParams.pageNum"
          v-model:limit="workShiftQueryParams.pageSize"
          @pagination="getWorkShiftList"
      />
  
      <!-- 添加或修改班次配置对话框 -->
      <el-dialog :title="workShiftOperateTitle" v-model="workShiftOperateDialogOpen" width="500px" append-to-body draggable>
        <el-form ref="workShiftOperateRef" :model="workShiftOperateForm" :rules="workShiftOperateRules" label-width="120px">
          <el-form-item label="班次编码" prop="code">
            <el-input v-model="workShiftOperateForm.code" style="width: 90%" placeholder="请输入班次编码"/>
          </el-form-item>
          <el-form-item label="班次名称" prop="name">
            <el-input v-model="workShiftOperateForm.name" style="width: 90%" placeholder="请输入班次名称"/>
          </el-form-item>
          <el-form-item label="开始时间" prop="startTime">
            <el-time-select
                v-model="workShiftOperateForm.startTime"
                start="00:00"
                step="00:30"
                end="24:00"
                placeholder="请选择开始时间"
                style="width: 90%"
            />
          </el-form-item>
          <el-form-item label="结束时间" prop="endTime">
            <el-time-select
                v-model="workShiftOperateForm.endTime"
                start="00:00"
                step="00:30"
                end="24:00"
                placeholder="请选择开始时间"
                style="width: 90%"
            />
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input v-model="workShiftOperateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddOrUpdateWorkShift">取 消</el-button>
            <el-button type="primary" @click="addOrUpdateWorkShift">确 定</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script>

  import {addWorkShift, deleteWorkShift, getWorkShiftList, updateWorkShift} from "@/api/factory/other/work-shift.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 班次查询参数
        workShiftQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          name: undefined
        },
        // 班次列表
        workShiftList: undefined,
        // 班次列表总数
        workShiftListTotal: 0,
        // 班次操作
        workShiftOperateTitle: undefined,
        // 班次操作对话框打开标志
        workShiftOperateDialogOpen: false,
        // 班次操作表单
        workShiftOperateForm: {
          id: undefined,
          code: undefined,
          name: undefined,
          startTime: undefined,
          endTIme: undefined,
          remark: undefined
        },
        // 班次操作校验规则
        workShiftOperateRules: {
          code: [
            {
              required: true,
              message: '班次编码不能为空',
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
              message: '班次名称不能为空',
              trigger: 'blur'
            },
            {
              min: 1,
              max: 50,
              message: '长度需介于1和50之间',
              trigger: 'blur'
            }
          ],
          startTime: [
            {
              required: true,
              message: '班次开始时间不能为空',
              trigger: 'blur'
            }
          ],
          endTime: [
            {
              required: true,
              message: '班次结束时间不能为空',
              trigger: 'blur'
            }
          ]
        }
      };
    },
    mounted() {
      this.getWorkShiftList();
    },
    methods: {
      // 获取班次列表
      getWorkShiftList() {
        getWorkShiftList(this.workShiftQueryParams).then(response => {
          this.workShiftList = response.data.list;
          this.workShiftListTotal = response.data.total;
          this.loading = false;
        })
      },
  
      // 班次搜索事件
      handleWorkShiftQuery() {
        this.workShiftQueryParams.pageNum = 1;
        this.getWorkShiftList();
      },
  
      // 重置班次搜索表单
      resetWorkShiftQueryForm() {
        this.resetForm("workShiftQueryForm");
        this.getWorkShiftList();
      },
  
      // 重置班次操作表单
      resetWorkShiftOperateForm() {
        this.workShiftOperateForm = {
          id: undefined,
          code: undefined,
          name: undefined,
          startTime: undefined,
          endTime: undefined,
          remark: undefined
        }
        this.resetForm('workShiftOperateRef');
      },
  
      // 添加班次按钮
      handleAddWorkShift() {
        this.resetWorkShiftOperateForm();
        this.workShiftOperateTitle = '添加班次';
        this.workShiftOperateDialogOpen = true;
      },
  
      // 修改班次按钮
      handleUpdateWorkShift(row) {
        this.resetWorkShiftOperateForm();
        this.workShiftOperateTitle = '修改班次信息';
        this.workShiftOperateForm = row;
        this.workShiftOperateDialogOpen = true;
      },
  
      // 删除班次按钮
      handleDeleteWorkShift(row) {
        this.$modal.confirm('是否确认删除该班次？').then(function () {
          return deleteWorkShift(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除班次成功");
          this.getWorkShiftList();
        })
      },
  
      // 班次操作对话框确认按钮-添加或更新班次
      addOrUpdateWorkShift() {
        this.$refs['workShiftOperateRef'].validate(valid => {
          if (valid) {
            if (this.workShiftOperateForm.id) {
              // 修改班次信息
              updateWorkShift(this.workShiftOperateForm).then(response => {
                this.$modal.msgSuccess("修改班次信息成功");
                this.workShiftOperateDialogOpen = false;
                this.getWorkShiftList();
              })
            } else {
              // 添加班次
              addWorkShift(this.workShiftOperateForm).then(response => {
                this.$modal.msgSuccess("添加班次成功");
                this.workShiftOperateDialogOpen = false;
                this.getWorkShiftList();
              })
            }
          }
        })
      },
  
      // 班次操作对话框取消按钮
      cancelAddOrUpdateWorkShift() {
        this.resetWorkShiftOperateForm();
        this.workShiftOperateDialogOpen = false;
        this.getWorkShiftList();
      }
    }
  }
  </script>
  