<template>
    <div class="app-container">
      <!-- 销售订单查询表单 -->
      <el-form :model="saleOrderQueryParams" ref="saleOrderQueryForm" :inline="true" label-width="70px" key="1">
        <el-form-item label="订单编码" prop="code">
          <el-input
              v-model="saleOrderQueryParams.code"
              placeholder="请输入销售订单编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleSaleOrderQuery"
          />
        </el-form-item>
        <el-form-item label="单据状态" prop="status">
          <el-select
              v-model="saleOrderQueryParams.status"
              placeholder="请选择单据状态"
              clearable
              filterable
          >
            <el-option
                v-for="item in statusSelect"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="客户" prop="customerId">
          <el-select
              v-model="saleOrderQueryParams.customerId"
              placeholder="请选择客户"
              clearable
              filterable
          >
            <el-option
                v-for="item in customerSelect"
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
              @click="handleSaleOrderQuery"
          >搜索
          </el-button>
          <el-button
              plain
              type="primary"
              icon="Refresh"
              @click="resetSaleOrderQueryForm"
          >重置
          </el-button>
<!--          <el-button-->
<!--              type="primary"-->
<!--              plain-->
<!--              icon="Plus"-->
<!--              @click="handleAddSaleOrder"-->
<!--          >新增-->
<!--          </el-button>-->
        </el-col>
        <el-col :span="8">
          <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </el-button>
        </el-col>
      </el-row>

      <!-- 销售订单表格 -->
      <el-table v-loading="loading" :data="saleOrderList" stripe border>
        <el-table-column label="订单编码" align="center" key="code" prop="code"/>
        <el-table-column label="客户" align="center" key="customerName" prop="customerName"/>
        <el-table-column label="数据类型" align="center" key="dataType" prop="dataType">
          <template #default="scope">
            <el-tag class="ml-2" type="info" v-if="scope.row.dataType === 0">系统</el-tag>
            <el-tag class="ml-2" type="success" v-if="scope.row.dataType === 1">用户</el-tag>
            <el-tag class="ml-2" type="warning" v-if="scope.row.dataType === 2">ERP</el-tag>
          </template>
        </el-table-column>

        <el-table-column label="销售订单状态" align="center" key="status" prop="status">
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
            <el-tag
                v-else-if="scope.row.status === 2"
                class="ml-2"
                effect="plain"
                type="warning">
              编制中
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 3"
                class="ml-2"
                effect="light"
                type="warning">
              排程中
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 4"
                class="ml-2"
                effect="dark"
                type="warning">
              待开工
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 5"
                class="ml-2"
                effect="light"
                type="success">
              生产中
            </el-tag>
            <el-tag
                v-else-if="scope.row.status === 6"
                class="ml-2"
                effect="dark"
                type="success">
              已完成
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
        <el-table-column label="是否忽略" align="center" key="del" prop="del">
          <template #default="scope">
            <el-tag class="ml-2" type="" v-if="scope.row.del === 0">否</el-tag>
            <el-tag class="ml-2" type="success" v-if="scope.row.del === 1">是</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="单据日期" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column fixed="right" label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewSaleOrder(scope.row)">
              查看订单
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleIgnore(scope.row)">
              忽略
            </el-button>
<!--            <el-button-->
<!--                :disabled="scope.row.status !== 0"-->
<!--                link-->
<!--                type="primary"-->
<!--                @click="handleAuditOrder(scope.row)"-->
<!--            >-->
<!--              审核订单-->
<!--            </el-button>-->
<!--            <el-button-->
<!--            :disabled="scope.row.status !== 0"-->
<!--                link-->
<!--                type="primary"-->
<!--                @click="handleUpdate(scope.row)"-->
<!--            >-->
<!--              修改订单-->
<!--            </el-button>-->
<!--            <el-button-->
<!--            :disabled="scope.row.status ===5 || scope.row.status ===6"-->
<!--                link-->
<!--                type="primary"-->
<!--                @click="handleDelete(scope.row)"-->
<!--            >-->
<!--              关闭订单-->
<!--            </el-button>-->
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="saleOrderListTotal"
          v-model:page="saleOrderQueryParams.pageNum"
          v-model:limit="saleOrderQueryParams.pageSize"
          @pagination="getSaleOrderList"
      />

      <!-- 销售订单操作对话框 -->
      <el-dialog :title="saleOrderOperateDialogTitle" v-model="saleOrderOperateDialogOpen" width="1000px" append-to-body
                 draggable>
        <el-form ref="saleOrderOperateRef" :model="saleOrderOperateForm" :rules="saleOrderOperateRules"
                 label-width="90px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单编码" prop="code">
                <el-input :disabled="saleOrderOperateForm.saleOrderId !== undefined" v-model="saleOrderOperateForm.code" style="width: 90%" placeholder="请输入单据编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户" prop="customerId">
                <el-select
                    v-model="saleOrderOperateForm.customerId"
                    placeholder="请选择客户"
                    clearable
                    filterable
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in customerSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="国外客户" prop="foreignCustomerId">
                <el-select
                    v-model="saleOrderOperateForm.foreignCustomerId"
                    placeholder="请选择客户"
                    clearable
                    filterable
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in customerSelect"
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
                <el-input v-model="saleOrderOperateForm.remark" style="width: 97%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">单据明细</el-divider>
        <el-button
            type="primary"
            plain
            icon="Plus"
            style="margin-bottom: 20px"
            @click="handleAddSaleOrderDetail"
        >新增
        </el-button>
        <el-table :data="saleOrderOperateForm.saleOrderDetailList" fit stripe border>
          <el-table-column label="产品" align="center" key="materialId" prop="materialId" width="300px">
            <template #default="scope">
              <el-select-v2
                  v-model="scope.row.materialId"
                  filterable
                  :options="materialSelect"
                  placeholder="请选择产品"
                  style="width: 260px">
              </el-select-v2>
            </template>
          </el-table-column>
          <el-table-column label="单位" align="center" key="unitId" prop="unitId" width="150px">
            <template #default="scope">
                <el-select
                v-model="scope.row.unitId"
                placeholder="请选择单位"
                clearable
                filterable
                style="width: 120px"
            >
                <el-option
                    v-for="item in unitSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
                </el-select>
            </template>
          </el-table-column>
          <el-table-column label="数量" align="center" key="quantity" prop="quantity" width="200px">
            <template #default="scope">
              <el-input-number v-model="scope.row.quantity" min="0.01" :precision="2" :step="1"></el-input-number>
            </template>
          </el-table-column>
          <el-table-column label="交货日期" align="center" key="deliveryTime" prop="deliveryTime" width="200px">
            <template #default="scope">
              <el-date-picker
                  v-model="scope.row.deliveryTime"
                  type="datetime"
                  format="YYYY-MM-DD HH:mm:ss"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="请选择交货日期"
                  style="width: 96%"
              />
            </template>
          </el-table-column>
<!--          <el-table-column label="包装方式" align="center" key="packageType" prop="packageType" width="150px">-->
<!--            <template #default="scope">-->
<!--              <el-input v-model="scope.row.packageType" style="width: 90%" placeholder="请输入包装方式"/>-->
<!--            </template>-->
<!--          </el-table-column>-->
          <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing" width="200px">
            <template #default="scope">
<!--              <el-input-number v-model="scope.row.barSpacing" min="0" :precision="2" :step="1"></el-input-number>-->
              <el-input v-model="scope.row.barSpacing" style="width: 90%" placeholder="请输入条距"/>
            </template>
          </el-table-column>
          <el-table-column label="幅宽" align="center" key="breadth" prop="breadth" width="200px">
            <template #default="scope">
<!--              <el-input-number v-model="scope.row.breadth" min="0" :precision="2" :step="1"></el-input-number>-->
              <el-input v-model="scope.row.breadth" style="width: 90%" placeholder="请输入幅宽"/>
            </template>
          </el-table-column>
          <el-table-column label="胶比" align="center" key="glueRatio" prop="glueRatio" width="200px">
            <template #default="scope">
              <!--              <el-input-number v-model="scope.row.glueRatio" min="0" :precision="0" :step="1"></el-input-number>-->
              <el-input v-model="scope.row.glueRatio" style="width: 90%" placeholder="请输入胶比"/>
            </template>
          </el-table-column>
          <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum" width="200px">
            <template #default="scope">
<!--              <el-input-number v-model="scope.row.colorBarNum" min="0" :precision="0" :step="1"></el-input-number>-->
              <el-input v-model="scope.row.colorBarNum" style="width: 90%" placeholder="请输入彩条数"/>
            </template>
          </el-table-column>
          <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp" width="200px">
            <template #default="scope">
              <!--              <el-input-number v-model="scope.row.shapingTemp" min="0" :precision="0" :step="1"></el-input-number>-->
              <el-input v-model="scope.row.shapingTemp" style="width: 90%" placeholder="请输入定型温度"/>
            </template>
          </el-table-column>
          <el-table-column label="烫光" align="center" key="lustring" prop="lustring" width="200px">
            <template #default="scope">
              <el-input  v-model="scope.row.lustring" style="width: 90%" placeholder="请输入烫光"/>
            </template>
          </el-table-column>
          <el-table-column label="刷毛" align="center" key="brushing" prop="brushing" width="200px">
            <template #default="scope">
<!--              <el-input-number v-model="scope.row.brushing" min="0" :precision="0" :step="1"></el-input-number>-->
              <el-input v-model="scope.row.brushing" style="width: 90%" placeholder="请输入刷毛"/>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleDeleteSaleOrderDetail(scope.row)">
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateSaleOrder">取 消</el-button>
            <el-button type="primary" @click="addAndUpdateSaleOrder">确 定</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 销售订单查看对话框 -->
      <el-dialog title="查看单据" v-model="saleOrderViewDialogOpen" width="1400px" append-to-body
                 draggable>
        <el-form ref="saleOrderViewRef" :model="saleOrderViewForm" label-width="80px">
            <el-row>
            <el-col :span="8">
              <el-form-item label="订单编码" prop="code">
                <el-input disabled v-model="saleOrderViewForm.code" style="width: 90%" placeholder="请输入单据编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户" prop="customerId">
                <el-select
                    v-model="saleOrderViewForm.customerId"
                    placeholder="请选择客户"
                    clearable
                    filterable
                    disabled
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in customerSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
              <el-col :span="8">
                <el-form-item label="国外客户" prop="foreignCustomerId">
                  <el-select
                      v-model="saleOrderViewForm.foreignCustomerId"
                      placeholder="请选择客户"
                      clearable
                      filterable
                      disabled
                      style="width: 90%"
                  >
                    <el-option
                        v-for="item in customerSelect"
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
                <el-input v-model="saleOrderViewForm.remark" style="width: 97%" type="textarea" disabled
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">单据明细</el-divider>
        <el-table :data="saleOrderViewForm.saleOrderDetailList" fit stripe border>
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode"/>
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName"/>
          <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
          <el-table-column label="已编制数量" align="center" key="handleQuantity" prop="handleQuantity"/>
          <el-table-column label="生产数量" align="center" key="productionQuantity" prop="productionQuantity"/>
          <el-table-column label="已完成数量" align="center" key="actualQuantity" prop="actualQuantity"/>
          <el-table-column label="交货日期" align="center" key="deliveryTime" prop="deliveryTime"/>
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime"/>
          <el-table-column label="销售订单明细状态" align="center" key="status" prop="status" fixed="right">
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
              <el-tag
                  v-else-if="scope.row.status === 2"
                  class="ml-2"
                  effect="plain"
                  type="warning">
                编制中
              </el-tag>
              <el-tag
                  v-else-if="scope.row.status === 3"
                  class="ml-2"
                  effect="light"
                  type="warning">
                排程中
              </el-tag>
              <el-tag
                  v-else-if="scope.row.status === 4"
                  class="ml-2"
                  effect="dark"
                  type="warning">
                待开工
              </el-tag>
              <el-tag
                  v-else-if="scope.row.status === 5"
                  class="ml-2"
                  effect="light"
                  type="success">
                生产中
              </el-tag>
              <el-tag
                  v-else-if="scope.row.status === 6"
                  class="ml-2"
                  effect="dark"
                  type="success">
                已完成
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
          <el-table-column label="是否忽略" align="center" key="del" prop="del" fixed="right" >
            <template #default="scope">
              <el-tag class="ml-2" type="" v-if="scope.row.del === 0">否</el-tag>
              <el-tag class="ml-2" type="success" v-if="scope.row.del === 1">是</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="坯布下机长度" align="center" key="cutLength" prop="cutLength"/>
          <el-table-column label="坯布下机件数" align="center" key="cutPcs" prop="cutPcs"/>
          <el-table-column label="包装长度" align="center" key="packageLength" prop="packageLength"/>
          <el-table-column label="包装方式" align="center" key="packageType" prop="packageType"/>
          <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
          <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp"/>
          <el-table-column label="烫光" align="center" key="lustring" prop="lustring"/>
          <el-table-column label="刷毛" align="center" key="brushing" prop="brushing"/>
          <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth"/>
          <el-table-column label="备注" align="center" key="remark" prop="remark"/>
          <el-table-column label="批次" align="center" key="lot" prop="lot"/>

          <el-table-column fixed="right" label="操作" align="center" width="120">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleIgnoreSaleOrderDetail(scope.row)">
                忽略
              </el-button>
<!--              <el-button-->
<!--                  link-->
<!--                  type="primary"-->
<!--                  @click="handleViewMaterialRequirement(scope.row)">-->
<!--                查看物料需求-->
<!--              </el-button>-->

            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewSaleOrder">取 消</el-button>
          </div>
        </template>
      </el-dialog>

      <el-dialog title="查看物料需求" v-model="materialRequipmentViewDialog" width="1400px" append-to-body
                 draggable>
        <el-table :data="materialRequirementListVO" fit stripe border>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
          <el-table-column label="单位" align="center" key="materialUnitName" prop="materialUnitName"/>
          <el-table-column label="需要数量" align="center" key="planNumber" prop="planNumber"/>

        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewMaterialRequipment">取 消</el-button>
          </div>
        </template>
      </el-dialog>

      <!--     导入-->
      <el-dialog
          :title="upload.title"
          v-model="upload.open"
          width="400px"
          append-to-body
      >
        <el-upload
            action="/"
            :http-request="uploadFile"
            :before-upload="beforeUpload"
            :on-preview="handlePreview"
            :on-remove="handleRemove"
            :before-remove="beforeRemove"
            :limit="1"
            :on-exceed="handleExceed"
            :file-list="fileList"
            drag
        >
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">
            将文件拖到此处，或<em>点击上传</em>
          </div>
        </el-upload>
        <div class="el-upload__tip text-center" slot="tip">
          <div class="el-upload__tip" slot="tip">
          </div>
          <span>仅允许导入xlsx格式文件。</span>
          <el-link
              type="primary"
              :underline="false"
              style="font-size: 12px; vertical-align: baseline"
              @click="downloadTemplate"
          >下载模板
          </el-link
          >
        </div>

        <div slot="footer" class="dialog-footer">
          <el-button @click="upload.open = false">取 消</el-button>
        </div>
      </el-dialog>


    </div>
  </template>

  <script>
  import {
    addSaleOrder,
    updateSaleOrder,
    delSaleOrder,
    getSaleOrderList,
    getSaleOrderDetailList,
    auditSaleOrder,
    downSaleOrderImportTemplate,
    getMaterialRequirement,
    importSaleOrder,
    ignoreSaleOrder,
    ignoreSaleOrderDetail
  } from "@/api/sale/order";


  import { getToken } from '@/utils/auth'
  import {getCustomerSelect} from "@/api/sale/customer.js";
  import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
  import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
  import {getMaterialSelect} from "@/api/factory/material/material.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 销售订单查询参数
        saleOrderQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          customerId: undefined,
          status: undefined,
        },
        upload: {
          // 是否显示弹出层（用户导入）
          open: false,
          // 弹出层标题（用户导入）
          title: '',
          // 是否禁用上传
          isUploading: false,
          // 是否更新已经存在的用户数据
          updateSupport: 0,
          // 设置上传的请求头部
          headers: {Authorization: 'Bearer ' + getToken()},
        },
        // 销售订单列表
        saleOrderList: undefined,
        // 销售订单列表总数
        saleOrderListTotal: 0,
        // 单据状态下拉
        statusSelect: [
          {
            id: 0,
            name: '未审核'
          },
          {
            id: 1,
            name: '已审核'
          },
          {
            id: 2,
            name: '编制工单'
          },
          {
            id: 3,
            name: '已排程'
          },
          {
            id: 4,
            name: '已排产'
          },
          {
            id: 5,
            name: '生产中'
          },
          {
            id: 6,
            name: '已完成'
          },
          {
            id: 7,
                name: '强制结束'
          }
        ],
        //单位下拉
        unitSelect:[],
        // 客商下拉
        customerSelect: [],
        // 物料下拉
        materialSelect: [],
        // 销售订单操作对话框标题
        saleOrderOperateDialogTitle: undefined,
        // 销售订单操作对话框打开标志
        saleOrderOperateDialogOpen: false,
        // 销售订单操作表单
        saleOrderOperateForm: {
          saleOrderId: undefined,
          code: undefined,
          customerId: undefined,
          remark: undefined,
          saleOrderDetailList: []
        },
        // 销售订单操作校验规则
        saleOrderOperateRules: {
          code: [
            {
              required: true,
              message: '单据编码不能为空',
              trigger: 'blur'
            },
            {
              min: 1,
              max: 50,
              message: '长度需介于1和50之间',
              trigger: 'blur'
            }
          ],
          customerId: [
            {
              required: true,
              message: '客商不能为空',
              trigger: ['blur', 'change']
            }
          ],

        },
        // 单据查看对话框打开标志
        saleOrderViewDialogOpen: false,
        // 单据查看表单
        saleOrderViewForm: {
          code: undefined,
          customerId: undefined,
          remark: undefined,
          saleOrderDetailList: []
        },

        //查看物料需求
        materialRequipmentViewDialog: false,
        materialRequirementListVO: [],

        //同步状态
        statusName: undefined,
        //同步时间
        lastSyncTime: undefined,

      };
    },

    mounted() {
      this.getSaleOrderList();
      this.getCustomerSelect();
      this.getMaterialSelect();
      this.getUnitSelect();
    },
    methods: {
      // 获取销售订单列表
      getSaleOrderList() {
        getSaleOrderList(this.saleOrderQueryParams).then(response => {
          this.saleOrderList = response.data.list;
          this.saleOrderListTotal = response.data.total;
          this.loading = false;
        })

        getSyncStatusByOrderKey("SALE_ORDER").then(response => {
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
      getCustomerSelect() {
        getCustomerSelect().then(response => {
          this.customerSelect = response.data;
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

      // 销售订单搜索事件
      handleSaleOrderQuery() {
        this.saleOrderQueryParams.pageNum = 1;
        this.getSaleOrderList();
      },

      // 重置销售订单搜索表单
      resetSaleOrderQueryForm() {
        this.resetForm("saleOrderQueryForm");
        this.getSaleOrderList();
      },

      // 重置销售订单操作表单
      resetSaleOrderOperateForm() {
        this.saleOrderOperateForm = {
          saleOrderId: undefined,
          code: undefined,
          customerId: undefined,
          remark: undefined,
          saleOrderDetailList: []
        }
        this.resetForm('saleOrderOperateRef');
      },

      // 重置销售订单查看表单
      resetSaleOrderViewForm() {
        this.saleOrderOperateForm = {
          code: undefined,
          customerId: undefined,
          remark: undefined,
          saleOrderDetailList: []
        }
        this.resetForm('saleOrderViewRef');
      },

      // 添加销售订单按钮
      handleAddSaleOrder() {
        this.resetSaleOrderOperateForm();
        this.saleOrderOperateDialogOpen = true;
        this.saleOrderOperateDialogTitle = "添加销售订单";
      },

      // 查看销售订单
      handleViewSaleOrder(row) {
        this.resetSaleOrderViewForm();
        getSaleOrderDetailList(row.id).then(response => {
          this.saleOrderViewForm = {
            code: row.code,
            customerId: row.customerId,
            foreignCustomerId: row.foreignCustomerId,
            remark: row.remark,
            saleOrderDetailList: response.data
          };
          this.saleOrderViewDialogOpen = true;
        })
      },

      // 添加销售订单明细
      handleAddSaleOrderDetail() {
        this.saleOrderOperateForm.saleOrderDetailList.push({
          index: this.saleOrderOperateForm.saleOrderDetailList.length,
          quantity: 0.000
        })
      },

      // 移除单据明细
      handleDeleteSaleOrderDetail(row) {
        // delete this.saleOrderOperateForm.saleOrderDetailList[row.index];
        this.saleOrderOperateForm.saleOrderDetailList.splice(row.index, 1);
      },

      // 销售订单操作对话框取消按钮
      cancelAddAndUpdateSaleOrder() {
        this.resetSaleOrderOperateForm();
        this.saleOrderOperateDialogOpen = false;
      },
      //修改
      handleUpdate(row){
        this.resetSaleOrderOperateForm();
        getSaleOrderDetailList(row.id).then(response => {
          this.saleOrderOperateForm = {
            saleOrderId: row.id,
            code: row.code,
            customerId: row.customerId,
            deliveryTime: row.deliveryTime,
            remark: row.remark,
            saleOrderDetailList: response.data
          };
          let d = 0;
          this.saleOrderOperateForm.saleOrderDetailList.map(saleOrderDetail =>{
            saleOrderDetail.index = d++;
          });
          this.saleOrderOperateDialogOpen = true;
        })
        this.saleOrderOperateDialogTitle = "修改销售订单";
      },


      // 销售订单操作对话框确认按钮
      addAndUpdateSaleOrder() {
        this.$refs['saleOrderOperateRef'].validate(valid => {
          if (valid) {
            this.saleOrderOperateForm.saleOrderDetailList.forEach(detail =>{
              detail.numberPcs = Math.ceil(detail.numberM/detail.pcsMeter);
            })
            if(this.saleOrderOperateForm.saleOrderId){
              //修改销售订单
              updateSaleOrder(this.saleOrderOperateForm).then(response => {
                this.$modal.msgSuccess("修改单据成功");
                this.saleOrderOperateDialogOpen = false;
                this.getSaleOrderList();
              })
            }else{
              // 添加销售订单
              addSaleOrder(this.saleOrderOperateForm).then(response => {
              this.$modal.msgSuccess("添加单据成功");
              this.saleOrderOperateDialogOpen = false;
              this.getSaleOrderList();
              })
            }
          }
        })
      },

      handleDelete(row){
        this.$modal.confirm('是否确认关闭销售订单编号为"' + row.code + '"的数据项？').then(function() {
          return delSaleOrder(row.id);
        }).then(() => {
          this.getSaleOrderList();
          this.$modal.msgSuccess("关闭成功");
        }).catch(() => {});
      },

      // 取消查看单据
      cancelViewSaleOrder() {
        this.resetSaleOrderViewForm();
        this.saleOrderViewDialogOpen = false;
      },

      // 审核订单按钮
      handleAuditOrder(row) {
        auditSaleOrder(row.id).then(response => {
          this.$modal.msgSuccess("单据审核成功");
          this.getSaleOrderList();
        })
      },

      handleImport(){
        this.upload.title = "导入";
        this.upload.open = true;
      },
      /** 下载模板操作 */
      downloadTemplate() {
        downSaleOrderImportTemplate().then(response => {
          // this.$download.excel(response.msg)
          const blob = new Blob([response]);
            const a = document.createElement('a');
                //此处文件名称和文件后缀根据项目情况而定
            a.download = '销售订单信息导入模版.xlsx';
            a.style.display = 'none';
            a.href = URL.createObjectURL(blob);
            document.body.appendChild(a);
            a.click();
            URL.revokeObjectURL(a.href);
            document.body.removeChild(a);
            this.$modal.msgSuccess("下载成功");
        })
      },
      // 处理其他参数
      handleOtherParams(params) {
        const formData = new FormData()
        if (typeof params === 'object' && params) {
          Object.keys(params).forEach(k => {
            formData.append(k, params[k])
          })
        }
        return formData
      },
      // 执行导入订单
      uploadFile(ops) {
        this.$modal.loading("正在导入销售订单....");
        const _file = ops.file
        const formData = this.handleOtherParams({
          file: _file
        })
        importSaleOrder(formData).then(() => {
          this.$modal.msgSuccess("导入成功！");
        }).catch((err) => {
          throw err
        }).finally(() => {
          this.$modal.closeLoading();
          this.upload.open = false;
          this.getSaleOrderList();
        })
      },

      //查看物料需求
      handleViewMaterialRequirement(row){
        getMaterialRequirement(row.id).then(response =>{
          this.materialRequipmentViewDialog = true;
          this.materialRequirementListVO = response.data;
          this.$modal.msgSuccess("查看物料需求！");
        })
      },

      cancelViewMaterialRequipment(){
        this.materialRequipmentViewDialog = false;
        this.materialRequirementListVO.length = 0;
      },

      //订单忽略
      handleIgnore(row){
        ignoreSaleOrder(row).then(respose =>{
          this.$modal.msgSuccess("忽略订单成功");
          this.getSaleOrderList();
        })
      },

      handleIgnoreSaleOrderDetail(row){
        ignoreSaleOrderDetail(row).then(respose =>{
          this.$modal.msgSuccess("忽略订单明细成功");
          this.resetSaleOrderViewForm();
          this.saleOrderViewDialogOpen = false;
          this.getSaleOrderList();
          // this.handleViewSaleOrder(row);

        })
      }



    }
  }
  </script>
