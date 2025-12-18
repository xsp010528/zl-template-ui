<template>
  <div class="app-container">

    <!-- 采购订单查询表单 -->
    <el-form :model="purchaseOrderQueryParams" ref="purchaseOrderQueryForm" :inline="true" key="1">
      <el-form-item label="编码" prop="code">
        <el-input
            v-model="purchaseOrderQueryParams.code"
            placeholder="请输入采购订单编码"
            clearable
            @keyup.enter="handlePurchaseOrderQuery"
        />
      </el-form-item>
      <el-form-item label="物料" prop="materialId">
        <el-select-v2
            v-model="purchaseOrderQueryParams.materialId"
            filterable
            :options="materialSelect"
            style="width: 400px"
            clearable
            placeholder="请选择物料">
        </el-select-v2>
      </el-form-item>
      <el-form-item label="交货日期" prop="deliveryTime">
        <el-date-picker
            v-model="purchaseOrderQueryParams.deliveryTime"
            type="date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            placeholder="请选择交货日期"
            style="width: 90%"
        />
      </el-form-item>

    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handlePurchaseOrderQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetPurchaseOrderQueryForm">重置</el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>

    <!-- 采购订单表格 -->
    <el-table v-loading="loading" :data="purchaseOrderList" stripe border>
      <el-table-column label="采购订单编码" align="center" key="code" prop="code"/>
      <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
      <el-table-column label="批号" align="center" key="lot" prop="lot"/>
      <el-table-column label="交货时间" align="center" key="deliveryTime" prop="deliveryTime"/>
      <el-table-column label="状态" align="center" key="status" prop="status">
        <template #default="scope">
          <el-tag
              v-if="scope.row.status === 0"
              class="ml-2"
              effect="light"
              type="info">
            待审核
          </el-tag>
          <el-tag
              v-else-if="scope.row.status === 1"
              class="ml-2"
              effect="light"
              type="">
            已审核
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="数据类型" align="center" key="dataType" prop="dataType">
        <template #default="scope">
          <el-tag class="ml-2" type="info" v-if="scope.row.dataType === 0">系统</el-tag>
          <el-tag class="ml-2" type="success" v-if="scope.row.dataType === 1">用户</el-tag>
          <el-tag class="ml-2" type="warning" v-if="scope.row.dataType === 2">三方</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
    </el-table>
    <pagination
        :total="purchaseOrderListTotal"
        v-model:page="purchaseOrderQueryParams.pageNum"
        v-model:limit="purchaseOrderQueryParams.pageSize"
        @pagination="getPurchaseOrderList"
    />

  </div>
</template>

<script>
import {getPurchaseOrderList} from "@/api/purchase/purchaseOrder.js";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
import {getMaterialSelect} from "@/api/factory/material/material.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 采购订单查询参数
      purchaseOrderQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        sourceStockId: undefined,
        targetStockId: undefined,
        materialId: undefined,
        deliveryTime: undefined
      },
      // 采购订单列表
      purchaseOrderList: undefined,
      // 采购订单列表总数
      purchaseOrderListTotal: 0,
      //物料下拉
      materialSelect: [],

      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,

    };
  },
  mounted() {
    this.getPurchaseOrderList();
    this.getMaterialSelect();
  },
  methods: {
    // 获取采购订单列表
    getPurchaseOrderList() {
      getPurchaseOrderList(this.purchaseOrderQueryParams).then(response => {
        this.purchaseOrderList = response.data.list;
        this.purchaseOrderListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("PURCHASE_ORDER").then(response => {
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


    // 获取物料下拉
    getMaterialSelect() {
      getMaterialSelect().then(response => {
        response.data.forEach(material => {
          this.materialSelect.push({
            value: material.id,
            label: material.code + ' [' + material.name + ']' + ' [' + material.specification + ']'
          })
        });
      })
    },

    // 采购订单搜索事件
    handlePurchaseOrderQuery() {
      this.purchaseOrderQueryParams.pageNum = 1;
      this.getPurchaseOrderList();
    },

    // 重置采购订单搜索表单
    resetPurchaseOrderQueryForm() {
      this.resetForm("purchaseOrderQueryForm");
      this.getPurchaseOrderList();
    },



  }
}
</script>
