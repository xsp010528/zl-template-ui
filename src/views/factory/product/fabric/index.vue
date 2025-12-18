<template>
    <div class="app-container">

      <!-- 材质查询表单 -->
      <el-form :model="fabricQueryParams" ref="fabricQueryForm" :inline="true" key="1">
        <el-form-item label="材质编码" prop="code">
          <el-input
              v-model="fabricQueryParams.code"
              placeholder="请输入材质编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleFabricQuery"
          />
        </el-form-item>
        <el-form-item label="材质名称" prop="name">
          <el-input
              v-model="fabricQueryParams.name"
              placeholder="请输入材质名称"
              clearable
              style="width: 190px"
              @keyup.enter="handleFabricQuery"
          />
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleFabricQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetFabricQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddFabric"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 材质表格 -->
      <el-table v-loading="loading" :data="fabricList" stripe border>
        <el-table-column label="材质编码" align="center" key="code" prop="code"/>
        <el-table-column label="材质名称" align="center" key="name" prop="name"/>
        <el-table-column label="工艺编码" align="center" key="routeCode" prop="routeCode"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleUpdateFabric(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteFabric(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="fabricListTotal"
          v-model:page="fabricQueryParams.pageNum"
          v-model:limit="fabricQueryParams.pageSize"
          @pagination="getFabricList"
      />

      <!-- 材质操作对话框 -->
      <el-dialog :title="fabricOperateDialogTitle" v-model="fabricOperateDialogOpen" width="1000px" append-to-body
                 draggable>
        <el-form ref="fabricOperateRef" :model="fabricOperateForm" :rules="fabricOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="材质编码" prop="code">
                <el-input :disabled="fabricOperateForm.id !== undefined" v-model="fabricOperateForm.code"
                          style="width: 90%"
                          placeholder="请输入材质编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="材质名称" prop="name">
                <el-input v-model="fabricOperateForm.name" style="width: 90%" placeholder="请输入材质名称"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="工艺" prop="routeId">
                <el-select
                    v-model="fabricOperateForm.routeId"
                    placeholder="请选择工艺"
                    clearable
                    filterable
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in routeSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="fabricOperateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateFabric">取 消</el-button>
            <el-button type="primary" @click="addAndUpdateFabric">确 定</el-button>
          </div>
        </template>
      </el-dialog>

    </div>
  </template>

  <script>


  import {addFabric, deleteFabric, getFabricList, updateFabric} from "@/api/factory/material/fabric.js";
  import {getRouteSelect} from "@/api/factory/technique/route.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 材质查询参数
        fabricQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          name: undefined
        },
        // 材质列表
        fabricList: undefined,
        // 材质列表总数
        fabricListTotal: 0,
        fabricDetailList: [],
        // 材质操作对话框打开标志
        fabricOperateDialogOpen: false,
        fabricOperateDialogTitle: undefined,
        // 材质操作表单
        fabricOperateForm: {
          id: undefined,
          code: undefined,
          name: undefined,
          routeId: undefined,
          remark: undefined,
          fabricProcessList: []
        },
        // 材质操作校验规则
        fabricOperateRules: {
          code: [
            {
              required: true,
              message: '材质编码不能为空',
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
              message: '材质名称不能为空',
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
        routeSelect: [],

      };
    },
    mounted() {
      this.getFabricList();
      this.getRouteSelect();
    },
    methods: {
      // 获取材质列表
      getFabricList() {
        getFabricList(this.fabricQueryParams).then(response => {
          this.fabricList = response.data.list;
          this.fabricListTotal = response.data.total;
          this.loading = false;
        })
      },

      // 获取工艺下拉
      getRouteSelect() {
        getRouteSelect().then(response => {
          this.routeSelect = response.data;
        })
      },

      // 材质搜索事件
      handleFabricQuery() {
        this.fabricQueryParams.pageNum = 1;
        this.getFabricList();
      },

      // 重置材质搜索表单
      resetFabricQueryForm() {
        this.resetForm("fabricQueryForm");
        this.getFabricList();
      },

      // 重置材质添加表单
      resetFabricOperateForm() {
        this.fabricOperateForm = {
          id: undefined,
          code: undefined,
          name: undefined,
          routeId: undefined,
          remark: undefined,
          fabricProcessList: []
        }
        this.resetForm('fabricOperateRef');
      },


      // 添加材质按钮
      handleAddFabric() {
        this.resetFabricOperateForm();
        this.fabricOperateDialogOpen = true;
        this.fabricOperateDialogTitle = '添加材质'
      },

      // 修改材质按钮
      handleUpdateFabric(row) {
        this.resetFabricOperateForm();
          this.fabricOperateForm = {
            id: row.id,
            code: row.code,
            name: row.name,
            routeId: row.routeId,
            remark: row.remark,
          }
          this.fabricOperateDialogOpen = true;
          this.fabricOperateDialogTitle = '修改材质'
      },

      // 材质操作对话框确认按钮-添加或更新材质
      addAndUpdateFabric() {
        this.$refs['fabricOperateRef'].validate(valid => {
          if (valid) {
            if (this.fabricOperateForm.id) {
              updateFabric(this.fabricOperateForm).then(response => {
                this.$modal.msgSuccess("修改材质成功");
                this.fabricOperateDialogOpen = false;
                this.getFabricList();
              })
            } else {
              // 添加材质
              addFabric(this.fabricOperateForm).then(response => {
                this.$modal.msgSuccess("添加材质成功");
                this.fabricOperateDialogOpen = false;
                this.getFabricList();
              })
            }
          }
        })
      },

      // 材质添加对话框取消按钮
      cancelAddAndUpdateFabric() {
        this.resetFabricOperateForm();
        this.fabricOperateDialogOpen = false;
      },


      // 删除材质
      handleDeleteFabric(row) {
        this.$modal.confirm('是否确认删除该材质？').then(function () {
          return deleteFabric(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除材质成功");
          this.getFabricList();
        })
      },

    }
  }
  </script>
