<template>
  <div class="app-container">

    <!-- 生产入库单查询表单 -->
    <el-form :model="productionInStockOrderQueryParams" ref="productionInStockOrderQueryForm" :inline="true" label-width="68px" key="1">
      <el-form-item label="编码" prop="code">
        <el-input
            v-model="productionInStockOrderQueryParams.code"
            placeholder="请输入生产入库单编码"
            clearable
            @keyup.enter="handleProductionInStockOrderQuery"
        />
      </el-form-item>
      <el-form-item label="物料" prop="materialId">
        <el-select-v2
            v-model="productionInStockOrderQueryParams.materialId"
            filterable
            :options="materialSelect"
            style="width: 400px"
            clearable
            placeholder="请选择物料">
        </el-select-v2>
      </el-form-item>
      <el-form-item label="仓库" prop="stockId">
        <el-select
            v-model="productionInStockOrderQueryParams.stockId"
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
        <el-button plain type="primary" icon="Search" @click="handleProductionInStockOrderQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetProductionInStockOrderQueryForm">重置</el-button>
      </el-col>
    </el-row>


    <!-- 生产入库单表格 -->
    <el-table v-loading="loading" :data="productionInStockOrderList" stripe border>
      <el-table-column label="生产入库单编码" align="center" key="code" prop="code"/>
      <el-table-column label="生产订单编码" align="center" key="productionOrderCode" prop="productionOrderCode"/>
      <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName"/>
      <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
      <el-table-column label="批号" align="center" key="lot" prop="lot"/>
      <el-table-column label="状态" align="center" key="status" prop="status" fixed="right">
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
      <el-table-column label="推送状态" align="center" key="pushStatus" prop="pushStatus"  fixed="right">
        <template #default="scope">
          <el-tag
              v-if="scope.row.pushStatus === 0"
              class="ml-2"
              effect="light"
              type="info">
            待推送
          </el-tag>
          <el-tag
              v-else-if="scope.row.pushStatus === 1"
              class="ml-2"
              effect="light"
              type="">
            保存推送
          </el-tag>
          <el-tag
              v-else-if="scope.row.pushStatus === 2"
              class="ml-2"
              effect="light"
              type="warning">
            提交推送
          </el-tag>
          <el-tag
              v-else-if="scope.row.pushStatus === 3"
              class="ml-2"
              effect="light"
              type="success">
            审核推送
          </el-tag>
          <el-tag
              v-else-if="scope.row.pushStatus === 4"
              class="ml-2"
              effect="light"
              type="danger">
            推送失败
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center" fixed="right">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleViewPickOrder(scope.row)"
          >
            查看领料详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="productionInStockOrderListTotal"
        v-model:page="productionInStockOrderQueryParams.pageNum"
        v-model:limit="productionInStockOrderQueryParams.pageSize"
        @pagination="getProductionInStockOrderList"
    />

    <el-dialog :title="viewPickOrderTitle" v-model="viewPickOrderDialog" width="1200px" append-to-body>
      <el-table v-loading="loading" :data="productionPickOrderList" stripe border>
        <el-table-column label="生产订单编码" align="center" prop="productionOrderCode"/>
        <el-table-column label="仓库" align="center" prop="stockName"/>
        <el-table-column label="工序" align="center" prop="processName"/>
        <el-table-column label="产品编码" align="center" prop="materialCode"/>
        <el-table-column label="产品名称" align="center" prop="materialName"/>
        <el-table-column label="规格型号" align="center" prop="specification"/>
        <el-table-column label="单位" align="center" prop="unitName"/>
        <el-table-column label="实际领料数量" align="center" key="actualQuantity" prop="actualQuantity"/>
        <el-table-column label="应领数量" align="center" key="quantity" prop="quantity" width="110"/>
        <el-table-column label="明细状态" align="center" key="detailStatus" prop="detailStatus">
          <template #default="scope">
            <el-tag
                v-if="scope.row.detailStatus === 0"
                class="ml-2"
                effect="light"
                type="info">
              未领料
            </el-tag>
            <el-tag
                v-else-if="scope.row.detailStatus === 1"
                class="ml-2"
                effect="plain"
                type="warning">
              部分领料
            </el-tag>
            <el-tag
                v-else-if="scope.row.detailStatus === 2"
                class="ml-2"
                effect="light"
                type="success">
              全部领料
            </el-tag>
          </template>
        </el-table-column>
<!--        <el-table-column label="状态" align="center" key="status" prop="status">-->
<!--          <template #default="scope">-->
<!--            <el-tag-->
<!--                v-if="scope.row.status === 0"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="info">-->
<!--              待审核-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.status === 1"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="">-->
<!--              已审核-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.status === 2"-->
<!--                class="ml-2"-->
<!--                effect="plain"-->
<!--                type="warning">-->
<!--              部分领料-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.status === 3"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="success">-->
<!--              全部领料-->
<!--            </el-tag>-->
<!--          </template>-->
<!--        </el-table-column>-->
<!--        <el-table-column label="推送状态" align="center" key="pushStatus" prop="pushStatus"  >-->
<!--          <template #default="scope">-->
<!--            <el-tag-->
<!--                v-if="scope.row.pushStatus === 0"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="info">-->
<!--              待推送-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.pushStatus === 1"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="">-->
<!--              保存推送-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.pushStatus === 2"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="success">-->
<!--              提交推送-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.pushStatus === 3"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="success">-->
<!--              审核推送-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-if="scope.row.pushStatus === 4"-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="success">-->
<!--              推送失败-->
<!--            </el-tag>-->
<!--            <el-tag-->
<!--                v-else-->
<!--                class="ml-2"-->
<!--                effect="light"-->
<!--                type="">-->
<!--              未知-->
<!--            </el-tag>-->
<!--          </template>-->
<!--        </el-table-column>-->

        <el-table-column label="备注" align="center" prop="remark"/>
      </el-table>
      <template #footer >
        <div class="dialog-footer">
          <el-button @click="viewPickOrderCancel">取 消</el-button>
        </div>
      </template>

    </el-dialog>


  </div>
</template>

<script>
import {getProductionInStockOrderList} from "@/api/stock/productionInStockOrder.js";
import {getStockSelect} from "@/api/stock/stock.js";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
import {getMaterialSelect} from "@/api/factory/material/material.js";
import {listByInStockId} from "@/api/stock/productionPickOrder.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 生产入库单查询参数
      productionInStockOrderQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        stockId: undefined,
        materialId: undefined,
      },
      // 生产入库单列表
      productionInStockOrderList: undefined,
      // 生产入库单列表总数
      productionInStockOrderListTotal: 0,
      //仓库下拉
      stockSelect: [],
      //物料下拉
      materialSelect: [],
      viewPickOrderTitle: "",
      viewPickOrderDialog: false,
      productionPickOrderList: []
    };
  },
  mounted() {
    this.getProductionInStockOrderList();
    this.getStockSelect();
    this.getMaterialSelect();
  },
  methods: {
    // 获取生产入库单列表
    getProductionInStockOrderList() {
      getProductionInStockOrderList(this.productionInStockOrderQueryParams).then(response => {
        this.productionInStockOrderList = response.data.list;
        this.productionInStockOrderListTotal = response.data.total;
        this.loading = false;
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

    // 生产入库单搜索事件
    handleProductionInStockOrderQuery() {
      this.productionInStockOrderQueryParams.pageNum = 1;
      this.getProductionInStockOrderList();
    },

    // 重置生产入库单搜索表单
    resetProductionInStockOrderQueryForm() {
      this.resetForm("productionInStockOrderQueryForm");
      this.getProductionInStockOrderList();
    },

    //查看领料详情
    handleViewPickOrder(row){
      listByInStockId({productionInStockOrderId: row.id}).then(res => {
        this.productionPickOrderList = res.data;
        this.viewPickOrderDialog = true;
        this.viewPickOrderTitle = "关联的生产领料单";
      })
    },

    viewPickOrderCancel(){
      this.viewPickOrderDialog = false;
      this.viewPickOrderTitle = "";
    }



  }
}
</script>
