<template>
    <div class="app-container">

      <!-- 保养计划项查询表单 -->
      <el-form :model="maintenancePlanQueryParams" ref="maintenancePlanQueryForm" :inline="true" key="1">
        <el-form-item label="设备" prop="equipmentId">
          <el-select
              v-model="maintenancePlanQueryParams.equipmentId"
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
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleMaintenancePlanQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetMaintenancePlanQueryForm">重置</el-button>
        </el-col>
      </el-row>

      <!-- 保养计划项表格 -->
      <el-table v-loading="loading" :data="maintenancePlanList" stripe border>
        <el-table-column label="保养单编码" align="center" key="code" prop="code"/>
        <el-table-column label="设备编码" align="center" key="equipmentCode" prop="equipmentCode"/>
        <el-table-column label="设备名称" align="center" key="equipmentName" prop="equipmentName"/>
        <el-table-column label="计划保养时间" align="center" key="planTime" prop="planTime"/>
        <el-table-column label="实际完成时间" align="center" key="actualTime" prop="actualTime"/>
        <el-table-column label="状态" align="center" key="status" prop="status" >
          <template #default="scope">
            <el-tag
                v-if="scope.row.status === 0"
                class="ml-2"
                effect="light"
                type="info">
              未处理
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 1"
                class="ml-2"
                effect="light"
                type="">
              保养中
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 2"
                class="ml-2"
                effect="plain"
                type="warning">
              已处理
            </el-tag>
            <el-tag
                v-else
                class="ml-2"
                effect="light"
                type="danger">
              未知
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewMaintenancePlan(scope.row)">
              查看详细
            </el-button>
            <el-button
                link
                :disabled="scope.row.status !== 0"
                type="primary"
                @click="handleStartMaintenancePlan(scope.row)"
            >
              开始保养
            </el-button>
            <el-button
                link
                :disabled="scope.row.status !== 1"
                type="primary"
                @click="handleEndMaintenancePlan(scope.row)"
            >
              结束保养
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="maintenancePlanListTotal"
          v-model:page="maintenancePlanQueryParams.pageNum"
          v-model:limit="maintenancePlanQueryParams.pageSize"
          @pagination="getMaintenancePlanList"
      />

      <!-- 查看保养计划项对话框 -->
      <el-dialog title="查看保养计划项" v-model="maintenancePlanViewDialogOpen" width="1000px" append-to-body draggable>
        <el-form ref="maintenancePlanViewRef" :model="maintenancePlanViewForm" :rules="maintenancePlanOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="设备" prop="equipmentId">
                <el-select
                    v-model="maintenancePlanViewForm.equipmentId"
                    placeholder="请选择设备"
                    clearable
                    filterable
                    disabled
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
              <el-form-item label="计划保养时间" prop="planTime">
                <el-input disabled v-model="maintenancePlanViewForm.planTime" :step="1" style="width: 90%"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input disabled v-model="maintenancePlanViewForm.remark" style="width: 96%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
<!--        <el-divider content-position="center">工序</el-divider>-->
        <el-table :data="maintenancePlanViewForm.maintenancePlanList" fit stripe border>
          <el-table-column label="保养项" align="center" key="testItem" prop="testItem">
            <template #default="scope">
              <el-input disabled v-model="scope.row.testItem" style="width: 90%" type="textarea" placeholder="请输入检测项"/>
            </template>
          </el-table-column>
          <el-table-column label="保养内容" align="center" key="testContent" prop="testContent">
            <template #default="scope">
              <el-input disabled v-model="scope.row.testContent" style="width: 90%" type="textarea" placeholder="请输入内容"/>
            </template>
          </el-table-column>

        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewMaintenancePlan">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>


  import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
  import {
    endMaintenance,
    getMaintenancePlanDetailList,
    getMaintenancePlanList, startMaintenance
  } from "@/api/factory/equipment-management/maintenancePlan.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 保养计划项查询参数
        maintenancePlanQueryParams: {
          pageNum: 1,
          pageSize: 10,
          equipmentId: undefined
        },
        // 保养计划项列表
        maintenancePlanList: undefined,
        // 保养计划项列表总数
        maintenancePlanListTotal: 0,
        maintenancePlanDetailList: [],
        // 保养计划项操作对话框打开标志
        maintenancePlanOperateDialogOpen: false,
        maintenancePlanOperateDialogTitle: undefined,
        // 保养计划项操作表单
        maintenancePlanOperateForm: {
          id: undefined,
          equipmentId: undefined,
          testCycle: undefined,
          maintenancePlanList: []
        },
        // 保养计划项操作校验规则
        maintenancePlanOperateRules: {
          equipmentId: [
            {
              required: true,
              message: '设备不能为空',
              trigger: 'blur'
            }
          ],
          testCycle: [
            {
              required: true,
              message: '检测周期不能为空',
              trigger: 'blur'
            }
          ]
        },
        equipmentSelect: [],
        maintenancePlanViewDialogOpen: false,
        maintenancePlanViewForm: {
          code: undefined,
          name: undefined,
          remark: undefined,
          maintenancePlanList: []
        },
      };
    },
    mounted() {
      this.getMaintenancePlanList();
      this.getEquipmentSelect();
    },
    methods: {
      // 获取保养计划项列表
      getMaintenancePlanList() {
        getMaintenancePlanList(this.maintenancePlanQueryParams).then(response => {
          this.maintenancePlanList = response.data.list;
          this.maintenancePlanListTotal = response.data.total;
          this.loading = false;
        })
      },

      getEquipmentSelect(){
        getEquipmentSelect().then(response => {
          this.equipmentSelect = response.data;
        })
      },

      // 保养计划项搜索事件
      handleMaintenancePlanQuery() {
        this.maintenancePlanQueryParams.pageNum = 1;
        this.getMaintenancePlanList();
      },

      // 重置保养计划项搜索表单
      resetMaintenancePlanQueryForm() {
        this.resetForm("maintenancePlanQueryForm");
        this.getMaintenancePlanList();
      },

      // 重置保养计划项添加表单
      resetMaintenancePlanOperateForm() {
        this.maintenancePlanOperateForm = {
          id: undefined,
          equipmentId: undefined,
          testCycle: undefined,
          remark: undefined,
          maintenancePlanList: []
        }
        this.resetForm('maintenancePlanOperateRef');
      },

      // 重置保养计划项查看表单
      resetMaintenancePlanViewForm() {
        this.maintenancePlanViewForm = {
          id: undefined,
          equipmentId: undefined,
          planTime: undefined,
          remark: undefined,
          maintenancePlanList: []
        };
        this.resetForm('maintenancePlanViewRef');
      },


      // 查看保养计划项按钮
      handleViewMaintenancePlan(row) {
        this.resetMaintenancePlanViewForm();
        getMaintenancePlanDetailList({maintenancePlanId: row.id}).then(response => {
            this.maintenancePlanViewForm = {
              equipmentId: row.equipmentId,
              planTime: row.planTime,
              remark: row.remark,
              maintenancePlanList: response.data
            };
            this.maintenancePlanViewDialogOpen = true;
        })
      },

      // 取消查看保养计划项
      cancelViewMaintenancePlan() {
        this.resetMaintenancePlanViewForm();
        this.maintenancePlanViewDialogOpen = false;
      },

      //开始保养
      handleStartMaintenancePlan(row){
        startMaintenance(row).then(response => {
          this.$modal.msgSuccess("开始保养成功");
          this.getMaintenancePlanList();
        })
      },

      handleEndMaintenancePlan(row){
        endMaintenance(row).then(response => {
          this.$modal.msgSuccess("结束保养成功");
          this.getMaintenancePlanList();
        })
      }


    }
  }
  </script>
