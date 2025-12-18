<template>
  <div class="app-container">

    <!-- 其他入库单查询表单 -->
    <el-form :model="inventoryQueryParams" ref="inventoryQueryForm" :inline="true" label-width="68px" key="1">
      <el-form-item label="物料" prop="materialId">
        <el-select-v2
            v-model="inventoryQueryParams.materialId"
            filterable
            :options="materialSelect"
            style="width: 400px"
            clearable
            placeholder="请选择物料">
        </el-select-v2>
      </el-form-item>
      <el-form-item label="仓库" prop="stockId">
        <el-select
            v-model="inventoryQueryParams.stockId"
            placeholder="请选择仓库"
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
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleInventoryQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetInventoryQueryForm">重置</el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>


    <!-- 其他入库单表格 -->
    <el-table v-loading="loading" :data="inventoryList" stripe border>
      <el-table-column label="仓库编码" align="center" key="stockCode" prop="stockCode"/>
      <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName"/>
      <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
      <el-table-column label="批号" align="center" key="lot" prop="lot"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
    </el-table>
    <pagination
        :total="inventoryListTotal"
        v-model:page="inventoryQueryParams.pageNum"
        v-model:limit="inventoryQueryParams.pageSize"
        @pagination="getInventoryList"
    />

  </div>
</template>

<script>
import {getInventoryList} from "@/api/stock/inventory.js";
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
      // 其他入库单查询参数
      inventoryQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        stockId: undefined,
        materialId: undefined,
      },
      // 其他入库单列表
      inventoryList: undefined,
      // 其他入库单列表总数
      inventoryListTotal: 0,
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
    this.getInventoryList();
    this.getStockSelect();
    this.getMaterialSelect();
  },
  methods: {
    // 获取其他入库单列表
    getInventoryList() {
      getInventoryList(this.inventoryQueryParams).then(response => {
        this.inventoryList = response.data.list;
        this.inventoryListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("INVENTORY").then(response => {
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

    // 其他入库单搜索事件
    handleInventoryQuery() {
      this.inventoryQueryParams.pageNum = 1;
      this.getInventoryList();
    },

    // 重置其他入库单搜索表单
    resetInventoryQueryForm() {
      this.resetForm("inventoryQueryForm");
      this.getInventoryList();
    },



  }
}
</script>
