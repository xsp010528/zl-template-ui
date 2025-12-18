<template>
  <div class="app-container">
    <!-- 班组查询表单 -->
    <el-form :model="workGroupQueryParams" ref="workGroupQueryForm" :inline="true" key="1">
      <el-form-item label="工序" prop="processId">
        <el-select
            v-model="workGroupQueryParams.processId"
            placeholder="请选择工序"
            clearable
            filterable
            style="width: 190px"
        >
          <el-option
              v-for="item in processSelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备" prop="equipmentId">
        <el-select
            v-model="workGroupQueryParams.equipmentId"
            placeholder="请选择工序"
            clearable
            filterable
            style="width: 190px"
        >
          <el-option
              v-for="item in equipmentSelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="用户" prop="userId">
        <el-select
            v-model="workGroupQueryParams.userId"
            placeholder="请选择用户"
            clearable
            filterable
            style="width: 190px"
        >
          <el-option
              v-for="item in userSelect"
              :key="item.id"
              :label="item.name"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleWorkGroupQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetWorkGroupQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddWorkGroup"
        >新增
        </el-button>
      </el-col>
    </el-row>


    <!-- 班组表格 -->
    <el-table v-loading="loading" :data="workGroupList" stripe border>
      <el-table-column label="工序编码" align="center" key="processCode" prop="processCode"/>
      <el-table-column label="工序名称" align="center" key="processName" prop="processName"/>
      <el-table-column label="设备编码" align="center" key="equipmentCode" prop="equipmentCode"/>
      <el-table-column label="设备名称" align="center" key="equipmentName" prop="equipmentName"/>
      <el-table-column label="用户" align="center" key="userName" prop="userName"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateWorkGroup(scope.row)"
          >
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteWorkGroup(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="workGroupListTotal"
        v-model:page="workGroupQueryParams.pageNum"
        v-model:limit="workGroupQueryParams.pageSize"
        @pagination="getWorkGroupList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="workGroupOperateTitle" v-model="workGroupOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="workGroupOperateRef" :model="workGroupOperateForm"
               :rules="workGroupOperateRules" label-width="100px">
        <el-form-item label="工序" prop="processId">
          <el-select
              v-model="workGroupOperateForm.processId"
              placeholder="请选择工序"
              clearable
              filterable
              :disabled="workGroupOperateForm.equipmentId != '' && workGroupOperateForm.equipmentId != null"
              style="width: 90%"
          >
            <el-option
                v-for="item in processSelect"
                :key="item.id"
                :label="item.code + ' [' + item.name + ']'"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="设备" prop="equipmentId">
          <el-select
              v-model="workGroupOperateForm.equipmentId"
              placeholder="请选择设备"
              clearable
              filterable
              :disabled="workGroupOperateForm.processId != '' && workGroupOperateForm.processId != null"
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
        <el-form-item label="用户" prop="userIdList" v-show="showUserIdList">
          <el-select
              v-model="workGroupOperateForm.userIdList"
              placeholder="请选择用户"
              clearable
              filterable
              multiple
              style="width: 90%"
          >
            <el-option
                v-for="item in userSelect"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="用户" prop="userId" v-show="showUserId">
          <el-select
              v-model="workGroupOperateForm.userId"
              placeholder="请选择用户"
              clearable
              filterable
              style="width: 90%"
          >
            <el-option
                v-for="item in userSelect"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="workGroupOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateWorkGroup">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateWorkGroup">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script>


import {addWorkGroup, deleteWorkGroup, getWorkGroupList, updateWorkGroup} from "@/api/factory/other/work-group.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {getProcessSelect} from "@/api/factory/technique/process.js";
import {getUserSelect} from "@/api/system/user.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 班组查询参数
      workGroupQueryParams: {
        pageNum: 1,
        pageSize: 10,
        processId: undefined,
        equipmentId: undefined,
        userId: undefined
      },
      // 班组操作
      workGroupOperateTitle: undefined,
      // 班组操作对话框打开标志
      workGroupOperateDialogOpen: false,
      // 班组操作表单
      workGroupOperateForm: {
        id: undefined,
        processId: undefined,
        equipmentId: undefined,
        userId: undefined,
        userIdList: [],
        remark: undefined
      },
      // 班组操作校验规则
      workGroupOperateRules: {
        userIdList: [
          {
            required: true,
            message: '用户不能为空',
            trigger: 'blur'
          }
        ],
        userId: [
          {
            required: true,
            message: '用户不能为空',
            trigger: 'blur'
          }
        ],
      },
      // 班组列表
      workGroupList: undefined,
      // 班组列表总数
      workGroupListTotal: 0,
      userSelect: [],
      processSelect: [],
      equipmentSelect: [],
      showUserIdList: false,
      showUserId: false
    };
  },
  mounted() {
    this.getWorkGroupList();
    this.getEquipmentSelect();
    this.getProcessSelect();
    this.getUserSelect();
  },
  methods: {
    // 获取班组列表
    getWorkGroupList() {
      getWorkGroupList(this.workGroupQueryParams).then(response => {
        this.workGroupList = response.data.list;
        this.workGroupListTotal = response.data.total;
        this.loading = false;
      })
    },

    getEquipmentSelect(){
      getEquipmentSelect().then(response => {
        this.equipmentSelect = response.data;
      })
    },

    getProcessSelect(){
      getProcessSelect().then(response => {
        this.processSelect = response.data;
      })
    },

    getUserSelect(){
      getUserSelect().then(response => {
        this.userSelect = response.data;
      })
    },

    // 班组搜索事件
    handleWorkGroupQuery() {
      this.workGroupQueryParams.pageNum = 1;
      this.getWorkGroupList();
    },

    // 重置班组搜索表单
    resetWorkGroupQueryForm() {
      this.resetForm("workGroupQueryForm");
      this.getWorkGroupList();
    },

    // 添加班组
    handleAddWorkGroup() {
      this.resetWorkGroupOperateForm();
      this.workGroupOperateTitle = '添加班组';
      this.workGroupOperateDialogOpen = true;
      this.showUserIdList = true;
      this.showUserId = false;
    },

    // 重置班组操作表单
    resetWorkGroupOperateForm() {
      this.workGroupOperateForm = {
        id: undefined,
        processId: undefined,
        equipmentId: undefined,
        userId: undefined,
        userIdList: [],
        remark: undefined
      }
      this.resetForm('workGroupOperateRef');
    },

    // 班组操作对话框确认按钮-添加或更新班组
    addOrUpdateWorkGroup() {
      if (this.workGroupOperateForm.id) {
        this.workGroupOperateForm.userIdList = [0];//为了叫用户显示必填，后台无处理
      }else{
        this.workGroupOperateForm.userId = 0;//为了叫用户显示必填，后台无处理
      }
      this.$refs['workGroupOperateRef'].validate(valid => {
        if (valid) {
          if (this.workGroupOperateForm.id) {
            // 修改班组
            updateWorkGroup(this.workGroupOperateForm).then(response => {
              this.$modal.msgSuccess("修改班组成功");
              this.workGroupOperateDialogOpen = false;
              this.getWorkGroupList();
            })
          } else {
            // 添加班组
            addWorkGroup(this.workGroupOperateForm).then(response => {
              this.$modal.msgSuccess("添加班组成功");
              this.workGroupOperateDialogOpen = false;
              this.getWorkGroupList();
            })
          }
        }
      })
    },
    handleUpdateWorkGroup(row) {
      this.resetWorkGroupOperateForm();
      this.workGroupOperateForm = row;
      this.workGroupOperateTitle = '修改班组信息';
      this.workGroupOperateDialogOpen = true;
      this.showUserIdList = false;
      this.showUserId = true;
    },

    // 班组操作对话框取消按钮
    cancelAddOrUpdateWorkGroup() {
      this.resetWorkGroupOperateForm();
      this.workGroupOperateDialogOpen = false;
      this.getWorkGroupList();
    },

    // 删除
    handleDeleteWorkGroup(row) {
      this.$modal.confirm('是否确认删除该班组？').then(function () {
        return deleteWorkGroup(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除班组成功");
        this.getWorkGroupList();
      })
    }
  }
}
</script>

