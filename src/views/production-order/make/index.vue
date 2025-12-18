<template>
  <div class="app-container">

    <!-- MRP查询表单 -->
    <el-form :model="queryParams" ref="queryForm" :inline="true" key="1" label-width="100px">
      <el-form-item label="销售订单编码" prop="saleOrderCode">
        <el-input
            v-model="queryParams.saleOrderCode"
            placeholder="请输入销售订单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品编码" prop="materialCode">
        <el-input
            v-model="queryParams.materialCode"
            placeholder="请输入产品编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="产品名称" prop="materialName">
        <el-input
            v-model="queryParams.materialName"
            placeholder="请输入产品名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="交货日期" prop="deliveryTime">
        <el-date-picker
            v-model="queryParams.deliveryTime"
            type="datetimerange"
            align="right"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            @keyup.enter="handleQuery">
        </el-date-picker>
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Search"
            @click="handleQuery"
        >搜索
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            plain
            type="primary"
            icon="Refresh"
            @click="resetQueryForm"
        >重置
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            :disabled="multiple"
            @click="handleGenerate"
        >生成任务
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            :disabled="multiple"
            @click="handleMerge"
        >合并生产
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            :disabled="multiple"
            @click="handleSplit"
        >拆单生产
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-popover placement="bottom" trigger="click" :width="600">
          <template #reference>
            <el-button class="right-button" type="primary">
              <span>
                已选数据
              </span>
            </el-button>
          </template>

          <el-table :data="orderDetialSelectedList"
                    border>
            <el-table-column label="订单编码" align="center" prop="saleOrderCode"/>
            <el-table-column label="客户" align="center" prop="customerName"/>
            <el-table-column label="产品编码" align="center" prop="materialCode"/>
            <el-table-column label="产品名称" align="center" prop="materialName"/>
            <el-table-column fixed="right" label="操作" align="center">
              <template #default="scope">
                <el-button
                    link
                    type="primary"
                    @click="deleteSelected(scope.row)">
                  移除
                </el-button>
              </template>
            </el-table-column>

          </el-table>
        </el-popover>
      </el-col>
    </el-row>

    <el-table v-loading="loading" :data="orderDetialList" @selection-change="handleSelectionChange"
              :row-key="getRowKeys"
              ref="multipleTable"
              highlight-current-row
              stripe
              border>
      <el-table-column type="selection" width="50" :reserve-selection="true" align="center"/>
      <el-table-column label="订单编码" align="center" prop="saleOrderCode"/>
      <el-table-column label="国内客户" align="center" prop="customerName" width="180"/>
      <el-table-column label="国外客户" align="center" prop="foreignCustomerName" width="180"/>
      <el-table-column label="产品编码" align="center" prop="materialCode"/>
      <el-table-column label="产品名称" align="center" prop="materialName"/>
      <el-table-column label="订单数量" align="center" key="quantity" prop="quantity"/>
      <el-table-column label="生产数量" align="center" key="productionQuantity" prop="productionQuantity"/>
      <el-table-column label="单位" align="center" prop="unitName"/>
      <el-table-column label="交货日期" align="center" prop="deliveryTime" width="180"/>
      <el-table-column label="已编制数量" align="center" key="handleQuantity" prop="handleQuantity" width="110"/>
      <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="毛高mm" align="center" key="pileHeight" prop="pileHeight"/>
      <el-table-column label="克重g" align="center" key="gramWeight" prop="gramWeight"/>
      <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
      <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>
      <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
      <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
      <el-table-column label="刷毛" align="center" key="brushing" prop="brushing"/>
      <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp"/>
      <el-table-column label="烫光" align="center" key="lustring" prop="lustring"/>
      <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth"/>
      <el-table-column label="材质" align="center" key="fabricName" prop="fabricName"/>
<!--      <el-table-column label="包装BOM" align="center" prop="packageBomCode" width="110"/>-->
      <el-table-column label="下机米数" align="center" key="cutLength" prop="cutLength"/>
      <el-table-column label="段数" align="center" key="sections" prop="sections"/>
      <el-table-column label="包装长度" align="center" key="packageLength" prop="packageLength"/>
      <el-table-column label="包装件数" align="center" key="packagePcs" prop="packagePcs"/>
      <el-table-column label="下机件数" align="center" key="cutPcs" prop="cutPcs"/>
      <el-table-column label="本次拆单数量" align="center" key="spiltOrderNumber" prop="spiltOrderNumber" width="110"/>
      <el-table-column label="计划完成时间" align="center" prop="deliveryTime" width="180"/>
      <el-table-column label="包装方式" align="center" prop="packageType" width="110"/>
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
      <el-table-column label="备注" align="center" prop="remark"/>
      <el-table-column label="操作" align="center" fixed="right">
        <template #default="scope">
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleUpdate(scope.row)"

          >
            修改
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="orderDetialListTotal"
        v-model:page="queryParams.pageNum"
        v-model:limit="queryParams.pageSize"
        @pagination="getOrderDetialList"
    />

    <!-- 拆单生产 -->
    <el-dialog :title="operateTitle" v-model="operateOrderDetailDialog" width="1200px" append-to-body>
      <el-table v-loading="loading" :data="orderDetialSelectedList" stripe border>
        <el-table-column label="订单编码" align="center" prop="saleOrderCode"/>
        <el-table-column label="客户" align="center" prop="customerName" width="180"/>
        <el-table-column label="产品编码" align="center" prop="materialCode"/>
        <el-table-column label="产品名称" align="center" prop="materialName"/>
<!--        <el-table-column label="包装BOM" align="center" prop="packageBomCode" width="110"/>-->
        <el-table-column label="单位" align="center" prop="unitName"/>
        <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
        <el-table-column label="已编制数量" align="center" key="handleQuantity" prop="handleQuantity" width="110"/>
        <el-table-column label="本次拆单数量" align="center" key="spiltOrderNumber" prop="spiltOrderNumber" width="180" >
          <template #default="scope">
            <el-input-number v-model="scope.row.spiltOrderNumber" :min="0.01" :precision="2" @change="handleChangePcsNumber(scope.row)"></el-input-number>
<!--            @change="handleChangePcsNumber(scope.row)"-->
          </template>
        </el-table-column>
        <el-table-column label="下机米数" align="center" key="cutLength" prop="cutLength"  width="180px">
          <template #default="scope">
<!--            <el-input-number v-model="scope.row.cutLength"  :precision="4" @change="handleChangePcsNumber(scope.row)"></el-input-number>-->
          </template>
        </el-table-column>
        <el-table-column label="下机件数" align="center" key="pcsNumber" prop="pcsNumber">
<!--          <template #default="scope">-->
<!--            <span>{{(Math.ceil(scope.row.spiltOrderNumber/(scope.row.cutLength*scope.row.typeNum))) * scope.row.typeNum}}</span>-->
<!--          </template>-->
        </el-table-column>
        <el-table-column label="计划完成时间" align="center" prop="planDeliveryTime" width="180">
          <template #default="scope">
            <el-date-picker
                clearable
                v-model="scope.row.planDeliveryTime"
                type="datetime"
                value-format="YYYY-MM-DD HH:mm:ss"
                placeholder="选择计划完成时间"
                @change="timeRules(scope.row)"
                style="width: 90%"
            >
            </el-date-picker>
          </template>
        </el-table-column>
        <el-table-column label="交货日期" align="center" prop="deliveryTime" width="180"/>
        <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
        <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
        <el-table-column label="材质" align="center" key="fabricName" prop="fabricName"/>
        <el-table-column label="毛高mm" align="center" key="pileHeight" prop="pileHeight"/>
        <el-table-column label="克重g" align="center" key="gramWeight" prop="gramWeight"/>
        <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
        <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>
        <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
        <el-table-column label="幅宽" align="center" key="breadth" prop="breadth" width="180px">
          <template #default="scope">
            <el-input-number v-model="scope.row.breadth"  :precision="4"></el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="刷毛" align="center" key="brushing" prop="brushing" width="150px">
          <template #default="scope">
            <el-input v-model="scope.row.brushing"
                      placeholder="请输入刷毛"/>
          </template>
        </el-table-column>
        <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp" width="180px">
          <template #default="scope">
            <el-input-number v-model="scope.row.shapingTemp"  :precision="4"></el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="烫光" align="center" key="lustring" prop="lustring" width="150px">
          <template #default="scope">
            <el-input v-model="scope.row.lustring"
                      placeholder="请输入烫光"/>
          </template>
        </el-table-column>
        <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth"  width="180px">
          <template #default="scope">
            <el-input-number v-model="scope.row.barWidth"  :precision="4"></el-input-number>
          </template>
        </el-table-column>

        <el-table-column label="包装长度" align="center" key="packageLength" prop="packageLength" width="180px">
          <template #default="scope">
<!--            <el-input-number v-model="scope.row.packageLength"  :precision="4"></el-input-number>-->
          </template>
        </el-table-column>

        <el-table-column label="状态" align="center" key="status" prop="status" >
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
        <el-table-column label="备注" align="center" prop="remark"/>
      </el-table>
      <template #footer >
        <div class="dialog-footer">
          <el-button type="primary" @click="splitSubmitForm">确 定</el-button>
          <el-button @click="splitSubmitFormCancel">取 消</el-button>
        </div>
      </template>

    </el-dialog>

    <!-- 修改订单明细   -->
    <el-dialog :title="updateDialogTitle" v-model="updateDialogShow" width="1000px" append-to-body draggable>
      <el-form ref="updateDialogFormRef" :model="updateDialogForm" :rules="updateDialogRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="订单编码" prop="code">
              <el-input :disabled="updateDialogForm.id !== undefined" v-model="updateDialogForm.saleOrderCode"
                        style="width: 90%"
                        placeholder="请输入订单编码"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="物料" prop="materialId">
              <el-select-v2
                  v-model="updateDialogForm.materialId"
                  filterable
                  :disabled="updateDialogForm.id !== undefined"
                  :options="materialSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择产品">
              </el-select-v2>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="订单数量" prop="quantity">
              <el-input disabled v-model="updateDialogForm.quantity" style="width: 90%"
                        placeholder="请输入计划数量"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位" prop="unitId">
              <el-select
                  v-model="updateDialogForm.unitId"
                  placeholder="请选择单位"
                  :disabled="updateDialogForm.id !== undefined"
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in unitSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="坯布下机长度" prop="cutLength">
              <el-input disabled v-model="updateDialogForm.cutLength" style="width: 90%"
                        placeholder="请输入坯布下机长度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="坯布下机件数" prop="cutPcs">
              <el-input disabled v-model="updateDialogForm.cutPcs" style="width: 90%"
                        placeholder="请输入坯布下机件数"/>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="生产数量" prop="productionQuantity">
              <el-input disabled v-model="updateDialogForm.productionQuantity" style="width: 90%"
                        placeholder="请输入生产数量"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="交期" prop="deliveryTime">
              <el-date-picker
                  clearable
                  v-model="updateDialogForm.deliveryTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择交期时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="包装长度" prop="packageLength">
              <el-input-number v-model="updateDialogForm.packageLength" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="包装件数" prop="packagePcs">
              <el-input-number v-model="updateDialogForm.packagePcs" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="段数" prop="sections">
              <el-input-number v-model="updateDialogForm.sections" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="幅宽" prop="breadth">
              <el-input-number v-model="updateDialogForm.breadth" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="定型温度" prop="shapingTemp">
              <el-input-number v-model="updateDialogForm.shapingTemp" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="烫光" prop="lustring">
              <el-input v-model="updateDialogForm.lustring" style="width: 90%"
                        placeholder="请输入烫光"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="刷毛" prop="brushing">
              <el-input v-model="updateDialogForm.brushing" style="width: 90%"
                        placeholder="请输入刷毛"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="裁条宽度" prop="barWidth">
              <el-input-number v-model="updateDialogForm.barWidth" style="width: 90%" ></el-input-number>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="包装方式" prop="packageType">
              <el-input v-model="updateDialogForm.packageType" style="width: 90%"
                        placeholder="请输入包装方式"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="updateDialogForm.remark" style="width: 96%" type="textarea"
                        placeholder="请输入内容"/>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelUpdateDialog">取 消</el-button>
          <el-button type="primary" @click="submitUpdateDialog">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <!--合并工单-->
    <el-dialog :title="mergeDialogTitle" v-model="mergeDialogShow" width="1000px" append-to-body draggable>
      <el-form ref="mergeDialogFormRef" :model="mergeDialogForm" :rules="mergeDialogRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="工单编码" prop="code">
              <el-input disabled v-model="mergeDialogForm.code"
                        style="width: 90%"
                        placeholder="请输入工单编码"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="物料" prop="materialId">
              <el-select-v2
                  v-model="mergeDialogForm.materialId"
                  filterable
                  disabled
                  :options="materialSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择产品">
              </el-select-v2>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="生产数量" prop="planQuantity">
              <el-input v-model="mergeDialogForm.planQuantity" style="width: 90%" disabled
                        placeholder="请输入生产数量"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位" prop="unitId">
              <el-select
                  v-model="mergeDialogForm.unitId"
                  placeholder="请选择单位"
                  disabled
                  clearable
                  filterable
                  style="width: 90%"
              >
                <el-option
                    v-for="item in unitSelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="坯布下机长度" prop="cutLength">
              <el-input disabled v-model="mergeDialogForm.cutLength" style="width: 90%"
                        placeholder="请输入坯布下机长度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="坯布下机件数" prop="planPcs">
              <el-input disabled v-model="mergeDialogForm.planPcs" style="width: 90%"
                        placeholder="请输入坯布下机件数"/>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="最早交期时间" prop="earliestDeliveryTime">
              <el-date-picker
                  clearable
                  v-model="mergeDialogForm.earliestDeliveryTime"
                  disabled
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择交期时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最晚交期时间" prop="latestDeliveryTime">
              <el-date-picker
                  clearable
                  v-model="mergeDialogForm.latestDeliveryTime"
                  disabled
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择交期时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="幅宽" prop="breadth">
              <el-input v-model="mergeDialogForm.breadth" style="width: 90%"
                        placeholder="请输入幅宽"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="定型温度" prop="shapingTemp">
              <el-input v-model="mergeDialogForm.shapingTemp" style="width: 90%"
                        placeholder="请输入定型温度"/>
            </el-form-item>
          </el-col>

        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="烫光" prop="lustring">
              <el-input v-model="mergeDialogForm.lustring" style="width: 90%"
                        placeholder="请输入烫光"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="刷毛" prop="brushing">
              <el-input v-model="mergeDialogForm.brushing" style="width: 90%"
                        placeholder="请输入刷毛"/>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="裁条宽度" prop="barWidth">
              <el-input v-model="mergeDialogForm.barWidth" style="width: 90%"
                        placeholder="请输入裁条宽度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="包装方式" prop="packageType">
              <el-input  v-model="mergeDialogForm.packageType" style="width: 90%"
                        placeholder="请输入包装方式"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="包装长度" prop="packageLength">
              <el-input disabled v-model="mergeDialogForm.packageLength" style="width: 90%"
                        placeholder="请输入包装长度"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>

          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="mergeDialogForm.remark" style="width: 96%" type="textarea"
                        placeholder="请输入内容"/>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelMergeDialog">取 消</el-button>
          <el-button type="primary" @click="submitMergeDialog">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>


<script>
import {
  generateOrder,
  getOrderDetialList,
  mergeOrderCommit,
  mergeOrderNoCommit,
  splitOrder,
  update
} from "@/api/sale/orderDetail.js";
import {getMaterialInfo, getMaterialSelect} from "@/api/factory/material/material.js";
import {getBomSelect} from "@/api/factory/bom/bom.js";
import {dayjs} from "element-plus";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
import modal from "@/plugins/modal.js";
import {selectSampleInfo} from "@/api/factory/sample/sample.js";
import {getCustomerMaterialInfo} from "@/api/factory/material/customerMaterial.js";

export default {
  data() {
    return {
      //合并工单弹出框
      mergeDialogTitle: "",
      mergeDialogShow:false,
      mergeDialogForm: {},
      mergeDialogRules: {
        cutLength: [
          { required: true, message: '坯布下机长度必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('坯布下机长度必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        planPcs: [
          { required: true, message: '坯布下机件数必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('坯布下机件数必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        breadth: [
          { required: true, message: '幅宽必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('幅宽必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        shapingTemp: [
          { required: true, message: '定型温度必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('定型温度必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
      },
      //修改订单明细信息
      updateDialogTitle: "",
      updateDialogShow: false,
      updateDialogForm: {
      },
      updateDialogRules: {
        cutLength: [
          { required: true, message: '坯布下机长度必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('坯布下机长度必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        cutPcs: [
          { required: true, message: '坯布下机件数必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('坯布下机件数必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        breadth: [
          { required: true, message: '幅宽必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('幅宽必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        packageLength: [
          { required: true, message: '包装长度必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('包装长度必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        packagePcs: [
          { required: true, message: '包装件数必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('包装件数必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        sections: [
          { required: true, message: '段数必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('段数必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        shapingTemp: [
          { required: true, message: '定型温度必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('定型温度必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
      },

      materialSelect: [],
      bomSelect: [],

      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      single: true,
      multiple: true,
      openTask: false,
      // MRP查询参数
      queryParams: {
        pageNum: 1,
        pageSize: 10,
        saleOrderCode: undefined,
        materialCode: undefined,
        materialName: undefined,
        status: undefined,
        startTime: undefined,
        endTime: undefined,
        deliveryTime: []
      },
      orderDetialListTotal: 0,
      orderDetialList: [],
      //已选数据集合
      orderDetialSelectedList: [],
      operateTitle:[],
      operateOrderDetailDialog: false,
      splitOrder: 0, //1是合并生产 2是拆单生产
      //对应设备类型应该乘以的数量，DJB乘以4，XJB和平机乘以2
      unitSelect:[]
    };
  },
  mounted() {
    this.getOrderDetialList();
    this.getMaterialSelect();
    this.getBomSelect();
    this.getUnitSelect();

    // 修改实时计算
    this.$watch(() => this.updateDialogForm.productionQuantity, this.updateCutPcs);
    this.$watch(() => this.updateDialogForm.cutLength, this.updateCutPcs);
    this.$watch(() => this.updateDialogForm.packageLength, this.updateCutLength);
    this.$watch(() => this.updateDialogForm.sections, this.updateCutLength);
    this.$watch(() => this.updateDialogForm.packageLength, this.updateProductionQuantity);
    this.$watch(() => this.updateDialogForm.packagePcs, this.updateProductionQuantity);
    this.$watch(() => this.mergeDialogForm.cutLength, this.updatePlanPcs);
  },
  methods: {
    //实时修改下机件数，根据下机长度和生产数量
    updateCutPcs() {
      const { productionQuantity, cutLength, equipmentCategoryCode } = this.updateDialogForm;
      if (cutLength > 0 && productionQuantity > 0) {
        const typeNum = equipmentCategoryCode === 'PJ' ? 2 : (equipmentCategoryCode === 'XJB' ? 2 : (equipmentCategoryCode === 'DJB' ? 4 : undefined) );
        const divisor = cutLength * typeNum; // 计算除数
        const quotient = Math.floor(productionQuantity / divisor); // 计算商
        const remainder = productionQuantity % divisor; // 计算余数
        if (remainder !== 0) {
          this.updateDialogForm.cutPcs = quotient * typeNum + typeNum;
        } else {
          this.updateDialogForm.cutPcs = quotient * typeNum;
        }

      } else {
        this.updateDialogForm.cutPcs = null; // 清空cutPcs以避免错误显示
      }
      this.getOrderDetialList();
    },
    //实时修改下机长度，根据包装长度和段数
    updateCutLength() {
      const { packageLength, sections} = this.updateDialogForm;
      if (packageLength > 0 && sections > 0) {
        this.updateDialogForm.cutLength = Math.ceil(packageLength * sections);
      } else {
        this.updateDialogForm.cutLength = 0; // 清空cutPcs以避免错误显示
      }
      this.getOrderDetialList();
    },
    //根据包装件数和包装长度实时更新生产数量
    updateProductionQuantity() {
      const { packageLength, packagePcs} = this.updateDialogForm;
      if (packageLength > 0 && packagePcs > 0) {
        this.updateDialogForm.productionQuantity = packageLength * packagePcs;
      } else {
        this.updateDialogForm.productionQuantity = 0; // 清空cutPcs以避免错误显示
      }
      this.getOrderDetialList();
    },
    updatePlanPcs() {
      const { planQuantity, cutLength, equipmentCategoryCode } = this.mergeDialogForm;
      if (cutLength > 0) {
        const typeNum = equipmentCategoryCode === 'PJ' ? 2 : (equipmentCategoryCode === 'XJB' ? 2 : (equipmentCategoryCode === 'DJB' ? 4 : undefined) );
        const divisor = cutLength * typeNum; // 计算除数
        const quotient = Math.floor(planQuantity / divisor); // 计算商
        const remainder = planQuantity % divisor; // 计算余数
        if (remainder !== 0) {
          this.mergeDialogForm.planPcs = quotient * typeNum + typeNum;
        } else {
          this.mergeDialogForm.planPcs = quotient * typeNum;
        }

      } else {
        this.mergeDialogForm.planPcs = null; // 清空cutPcs以避免错误显示
      }
      this.getOrderDetialList();
    },

    getOrderDetialList() {
      getOrderDetialList(this.queryParams).then(response => {
        if(response.data.list == null){
          this.orderDetialList = [];
        }else{
          this.orderDetialList = response.data.list;
          this.orderDetialList.map(info => {
            info.spiltOrderNumber = info.productionQuantity == 0 ? info.quantity - info.handleQuantity : info.productionQuantity - info.handleQuantity;
            info.typeNum = info.equipmentCategoryCode === 'PJ' ? 2 : (info.equipmentCategoryCode === 'XJB' ? 2 : (info.equipmentCategoryCode === 'DJB' ? 4 : undefined) );
            if(info.cutLength != 0){
              info.pcsNumber = (Math.ceil(info.spiltOrderNumber/(info.cutLength*info.typeNum))) * info.typeNum;

              // const divisor = info.cutLength * info.typeNum; // 计算除数
              // const quotient = Math.floor(info.spiltOrderNumber / divisor);
              // const remainder = info.spiltOrderNumber % divisor; // 计算余数
              // if (remainder !== 0) {
              //   info.pcsNumber = quotient * info.typeNum + info.typeNum;
              // } else {
              //   info.pcsNumber = quotient * info.typeNum;
              // }
            }else{
              info.pcsNumber = 0;
            }
            info.planDeliveryTime = info.deliveryTime;
          })
        }
        this.orderDetialListTotal = response.data.total;
        this.loading = false;
      })
    },

    handleChangePcsNumber(row){
      const divisor = row.cutLength * row.typeNum; // 计算除数 //400
      const quotient = Math.floor(row.spiltOrderNumber / divisor);///400 1
      const remainder = row.spiltOrderNumber % divisor; // 计算余数 //25
      if (remainder !== 0) {
        row.pcsNumber = quotient * row.typeNum + row.typeNum; //

      } else {
        row.pcsNumber = quotient * row.typeNum; //4
      }

      if(row.spiltOrderNumber <= row.cutLength){
        modal.msgError("下机长度大于等于计划长度！")
      }
      // console.log("row.pcsNumber",row.pcsNumber);
    },

    // 获取物料下拉
    getMaterialSelect() {
      getMaterialSelect().then(response => {
        response.data.forEach(material => {
          this.materialSelect.push({
            value: material.id,
            label: material.code + ' [' + material.name + ']'+ ' [' + material.specification + ']'
          })
        });
      })
    },

    getBomSelect(){
      getBomSelect("包装").then(response => {
        this.bomSelect = response.data;
      })
    },
    getUnitSelect(){
      getBaseUnitSelect().then(response => {
        this.unitSelect = response.data;
      })
    },

    handleQuery() {
      this.queryParams.startTime = this.queryParams?.deliveryTime?.length
          ? dayjs(this.queryParams.deliveryTime[0]).format("YYYY-MM-DD HH:mm:ss")
          : undefined;
      this.queryParams.endTime = this.queryParams?.deliveryTime?.length
          ? dayjs(this.queryParams.deliveryTime[1]).format("YYYY-MM-DD HH:mm:ss")
          : undefined;
      this.queryParams.pageNum = 1;
      this.getOrderDetialList();
    },

    resetQueryForm() {
      this.resetForm("queryForm");
      this.queryParams.startTime = this.queryParams?.deliveryTime?.length
          ? dayjs(this.queryParams.deliveryTime[0]).format("YYYY-MM-DD HH:mm:ss")
          : undefined;
      this.queryParams.endTime = this.queryParams?.deliveryTime?.length
          ? dayjs(this.queryParams.deliveryTime[1]).format("YYYY-MM-DD HH:mm:ss")
          : undefined;
      this.getOrderDetialList();
    },

    // 多选框选中数据
    handleSelectionChange(val) {
      this.orderDetialSelectedList = val.map(item => item);
      this.single = val.length !== 1;
      this.multiple = val.length === 0;
    },

    getRowKeys(row) {
      return row.id;
    },

    // 删除已选数据
    deleteSelected(row) {
      this.orderDetialSelectedList.splice(row.index, 1);
      this.$refs.multipleTable.toggleRowSelection(row,false);
    },

    //生成工单
    handleGenerate(){
      let flag = true;
      this.orderDetialSelectedList.some(orderDetail =>{
        if(orderDetail.productionQuantity == 0){
          modal.msgError("请先修改订单明细,确认生产数量！");
          flag = false;
          return true;
        }
      })
      if(flag){
        this.$modal.loading("正在生成工单....");
        var generateOrderJson = {
          saleOrderDetailList: this.orderDetialSelectedList
        }
        generateOrder(generateOrderJson).then(response => {
          this.$modal.msgSuccess("生成工单成功");
          this.getOrderDetialList();
          this.$refs.multipleTable.clearSelection();
        }).finally(() => {
          this.$modal.closeLoading();
        })
      }

    },

    //合并生产
    handleMerge(){
      let flag = true;
      this.orderDetialSelectedList.some(orderDetail =>{
        if(orderDetail.productionQuantity == 0){
          modal.msgError("请先修改订单明细,确认生产数量！")
          flag = false;
          return true;
        }
      })
      if(flag){
        mergeOrderNoCommit({saleOrderDetailList: this.orderDetialSelectedList}).then(res =>{
          this.mergeDialogTitle = "合并生产";
          this.mergeDialogShow = true;
          this.mergeDialogForm = res.data;
        })
      }
    },

    //取消合并
    cancelMergeDialog(){
      this.mergeDialogForm = {};
      this.getOrderDetialList();
      this.mergeDialogShow = false;
    },

    //保存合并
    submitMergeDialog(){
      mergeOrderCommit(this.mergeDialogForm).then(response => {
        this.$modal.msgSuccess("合并生成工单成功");
        this.mergeDialogForm = {};
        this.getOrderDetialList();
        this.mergeDialogShow = false;
        //清空所有已选数据
        this.orderDetialSelectedList = [];
        this.$refs.multipleTable.clearSelection();
      })
    },

    //拆分生产
    handleSplit(){
      let flag = true;
      this.orderDetialSelectedList.some(item => {
        if(item.productionQuantity == 0){
          this.$modal.msgError("请先修改订单明细,确认生产数量！");
          flag = false;
          return true;
        }
        //if定型温度和裁条宽度为null时，查找打样配置
        // if(item.breadth == 0){
        //   selectSampleInfo(item.materialId).then(response => {
        //     if(response.data != null){
        //       item.breadth = response.data.breadth;
        //     }
        //   })
        // }
        //如果裁条宽度为空取客户产品数据表中的信息
        if(item.foreignCustomerId == null){
          getCustomerMaterialInfo({customerCode: item.customerCode,materialId: item.materialId}).then(response => {
            if(response.data != null){
              if(row.barWidth == 0 || row.barWidth == null){
                this.updateDialogForm.barWidth = response.data.barWidth;
              }
              if(row.breadth == 0){
                this.updateDialogForm.breadth = response.data.breadth;
              }
              if(row.packageType == null || row.packageType == ""){
                this.updateDialogForm.packageType = response.data.packageType;
              }
              if(row.packageLength == 0){
                this.updateDialogForm.packageLength = response.data.packageLength;
              }
              if(row.sections == 0){
                this.updateDialogForm.sections = response.data.sections;
              }
            }
          })
        }else{
          getCustomerMaterialInfo({customerCode: item.foreignCustomerCode,materialId: item.materialId}).then(response => {
            if(response.data != null){
              if(row.barWidth == 0 || row.barWidth == null){
                this.updateDialogForm.barWidth = response.data.barWidth;
              }
              if(row.breadth == 0){
                this.updateDialogForm.breadth = response.data.breadth;
              }
              if(row.packageType == null || row.packageType == ""){
                this.updateDialogForm.packageType = response.data.packageType;
              }
              if(row.packageLength == 0){
                this.updateDialogForm.packageLength = response.data.packageLength;
              }
              if(row.sections == 0){
                this.updateDialogForm.sections = response.data.sections;
              }
            }
          })
        }
        if(item.shapingTemp == 0 || item.lustring == null || item.brushing == null){
          getMaterialInfo({id: item.materialId}).then(response => {
            item.shapingTemp = item.shapingTemp == 0?response.data.shapingTemp:item.shapingTemp;
            item.lustring = item.lustring == null?response.data.lustring:item.lustring;
            item.brushing = item.brushing == null?response.data.brushing:item.brushing;
          })
        }

      })
      if(flag){
        this.operateTitle = "拆单生产";
        this.operateOrderDetailDialog = true;
      }


    },

    //取消拆单
    splitSubmitFormCancel(){
      this.getOrderDetialList();
      this.operateOrderDetailDialog = false;
    },

    //确认拆单
    splitSubmitForm(){
      this.$modal.loading("正在生成工单....");
      //拆分
      splitOrder({saleOrderDetailList: this.orderDetialSelectedList}).then(response => {
        this.$modal.msgSuccess("拆分生成工单成功");
        this.getOrderDetialList();
        this.operateOrderDetailDialog = false;
        //清空所有已选数据
        this.orderDetialSelectedList = [];
        this.$refs.multipleTable.clearSelection();
      }).finally(() => {
        this.$modal.closeLoading();

      })
    },

    timeRules(row){
      if(row.planDeliveryTime > row.deliveryTime){
        this.$modal.msgError("计划完成时间不能大于交期时间");
        row.planDeliveryTime = row.deliveryTime;
      }
    },


    handleUpdate(row){
      if(row.equipmentCategoryCode == null || row.equipmentCategoryCode == ""){
        this.$modal.msgError("请先维护物料信息的设备类别");
      }else{
        this.updateDialogForm = row;
        // if(row.breadth == 0){
        //   selectSampleInfo(row.materialId).then(response => {
        //     if(response.data != null){
        //       this.updateDialogForm.breadth = response.data.breadth;
        //     }
        //   })
        // }
        if(row.foreignCustomerId == null){
          getCustomerMaterialInfo({customerCode: row.customerCode,materialId: row.materialId}).then(response => {
            if(response.data != null){
              if(row.barWidth == 0 || row.barWidth == null){
                this.updateDialogForm.barWidth = response.data.barWidth;
              }
              if(row.breadth == 0){
                this.updateDialogForm.breadth = response.data.breadth;
              }
              if(row.packageType == null || row.packageType == ""){
                this.updateDialogForm.packageType = response.data.packageType;
              }
              if(row.packageLength == 0){
                this.updateDialogForm.packageLength = response.data.packageLength;
              }
              if(row.sections == 0){
                this.updateDialogForm.sections = response.data.sections;
              }
            }
          })
        }else{
          getCustomerMaterialInfo({customerCode: row.foreignCustomerCode,materialId: row.materialId}).then(response => {
            if(response.data != null){
              if(row.barWidth == 0 || row.barWidth == null){
                this.updateDialogForm.barWidth = response.data.barWidth;
              }
              if(row.breadth == 0){
                this.updateDialogForm.breadth = response.data.breadth;
              }
              if(row.packageType == null || row.packageType == ""){
                this.updateDialogForm.packageType = response.data.packageType;
              }
              if(row.packageLength == 0){
                this.updateDialogForm.packageLength = response.data.packageLength;
              }
              if(row.sections == 0){
                this.updateDialogForm.sections = response.data.sections;
              }
            }
          })
        }

        if(row.shapingTemp == 0 || row.lustring == null || row.brushing == null){
          getMaterialInfo({id: row.materialId}).then(response => {
            this.updateDialogForm.shapingTemp = row.shapingTemp == 0?response.data.shapingTemp:row.shapingTemp;
            this.updateDialogForm.lustring = row.lustring == null?response.data.lustring:row.lustring;
            this.updateDialogForm.brushing = row.brushing == null?response.data.brushing:row.brushing;
          })
        }

        // console.log(this.updateDialogForm = row)
        this.updateDialogTitle = "修改订单明细信息";
        this.updateDialogShow = true;
        // this.orderDetialSelectedList.splice(row.index, 1);
        // this.$refs.multipleTable.toggleRowSelection(row,false);
      }

    },

    cancelUpdateDialog(){
      this.updateDialogForm = {};
      this.getOrderDetialList();
      this.updateDialogShow = false;
    },

    //提交
    submitUpdateDialog(){
      this.$refs.updateDialogFormRef.validate((valid) => {
        if (valid) {
          update(this.updateDialogForm).then(response => {
            this.$modal.msgSuccess("修改成功");
            this.updateDialogShow = false;
            this.getOrderDetialList();
            //清空所有已选数据
            this.orderDetialSelectedList = [];
            this.$refs.multipleTable.clearSelection();
          })
        }
      });
    }








  }
}
</script>