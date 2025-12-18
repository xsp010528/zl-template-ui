<template>
  <div class="app-container">
    <!-- 供应商查询表单 -->
    <el-form :model="supplierQueryParams" ref="supplierQueryForm" :inline="true" key="1">
      <el-form-item label="供应商编码" prop="code">
        <el-input
            v-model="supplierQueryParams.code"
            placeholder="请输入供应商编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleSupplierQuery"
        />
      </el-form-item>
      <el-form-item label="供应商名称" prop="name">
        <el-input
            v-model="supplierQueryParams.name"
            placeholder="请输入供应商名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleSupplierQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleSupplierQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetSupplierQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddSupplier"
        >新增
        </el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>


    <!-- 供应商表格 -->
    <el-table v-loading="loading" :data="supplierList" stripe border>
      <el-table-column label="供应商编码" align="center" key="code" prop="code"/>
      <el-table-column label="供应商名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateSupplier(scope.row)"
          >
            修改
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="supplierListTotal"
        v-model:page="supplierQueryParams.pageNum"
        v-model:limit="supplierQueryParams.pageSize"
        @pagination="getSupplierList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="supplierOperateTitle" v-model="supplierOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="supplierOperateRef" :model="supplierOperateForm"
               :rules="supplierOperateRules" label-width="100px">

        <el-form-item label="供应商编码" prop="code" label-width="100px">
          <el-input :disabled="supplierOperateForm.id != null" v-model="supplierOperateForm.code" placeholder="请输入供应商编码" />
        </el-form-item>
        <el-form-item label="供应商名称" prop="name" label-width="100px">
          <el-input v-model="supplierOperateForm.name" placeholder="请输入供应商名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="supplierOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateSupplier">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateSupplier">确 定</el-button>
        </div>
      </template>
    </el-dialog>


  </div>
</template>

<script>

import {addSupplier, getSupplierList, updateSupplier} from "@/api/purchase/supplier.js";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 供应商查询参数
      supplierQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
      },

      // 供应商操作
      supplierOperateTitle: undefined,
      // 供应商操作对话框打开标志
      supplierOperateDialogOpen: false,
      // 供应商操作表单
      supplierOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // 供应商操作校验规则
      supplierOperateRules: {
        code: [
          {
            required: true,
            message: '编码不能为空',
            trigger: 'blur'
          }
        ],
        name: [
          {
            required: true,
            message: '名称不能为空',
            trigger: 'blur'
          }
        ],
      },
      // 供应商列表
      supplierList: undefined,
      // 供应商列表总数
      supplierListTotal: 0,
      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,
    };
  },
  mounted() {
    this.getSupplierList();
  },
  methods: {
    // 获取供应商列表
    getSupplierList() {
      getSupplierList(this.supplierQueryParams).then(response => {
        this.supplierList = response.data.list;
        this.supplierListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("SUPPLIER").then(response => {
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

    // 供应商搜索事件
    handleSupplierQuery() {
      this.supplierQueryParams.pageNum = 1;
      this.getSupplierList();
    },

    // 重置供应商搜索表单
    resetSupplierQueryForm() {
      this.resetForm("supplierQueryForm");
      this.getSupplierList();
    },

    // 添加供应商
    handleAddSupplier() {
      this.resetSupplierOperateForm();
      this.supplierOperateTitle = '添加供应商';
      this.supplierOperateDialogOpen = true;
    },

    // 重置供应商操作表单
    resetSupplierOperateForm() {
      this.supplierOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('supplierOperateRef');
    },

    // 供应商操作对话框确认按钮-添加或更新供应商
    addOrUpdateSupplier() {
      this.$refs['supplierOperateRef'].validate(valid => {
        if (valid) {
          if (this.supplierOperateForm.id) {
            // 修改供应商
            updateSupplier(this.supplierOperateForm).then(response => {
              this.$modal.msgSuccess("修改供应商成功");
              this.supplierOperateDialogOpen = false;
              this.getSupplierList();
            })
          } else {
            // 添加供应商
            addSupplier(this.supplierOperateForm).then(response => {
              this.$modal.msgSuccess("添加供应商成功");
              this.supplierOperateDialogOpen = false;
              this.getSupplierList();
            })
          }
        }
      })
    },
    handleUpdateSupplier(row) {
      this.resetSupplierOperateForm();
      this.supplierOperateForm = row;
      this.supplierOperateTitle = '修改供应商信息';
      this.supplierOperateDialogOpen = true;
    },

    // 供应商操作对话框取消按钮
    cancelAddOrUpdateSupplier() {
      this.resetSupplierOperateForm();
      this.supplierOperateDialogOpen = false;
    },



  }
}
</script>
