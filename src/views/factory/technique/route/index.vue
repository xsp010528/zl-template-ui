<template>
    <div class="app-container">

      <!-- 工艺查询表单 -->
      <el-form :model="routeQueryParams" ref="routeQueryForm" :inline="true" key="1">
        <el-form-item label="工艺编码" prop="code">
          <el-input
              v-model="routeQueryParams.code"
              placeholder="请输入工艺编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleRouteQuery"
          />
        </el-form-item>
        <el-form-item label="工艺名称" prop="name">
          <el-input
              v-model="routeQueryParams.name"
              placeholder="请输入工艺名称"
              clearable
              style="width: 190px"
              @keyup.enter="handleRouteQuery"
          />
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleRouteQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetRouteQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddRoute"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 工艺表格 -->
      <el-table v-loading="loading" :data="routeList" stripe border>
        <el-table-column label="工艺编码" align="center" key="code" prop="code"/>
        <el-table-column label="工艺名称" align="center" key="name" prop="name"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewRoute(scope.row)">
              查看
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleUpdateRoute(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteRoute(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="routeListTotal"
          v-model:page="routeQueryParams.pageNum"
          v-model:limit="routeQueryParams.pageSize"
          @pagination="getRouteList"
      />

      <!-- 工艺操作对话框 -->
      <el-dialog :title="routeOperateDialogTitle" v-model="routeOperateDialogOpen" width="1000px" append-to-body
                 draggable>
        <el-form ref="routeOperateRef" :model="routeOperateForm" :rules="routeOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="工艺编码" prop="code">
                <el-input :disabled="routeOperateForm.id !== undefined" v-model="routeOperateForm.code"
                          style="width: 90%"
                          placeholder="请输入工艺编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="工艺名称" prop="name">
                <el-input v-model="routeOperateForm.name" style="width: 90%" placeholder="请输入工艺名称"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="routeOperateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">工序</el-divider>
        <el-button
            type="primary"
            plain
            icon="Plus"
            style="margin-bottom: 20px"
            @click="handleAddProcess"
        >新增
        </el-button>
        <el-table :data="routeOperateForm.routeProcessList" fit stripe border>
          <el-table-column label="工序序号" align="center" key="sequence" prop="sequence">
            <template #default="scope">
              <el-input-number v-model="scope.row.sequence" :step="1"></el-input-number>
            </template>
          </el-table-column>
          <el-table-column label="工序" align="center" key="processId" prop="processId">
            <template #default="scope">
              <el-select
                  v-model="scope.row.processId"
                  placeholder="请选择工序"
                  clearable
                  filterable
              >
                <el-option
                    v-for="item in processSelect"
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
                  @click="handleDeleteProcess(scope.row)">
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateRoute">取 消</el-button>
            <el-button type="primary" @click="addAndUpdateRoute">确 定</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 查看工艺对话框 -->
      <el-dialog title="查看工艺" v-model="routeViewDialogOpen" width="1000px" append-to-body draggable>
        <el-form ref="routeViewRef" :model="routeViewForm" :rules="routeOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="工艺编码" prop="code">
                <el-input disabled v-model="routeViewForm.code" style="width: 90%"
                          placeholder="请输入工艺编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="工艺名称" prop="name">
                <el-input disabled v-model="routeViewForm.name" style="width: 90%" placeholder="请输入工艺名称"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input disabled v-model="routeViewForm.remark" style="width: 90%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
<!--        <el-divider content-position="center">工序</el-divider>-->
        <el-table :data="routeViewForm.routeProcessList" fit stripe border>
          <el-table-column label="工序序号" align="center" key="sequence" prop="sequence">
            <template #default="scope">
              <el-input-number disabled v-model="scope.row.sequence" :step="1"></el-input-number>
            </template>
          </el-table-column>
          <el-table-column label="工序" align="center" key="processId" prop="processId">
            <template #default="scope">
              <el-select
                  v-model="scope.row.processId"
                  placeholder="请选择工序"
                  clearable
                  filterable
                  disabled
              >
                <el-option
                    v-for="item in processSelect"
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
            <el-button @click="cancelViewRoute">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>


  import {
    addRoute,
    deleteRoute,
    getRouteList,
    getRouteProcessList,
    updateRoute
  } from "@/api/factory/technique/route.js";
  import {getProcessSelect} from "@/api/factory/technique/process.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 工艺查询参数
        routeQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          name: undefined
        },
        // 工艺列表
        routeList: undefined,
        // 工艺列表总数
        routeListTotal: 0,
        routeDetailList: [],
        // 工艺操作对话框打开标志
        routeOperateDialogOpen: false,
        routeOperateDialogTitle: undefined,
        // 工艺操作表单
        routeOperateForm: {
          id: undefined,
          code: undefined,
          name: undefined,
          remark: undefined,
          routeProcessList: []
        },
        // 工艺操作校验规则
        routeOperateRules: {
          code: [
            {
              required: true,
              message: '工艺编码不能为空',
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
              message: '工艺名称不能为空',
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
        processSelect: [],
        isBottleneckSelect: [
          {
            id: 0,
            name: '否'
          },
          {
            id: 1,
            name: '是'
          }
        ],
        routeViewDialogOpen: false,
        routeViewForm: {
          code: undefined,
          name: undefined,
          remark: undefined,
          routeProcessList: []
        },
      };
    },
    mounted() {
      this.getRouteList();
      this.getProcessSelect();
    },
    methods: {
      // 获取工艺列表
      getRouteList() {
        getRouteList(this.routeQueryParams).then(response => {
          this.routeList = response.data.list;
          this.routeListTotal = response.data.total;
          this.loading = false;
        })
      },

      // 获取工序下拉
      getProcessSelect() {
        getProcessSelect().then(response => {
          this.processSelect = response.data;
        })
      },

      // 工艺搜索事件
      handleRouteQuery() {
        this.routeQueryParams.pageNum = 1;
        this.getRouteList();
      },

      // 重置工艺搜索表单
      resetRouteQueryForm() {
        this.resetForm("routeQueryForm");
        this.getRouteList();
      },

      // 重置工艺添加表单
      resetRouteOperateForm() {
        this.routeOperateForm = {
          id: undefined,
          code: undefined,
          name: undefined,
          remark: undefined,
          routeProcessList: []
        }
        this.resetForm('routeOperateRef');
      },

      // 重置工艺查看表单
      resetRouteViewForm() {
        this.routeViewForm = {
          code: undefined,
          name: undefined,
          remark: undefined,
          routeProcessList: []
        };
        this.resetForm('routeViewRef');
      },

      // 添加工艺按钮
      handleAddRoute() {
        this.resetRouteOperateForm();
        this.routeOperateDialogOpen = true;
        this.routeOperateDialogTitle = '添加工艺'
      },

      // 修改工艺按钮
      handleUpdateRoute(row) {
        this.resetRouteOperateForm();
        getRouteProcessList(row.id).then(response => {
          let routeProcessList = [];
          for (let i = 0; i < response.data.length; i++) {
            routeProcessList.push({
              index: i,
              ...response.data[i]
            })
          }
          this.routeOperateForm = {
            id: row.id,
            code: row.code,
            name: row.name,
            remark: row.remark,
            routeProcessList: routeProcessList
          }
          this.routeOperateDialogOpen = true;
          this.routeOperateDialogTitle = '修改工艺'
        });
      },

      // 工艺操作对话框确认按钮-添加或更新工艺
      addAndUpdateRoute() {
        this.$refs['routeOperateRef'].validate(valid => {
          if (valid) {
            if (this.routeOperateForm.id) {
              updateRoute(this.routeOperateForm).then(response => {
                this.$modal.msgSuccess("修改工艺成功");
                this.routeOperateDialogOpen = false;
                this.getRouteList();
              })
            } else {
              // 添加工艺
              addRoute(this.routeOperateForm).then(response => {
                this.$modal.msgSuccess("添加工艺成功");
                this.routeOperateDialogOpen = false;
                this.getRouteList();
              })
            }
          }
        })
      },

      // 工艺添加对话框取消按钮
      cancelAddAndUpdateRoute() {
        this.resetRouteOperateForm();
        this.routeOperateDialogOpen = false;
      },

      // 添加工序
      handleAddProcess() {
        this.routeOperateForm.routeProcessList.push({
          index: this.routeOperateForm.routeProcessList.length,
          sequence: this.routeOperateForm.routeProcessList.length + 1,
        //   isBottleneck: 0
        })
      },

      // 移除工艺明细
      handleDeleteProcess(row) {
        // delete this.routeOperateForm.routeProcessList[row.index];
        this.routeOperateForm.routeProcessList.splice(row.index, 1);
      },

      // 查看工艺按钮
      handleViewRoute(row) {
        this.resetRouteViewForm();
        getRouteProcessList(row.id).then(response => {
            this.routeViewForm = {
              code: row.code,
              name: row.name,
              remark: row.remark,
              routeProcessList: response.data
            };
            this.routeViewDialogOpen = true;
        })
      },

      // 取消查看工艺
      cancelViewRoute() {
        this.resetRouteViewForm();
        this.routeViewDialogOpen = false;
      },

      // 删除工艺
      handleDeleteRoute(row) {
        this.$modal.confirm('是否确认删除该工艺？').then(function () {
          return deleteRoute(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除工艺成功");
          this.getRouteList();
        })
      },

    }
  }
  </script>
