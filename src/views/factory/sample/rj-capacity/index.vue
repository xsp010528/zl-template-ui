<template>
    <div class="app-container">

      <!-- 绒经产能查询表单 -->
      <el-form :model="rjCapacityQueryParams" ref="rjCapacityQueryForm" :inline="true" key="1">
        <el-form-item label="材质" prop="fabricId">
          <el-select
              v-model="rjCapacityQueryParams.fabricId"
              placeholder="请选择材质"
              clearable
              filterable
              style="width: 90%"
          >
            <el-option
                v-for="item in fabricSelect"
                :key="item.id"
                :label="item.code + ' [' + item.name + ']'"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="线径" prop="lineDiam">
          <el-select
              v-model="rjCapacityQueryParams.lineDiam"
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
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleRjCapacityQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetRjCapacityQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddRjCapacity"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 绒经产能表格 -->
      <el-table v-loading="loading" :data="rjCapacityList" stripe border>
        <el-table-column label="材质编码" align="center" key="fabricCode" prop="fabricCode"/>
        <el-table-column label="材质名称" align="center" key="fabricName" prop="fabricName"/>
        <el-table-column label="线径" align="center" key="lineDiam" prop="lineDiam">
          <template #default="scope">
            <el-tag
                v-if="scope.row.lineDiam == 1"
                class="ml-2"
                effect="light"
                type="info">
              300D
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 2"
                class="ml-2"
                effect="light"
                type="">
              600D
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 3"
                class="ml-2"
                effect="light"
                type="success">
              900D
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 4"
                class="ml-2"
                effect="light"
                type="success">
              400D
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 5"
                class="ml-2"
                effect="light"
                type="success">
              450D
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 6"
                class="ml-2"
                effect="light"
                type="success">
              27支
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 7"
                class="ml-2"
                effect="light"
                type="success">
              25支
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 8"
                class="ml-2"
                effect="light"
                type="success">
              32支
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 9"
                class="ml-2"
                effect="light"
                type="success">
              24.5支
            </el-tag>
            <el-tag
                v-else-if="scope.row.lineDiam == 10"
                class="ml-2"
                effect="light"
                type="success">
              1300D
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="产能" align="center" key="capacity" prop="capacity"/>
        <el-table-column label="满盘重量" align="center" key="platefulWeight" prop="platefulWeight"/>
        <el-table-column label="满盘用时" align="center" key="platefulTime" prop="platefulTime"/>
        <el-table-column label="转速" align="center" key="speed" prop="speed"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleUpdateRjCapacity(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteRjCapacity(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="rjCapacityListTotal"
          v-model:page="rjCapacityQueryParams.pageNum"
          v-model:limit="rjCapacityQueryParams.pageSize"
          @pagination="getRjCapacityList"
      />

      <!-- 添加或修改绒经产能配置对话框 -->
      <el-dialog :title="rjCapacityOperateTitle" v-model="rjCapacityOperateDialogOpen" width="600px" append-to-body
                 draggable>
        <el-form ref="rjCapacityOperateRef" :model="rjCapacityOperateForm" :rules="rjCapacityOperateRules"
                 label-width="120px">
          <el-form-item label="材质" prop="fabricId">
            <el-select
                v-model="rjCapacityOperateForm.fabricId"
                placeholder="请选择材质"
                :disabled="rjCapacityOperateForm.id !== undefined"
                clearable
                filterable
                style="width: 90%"
            >
              <el-option
                  v-for="item in fabricSelect"
                  :key="item.id"
                  :label="item.code + ' [' + item.name + ']'"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="线径" prop="lineDiam">
            <el-select
                v-model="rjCapacityOperateForm.lineDiam"
                placeholder="请选择线径"
                :disabled="rjCapacityOperateForm.id !== undefined"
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

          <el-form-item label="满盘重量" prop="platefulWeight">
            <el-input-number v-model="rjCapacityOperateForm.platefulWeight" style="width: 90%" ></el-input-number>
          </el-form-item>
          <el-form-item label="满盘用时" prop="platefulTime">
            <el-input-number v-model="rjCapacityOperateForm.platefulTime" style="width: 90%" ></el-input-number>
          </el-form-item>
          <el-form-item label="转速" prop="speed">
            <el-input-number v-model="rjCapacityOperateForm.speed" style="width: 90%" :precision="0"
                             :step="1"
                             :min="0" ></el-input-number>
          </el-form-item>
          <el-form-item label="产能" prop="capacity">
            <el-input v-model="rjCapacityOperateForm.capacity" style="width: 90%" disabled
                      placeholder="请输入产能"/>
          </el-form-item>
          <el-form-item label="备注" prop="remark">
            <el-input v-model="rjCapacityOperateForm.remark" style="width: 90%" type="textarea"
                      placeholder="请输入内容"/>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddOrUpdateRjCapacity">取 消</el-button>
            <el-button type="primary" @click="addOrUpdateRjCapacity">确 定</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>

  import {getFabricSelect} from "@/api/factory/material/fabric.js";
  import {
    addRjCapacity,
    deleteRjCapacity,
    getRjCapacityList,
    updateRjCapacity
  } from "@/api/factory/ capacity/rj-capacity.js";
  import {getLineDiamSelect} from "@/api/factory/line-diam/line-diam.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 绒经产能查询参数
        rjCapacityQueryParams: {
          pageNum: 1,
          pageSize: 10,
          fabricId: undefined,
          lineDiam: undefined
        },
        // 绒经产能列表
        rjCapacityList: undefined,
        // 绒经产能列表总数
        rjCapacityListTotal: 0,
        // 绒经产能操作
        rjCapacityOperateTitle: undefined,
        // 绒经产能操作对话框打开标志
        rjCapacityOperateDialogOpen: false,
        // 绒经产能操作表单
        rjCapacityOperateForm: {
          id: undefined,
          fabricId: undefined,
          lineDiam: undefined,
          capacity: 0,
          platefulWeight: undefined,
          platefulTime: undefined,
          speed: undefined,
          remark: undefined
        },
        // 绒经产能操作校验规则
        rjCapacityOperateRules: {
          fabricId: [
            {
              required: true,
              message: '材质不能为空',
              trigger: 'blur'
            }
          ],
          lineDiam: [
            {
              required: true,
              message: '线径不能为空',
              trigger: 'blur'
            }
          ],
          platefulWeight: [
            {
              required: true,
              message: '满盘重量不能为空',
              trigger: 'blur'
            }
          ],
          platefulTime: [
            {
              required: true,
              message: '满盘用时不能为空',
              trigger: 'blur'
            }
          ]
        },
        //线径
        lineDiamSelect: [],
        fabricSelect: []
      };
    },
    mounted() {
      this.getLineDiamSelect();
      this.getRjCapacityList();
      this.getFabricSelect();
      this.$watch(() => this.rjCapacityOperateForm.platefulWeight, this.updateCapacity);
      this.$watch(() => this.rjCapacityOperateForm.platefulTime, this.updateCapacity);
    },
    methods: {
      // 获取物料线径
      async getLineDiamSelect() {
        const result = await getLineDiamSelect();
        this.lineDiamSelect = result.data;
      },

      // 获取绒经产能列表
      getRjCapacityList() {
        getRjCapacityList(this.rjCapacityQueryParams).then(response => {
          this.rjCapacityList = response.data.list;
          this.rjCapacityListTotal = response.data.total;
          this.loading = false;
        })
      },

      updateCapacity(){
        const { platefulWeight, platefulTime } = this.rjCapacityOperateForm;
        if(platefulTime != null && platefulTime != 0 && platefulWeight != null && platefulWeight != 0){
          this.rjCapacityOperateForm.capacity = Math.round(platefulWeight / platefulTime);
        }
      },

      getFabricSelect() {
        getFabricSelect().then(response => {
          this.fabricSelect = response.data;
        })
      },


      // 绒经产能搜索事件
      handleRjCapacityQuery() {
        this.rjCapacityQueryParams.pageNum = 1;
        this.getRjCapacityList();
      },

      // 重置绒经产能搜索表单
      resetRjCapacityQueryForm() {
        this.resetForm("rjCapacityQueryForm");
        this.getRjCapacityList();
      },

      // 重置绒经产能操作表单
      resetRjCapacityOperateForm() {
        this.rjCapacityOperateForm = {
          id: undefined,
          fabricId: undefined,
          lineDiam: undefined,
          capacity: undefined,
          platefulWeight: undefined,
          platefulTime: undefined,
          speed: undefined,
          remark: undefined
        }
        this.resetForm('rjCapacityOperateRef');
      },

      // 添加绒经产能按钮
      handleAddRjCapacity() {
        this.resetRjCapacityOperateForm();
        this.rjCapacityOperateTitle = '添加绒经产能';
        this.rjCapacityOperateDialogOpen = true;
        this.rjCapacityOperateForm.status = 1;
      },

      // 修改绒经产能按钮
      handleUpdateRjCapacity(row) {
        this.resetRjCapacityOperateForm();
        this.rjCapacityOperateTitle = '修改绒经产能';
        this.rjCapacityOperateForm = row;
        this.rjCapacityOperateDialogOpen = true;
      },

      // 绒经产能操作对话框确认按钮-添加或更新绒经产能
      addOrUpdateRjCapacity() {
        this.$refs['rjCapacityOperateRef'].validate(valid => {
          if (valid) {
            if (this.rjCapacityOperateForm.id) {
              // 修改绒经产能信息
              updateRjCapacity(this.rjCapacityOperateForm).then(response => {
                this.$modal.msgSuccess("修改绒经产能成功");
                this.rjCapacityOperateDialogOpen = false;
                this.getRjCapacityList();
              })
            } else {
              // 添加绒经产能
              addRjCapacity(this.rjCapacityOperateForm).then(response => {
                this.$modal.msgSuccess("添加绒经产能成功");
                this.rjCapacityOperateDialogOpen = false;
                this.getRjCapacityList();
              })
            }
          }
        })
      },

      // 绒经产能操作对话框取消按钮
      cancelAddOrUpdateRjCapacity() {
        this.resetRjCapacityOperateForm();
        this.rjCapacityOperateDialogOpen = false;
        this.getRjCapacityList();
      },

      // 删除
      handleDeleteRjCapacity(row) {
        this.$modal.confirm('是否确认删除该绒经产能？').then(function () {
          return deleteRjCapacity(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除绒经产能成功");
          this.getRjCapacityList();
        })
      },
    }
  }
  </script>
