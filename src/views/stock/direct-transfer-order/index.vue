<template>
  <div class="app-container">

    <!-- 直接调拨单查询表单 -->
    <el-form :model="directTransferOrderQueryParams" ref="directTransferOrderQueryForm" :inline="true" label-width="68px" key="1">
      <el-form-item label="编码" prop="code">
        <el-input
            v-model="directTransferOrderQueryParams.code"
            placeholder="请输入直接调拨单编码"
            clearable
            @keyup.enter="handleDirectTransferOrderQuery"
        />
      </el-form-item>
      <el-form-item label="物料" prop="materialId">
        <el-select-v2
            v-model="directTransferOrderQueryParams.materialId"
            filterable
            :options="materialSelect"
            style="width: 400px"
            clearable
            placeholder="请选择物料">
        </el-select-v2>
      </el-form-item>
      <el-form-item label="源仓库" prop="sourceStockId">
        <el-select
            v-model="directTransferOrderQueryParams.sourceStockId"
            placeholder="请选择源仓库"
            clearable
            filterable
        >
          <el-option
              v-for="item in stockSelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="目标仓库" prop="targetStockId">
        <el-select
            v-model="directTransferOrderQueryParams.targetStockId"
            placeholder="请选择目标仓库"
            clearable
            filterable
        >
          <el-option
              v-for="item in stockSelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
<!--      <el-form-item>-->
<!--        <el-button type="primary" icon="Search" @click="handleDirectTransferOrderQuery">搜索</el-button>-->
<!--        <el-button icon="Refresh" @click="resetDirectTransferOrderQueryForm">重置</el-button>-->
<!--      </el-form-item>-->
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleDirectTransferOrderQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetDirectTransferOrderQueryForm">重置</el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>


    <!-- 直接调拨单表格 -->
    <el-table v-loading="loading" :data="directTransferOrderList" stripe border>
      <el-table-column label="直接调拨单编码" align="center" key="code" prop="code"/>
      <el-table-column label="源仓库名称" align="center" key="sourceStockName" prop="sourceStockName"/>
      <el-table-column label="目标仓库名称" align="center" key="targetStockName" prop="targetStockName"/>
      <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
      <el-table-column label="批号" align="center" key="lot" prop="lot"/>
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
          <el-tag class="ml-2" type="warning" v-if="scope.row.dataType === 2">ERP</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
    </el-table>
    <pagination
        :total="directTransferOrderListTotal"
        v-model:page="directTransferOrderQueryParams.pageNum"
        v-model:limit="directTransferOrderQueryParams.pageSize"
        @pagination="getDirectTransferOrderList"
    />

  </div>
</template>

<script>
import {getDirectTransferOrderList} from "@/api/stock/directTransferOrder.js";
import {getStockSelect} from "@/api/stock/stock.js";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
import {getMaterialSelect} from "@/api/factory/material/material.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 直接调拨单查询参数
      directTransferOrderQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        sourceStockId: undefined,
        targetStockId: undefined,
        materialId: undefined,
      },
      // 直接调拨单列表
      directTransferOrderList: undefined,
      // 直接调拨单列表总数
      directTransferOrderListTotal: 0,
      //仓库下拉
      stockSelect: [],
      //物料下拉
      materialSelect: [],
      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,
    };
  },
  mounted() {
    this.getDirectTransferOrderList();
    this.getStockSelect();
    this.getMaterialSelect();
  },
  methods: {
    // 获取直接调拨单列表
    getDirectTransferOrderList() {
      getDirectTransferOrderList(this.directTransferOrderQueryParams).then(response => {
        this.directTransferOrderList = response.data.list;
        this.directTransferOrderListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("DIRECT_TRANSFER_ORDER").then(response => {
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

    getStockSelect(){
      getStockSelect().then(response => {
        this.stockSelect = response.data;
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

    // 直接调拨单搜索事件
    handleDirectTransferOrderQuery() {
      this.directTransferOrderQueryParams.pageNum = 1;
      this.getDirectTransferOrderList();
    },

    // 重置直接调拨单搜索表单
    resetDirectTransferOrderQueryForm() {
      this.resetForm("directTransferOrderQueryForm");
      this.getDirectTransferOrderList();
    },



  }
}
</script>
