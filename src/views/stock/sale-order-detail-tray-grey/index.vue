<template>
  <div class="app-container">
    <!-- 查询表单 -->
    <el-form :model="queryParams" :inline="true" key="1">
      <el-form-item label="仓库">
        <el-select
            v-model="queryParams.stockId"
            placeholder="请选择当前位置"
            clearable
            filterable
            style="width: 160px"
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
    <el-row :gutter="10" class="mb8">
      <el-button plain type="primary" icon="Search" @click="handleOrderQuery">搜索</el-button>
    </el-row>
    <!-- 设备类别表格 -->
    <el-table v-loading="loading" :data="orderList" stripe border>
      <el-table-column label="数量" align="center" key="groupSum" prop="groupSum"/>
      <el-table-column label="销售订单编码" align="center" key="saleOrderCode" prop="saleOrderCode"/>
      <el-table-column label="客户名称" align="center" key="customerName" prop="customerName"/>
      <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="毛高" align="center" key="pileHeight" prop="pileHeight"/>
      <el-table-column label="克重" align="center" key="gramWeight" prop="gramWeight"/>
      <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>
      <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
      <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
      <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
      <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp"/>
      <el-table-column label="烫光" align="center" key="lustring" prop="lustring"/>
      <el-table-column label="刷毛" align="center" key="brushing" prop="brushing"/>
      <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleViewOrderDetail(scope.row)"
          >
            详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
<!--    @pagination="getEquipmentCategoryList"-->
    <pagination
        :total="orderListTotal"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"

    />
    <el-dialog title="查看明细" v-model="orderViewDialogOpen" width="1400px" append-to-body
               draggable>
      <el-table :data="orderDetailList" fit stripe border>
        <el-table-column label="托盘编码" align="center" key="trayCode" prop="trayCode"/>
        <el-table-column label="坯布编码" align="center" key="greyCode" prop="greyCode"/>
        <el-table-column label="长度" align="center" key="quantity" prop="quantity"/>
      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelViewDetail">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getStockSelect,firstFloorGreyQuery,orderDetailOfTray
} from "@/api/stock/saleOrderDetailTrayGrey";
export default {
  data() {
    return {
      // 总条数
      total: 0,
      // 查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        stockId: undefined,
      },
      detailQueryParams: {
        stockId: undefined,
        saleOrderDetailId: undefined,
      },
      // 单据列表
      orderList: undefined,
      orderDetailList: [],
      //列表记录总数
      orderListTotal: 0,
      // 仓库下拉
      stockSelect: [],
      // 单据查看对话框打开标志
      orderViewDialogOpen: false,
    }
  },
  mounted() {
    //this.getOrderList();
    this.getStockSelect();
  },
  methods: {
    //获取单据列表信息
    getOrderList() {
      firstFloorGreyQuery(this.queryParams).then(response => {
        this.orderList = response.data.list;
        this.orderListTotal = response.data.total;
      })
    },
    handleOrderQuery() {
      this.queryParams.pageNum = 1;
      this.getOrderList();
    },
    //仓库下拉
    getStockSelect() {
      getStockSelect().then(response => {
        this.stockSelect = response.data;
      })
    },
    // 查看明细
    handleViewOrderDetail(row) {
      this.orderDetailList=[];
      this.detailQueryParams.stockId = row.stockId;
      this.detailQueryParams.saleOrderDetailId = row.saleOrderDetailId;
      orderDetailOfTray(this.detailQueryParams).then(response => {
        this.orderDetailList = response.data;
        this.orderViewDialogOpen = true;
      })
    },
    // 取消查看单据
    cancelViewDetail() {
      this.orderDetailList=[];
      this.orderViewDialogOpen = false;
    },
  }
}
</script>