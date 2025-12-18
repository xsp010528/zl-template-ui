<template>
    <div class="app-container">
      <!-- 采购退料单查询表单 -->
      <el-form :model="purchaseOutStockQueryParams" ref="purchaseOutStockQueryForm" :inline="true" label-width="70px" key="1">
        <el-form-item label="单据编码" prop="code">
          <el-input
              v-model="purchaseOutStockQueryParams.code"
              placeholder="请输入单据编码"
              clearable
              style="width: 190px"
              @keyup.enter="handlePurchaseOutStockQuery"
          />
        </el-form-item>
        <el-form-item label="供应商" prop="supplierId">
          <el-select
              v-model="purchaseOutStockQueryParams.supplierId"
              placeholder="请选择供应商"
              clearable
              filterable
          >
            <el-option
                v-for="item in supplierSelect"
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
          <el-button
              type="primary"
              plain
              icon="Search"
              @click="handlePurchaseOutStockQuery"
          >搜索
          </el-button>
          <el-button
              plain
              type="primary"
              icon="Refresh"
              @click="resetPurchaseOutStockQueryForm"
          >重置
          </el-button>
        </el-col>
        <el-col :span="8">
          <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </el-button>
        </el-col>
      </el-row>

      <!-- 采购退料单表格 -->
      <el-table v-loading="loading" :data="purchaseOutStockList" stripe border>
        <el-table-column label="采购退料单编码" align="center" key="code" prop="code"/>
        <el-table-column label="供应商名称" align="center" key="supplierName" prop="supplierName"/>
<!--        <el-table-column label="数据类型" align="center" key="dataType" prop="dataType">-->
<!--          <template #default="scope">-->
<!--            <el-tag class="ml-2" type="info" v-if="scope.row.dataType === 0">系统</el-tag>-->
<!--            <el-tag class="ml-2" type="success" v-if="scope.row.dataType === 1">用户</el-tag>-->
<!--            <el-tag class="ml-2" type="warning" v-if="scope.row.dataType === 2">三方</el-tag>-->
<!--          </template>-->
<!--        </el-table-column>-->
        <el-table-column label="采购退料单状态" align="center" key="status" prop="status">
          <template #default="scope">
            <el-tag
                v-if="scope.row.status === 1"
                class="ml-2"
                effect="light"
                type="">
              已审核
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
        <el-table-column label="单据日期" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column fixed="right" label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewPurchaseOutStock(scope.row)">
              查看明细
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="purchaseOutStockListTotal"
          v-model:page="purchaseOutStockQueryParams.pageNum"
          v-model:limit="purchaseOutStockQueryParams.pageSize"
          @pagination="getPurchaseOutStockList"
      />


      <!-- 采购退料单查看对话框 -->
      <el-dialog title="查看单据" v-model="purchaseOutStockViewDialogOpen" width="1400px" append-to-body
                 draggable>
        <el-form ref="purchaseOutStockViewRef" :model="purchaseOutStockViewForm" label-width="80px">
            <el-row>
            <el-col :span="8">
              <el-form-item label="单据编码" prop="code">
                <el-input disabled v-model="purchaseOutStockViewForm.code" style="width: 90%" placeholder="请输入单据编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="供应商" prop="supplierId">
                <el-select
                    v-model="purchaseOutStockViewForm.supplierId"
                    placeholder="请选择供应商"
                    clearable
                    filterable
                    disabled
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in supplierSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="purchaseOutStockViewForm.remark" style="width: 97%" type="textarea" disabled
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">单据明细</el-divider>
        <el-table :data="purchaseOutStockViewForm.purchaseOutStockDetailList" fit stripe border>
          <el-table-column label="采购订单编码(可空)" align="center" key="purchaseOrderCode" prop="quantity"/>
          <el-table-column label="采购入库单编码(可空)" align="center" key="purchaseInStockOrderCode" prop="purchaseInStockOrderCode"/>
          <el-table-column label="仓库名称" align="center" key="stockName" prop="stockName"/>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
          <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
          <el-table-column label="批次号" align="center" key="lot" prop="lot"/>
          <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewPurchaseOutStock">取 消</el-button>
          </div>
        </template>
      </el-dialog>

    </div>
  </template>

  <script>

  import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
  import {getSupplierSelect} from "@/api/purchase/supplier.js";
  import {getPurchaseOutStockDetailList, getPurchaseOutStockList} from "@/api/purchase/purchaseReturnStockOrder.js";
  import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
  import {getMaterialSelect} from "@/api/factory/material/material.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 采购退料单查询参数
        purchaseOutStockQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          supplierId: undefined,
          status: undefined,
        },
        // 采购退料单列表
        purchaseOutStockList: undefined,
        // 采购退料单列表总数
        purchaseOutStockListTotal: 0,
        //单位下拉
        unitSelect:[],
        // 客商下拉
        supplierSelect: [],
        // 物料下拉
        materialSelect: [],
        // 单据查看对话框打开标志
        purchaseOutStockViewDialogOpen: false,
        // 单据查看表单
        purchaseOutStockViewForm: {
          code: undefined,
          supplierId: undefined,
          remark: undefined,
          purchaseOutStockDetailList: []
        },

        //同步状态
        statusName: undefined,
        //同步时间
        lastSyncTime: undefined,

      };
    },

    mounted() {
      this.getPurchaseOutStockList();
      this.getSupplierSelect();
      this.getMaterialSelect();
      this.getUnitSelect();
    },
    methods: {
      // 获取采购退料单列表
      getPurchaseOutStockList() {
        getPurchaseOutStockList(this.purchaseOutStockQueryParams).then(response => {
          this.purchaseOutStockList = response.data.list;
          this.purchaseOutStockListTotal = response.data.total;
          this.loading = false;
        })

        getSyncStatusByOrderKey("PURCHASE_RETURN_STOCK_ORDER").then(response => {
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

      getUnitSelect(){
        getBaseUnitSelect().then(response => {
          this.unitSelect = response.data;
        })
      },

      // 获取客商下拉
      getSupplierSelect() {
        getSupplierSelect().then(response => {
          this.supplierSelect = response.data;
        })
      },

      // 获取物料下拉
      getMaterialSelect() {
        getMaterialSelect().then(response => {
          response.data.forEach(material => {
            this.materialSelect.push({
              value: material.id,
              label: material.code + ' [' + material.name + ']'
            })
          });
        })
      },

      // 采购退料单搜索事件
      handlePurchaseOutStockQuery() {
        this.purchaseOutStockQueryParams.pageNum = 1;
        this.getPurchaseOutStockList();
      },

      // 重置采购退料单搜索表单
      resetPurchaseOutStockQueryForm() {
        this.resetForm("purchaseOutStockQueryForm");
        this.getPurchaseOutStockList();
      },


      // 重置采购退料单查看表单
      resetPurchaseOutStockViewForm() {
        this.purchaseOutStockViewForm = {
          code: undefined,
          supplierId: undefined,
          remark: undefined,
          purchaseOutStockDetailList: []
        }
        this.resetForm('purchaseOutStockViewRef');
      },


      // 查看采购退料单
      handleViewPurchaseOutStock(row) {
        this.resetPurchaseOutStockViewForm();
        getPurchaseOutStockDetailList(row.id).then(response => {
          this.purchaseOutStockViewForm = {
            code: row.code,
            supplierId: row.supplierId,
            remark: row.remark,
            purchaseOutStockDetailList: response.data
          };
          this.purchaseOutStockViewDialogOpen = true;
        })
      },


      // 取消查看单据
      cancelViewPurchaseOutStock() {
        this.resetPurchaseOutStockViewForm();
        this.purchaseOutStockViewDialogOpen = false;
      },





    }
  }
  </script>
