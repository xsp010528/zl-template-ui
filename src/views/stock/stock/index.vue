<template>
  <div class="app-container">

    <!-- 仓库查询表单 -->
    <el-form :model="stockQueryParams" ref="stockQueryForm" :inline="true" label-width="68px" key="1">
      <el-form-item label="仓库编码" prop="code">
        <el-input
            v-model="stockQueryParams.code"
            placeholder="请输入仓库编码"
            clearable
            @keyup.enter="handleStockQuery"
        />
      </el-form-item>
      <el-form-item label="仓库名称" prop="name">
        <el-input
            v-model="stockQueryParams.name"
            placeholder="请输入仓库名称"
            clearable
            @keyup.enter="handleStockQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleStockQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetStockQueryForm">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
      <el-button plain type="primary" icon="Search" @click="handleDirectTransferOrderQuery">搜索</el-button>
      <el-button plain type="primary" icon="Refresh" @click="resetDirectTransferOrderQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddStock"
        >新增
        </el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>


    <!-- 仓库表格 -->
    <el-table v-loading="loading" :data="stockList" stripe border>
      <el-table-column label="仓库编码" align="center" key="code" prop="code"/>
      <el-table-column label="仓库名称" align="center" key="name" prop="name"/>
      <el-table-column label="数据类型" align="center" key="dataType" prop="dataType">
        <template #default="scope">
          <el-tag class="ml-2" type="info" v-if="scope.row.dataType === 0">系统</el-tag>
          <el-tag class="ml-2" type="success" v-if="scope.row.dataType === 1">用户</el-tag>
          <el-tag class="ml-2" type="warning" v-if="scope.row.dataType === 2">ERP</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateStock(scope.row)">
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteStock(scope.row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="stockListTotal"
        v-model:page="stockQueryParams.pageNum"
        v-model:limit="stockQueryParams.pageSize"
        @pagination="getStockList"
    />

    <!-- 添加或修改仓库配置对话框 -->
    <el-dialog :title="stockOperateTitle" v-model="stockOperateDialogOpen" width="500px" append-to-body
               draggable>
      <el-form ref="stockOperateRef" :model="stockOperateForm" :rules="stockOperateRules"
               label-width="110px">
        <el-form-item label="仓库编码" prop="code">
          <el-input :disabled="stockOperateForm.id != null" v-model="stockOperateForm.code" style="width: 90%" placeholder="请输入仓库编码"/>
        </el-form-item>
        <el-form-item label="仓库名称" prop="name">
          <el-input v-model="stockOperateForm.name" style="width: 90%" placeholder="请输入仓库名称"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="stockOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateStock">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateStock">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getStockList,
  addStock,
  updateStock,
  deleteStock,
} from '@/api/stock/stock';
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 仓库查询参数
      stockQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined
      },
      // 仓库列表
      stockList: undefined,
      // 仓库列表总数
      stockListTotal: 0,
      userSelect: [],
      // 仓库操作
      stockOperateTitle: undefined,
      // 仓库操作对话框打开标志
      stockOperateDialogOpen: false,
      // 仓库操作表单
      stockOperateForm: {
        id: undefined,
        type: undefined,
        // principalId: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // 仓库操作校验规则
      stockOperateRules: {
        code: [
          {
            required: true,
            message: '仓库编码不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 20,
            message: '长度需介于1和20之间',
            trigger: 'blur'
          }
        ],
        name: [
          {
            required: true,
            message: '仓库名称不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 20,
            message: '长度需介于1和20之间',
            trigger: 'blur'
          }
        ],
      },
      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,

    };
  },
  mounted() {
    this.getStockList();
  },
  methods: {
    // 获取仓库列表
    getStockList() {
      getStockList(this.stockQueryParams).then(response => {
        this.stockList = response.data.list;
        this.stockListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("STOCK").then(response => {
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

    // 仓库搜索事件
    handleStockQuery() {
      this.stockQueryParams.pageNum = 1;
      this.getStockList();
    },

    // 重置仓库搜索表单
    resetStockQueryForm() {
      this.resetForm("stockQueryForm");
      this.getStockList();
    },

    // 重置仓库操作表单
    resetStockOperateForm() {
      this.stockOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('stockOperateRef');
    },

    // 添加仓库按钮
    handleAddStock() {
      this.resetStockOperateForm();
      this.stockOperateTitle = '添加仓库';
      this.stockOperateDialogOpen = true;
    },

    // 修改仓库按钮
    handleUpdateStock(row) {
      this.resetStockOperateForm();
      this.stockOperateTitle = '修改仓库信息';
      this.stockOperateForm = row;
      this.stockOperateDialogOpen = true;
    },

    // 删除仓库按钮
    handleDeleteStock(row) {
      this.$modal.confirm('是否确认删除该仓库？').then(function () {
        return deleteStock(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除仓库成功");
        this.getStockList();
      })
    },

    // 仓库操作对话框确认按钮-添加或更新仓库
    addOrUpdateStock() {
      this.$refs['stockOperateRef'].validate(valid => {
        if (valid) {
          if (this.stockOperateForm.id) {
            // 修改仓库信息
            updateStock(this.stockOperateForm).then(response => {
              this.$modal.msgSuccess("修改仓库信息成功");
              this.stockOperateDialogOpen = false;
              this.getStockList();
            })
          } else {
            // 添加仓库
            addStock(this.stockOperateForm).then(response => {
              this.$modal.msgSuccess("添加仓库成功");
              this.stockOperateDialogOpen = false;
              this.getStockList();
            })
          }
        }
      })
    },

    // 仓库操作对话框取消按钮
    cancelAddOrUpdateStock() {
      this.resetStockOperateForm();
      this.stockOperateDialogOpen = false;
      this.getStockList();
    }
  }
}
</script>
