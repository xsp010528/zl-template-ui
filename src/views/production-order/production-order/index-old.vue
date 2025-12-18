<template>
  <div class="app-container">
    <el-form :model="zbProductionOrderQueryForm" ref="zbProductionOrderQueryFormRef" :inline="true" key="1">
      <el-form-item label="工单编码" prop="code">
        <el-input
            v-model="zbProductionOrderQueryForm.code"
            placeholder="请输入工单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>

      <el-form-item label="订单编码" prop="saleOrderCode">
        <el-input
            v-model="zbProductionOrderQueryForm.saleOrderCode"
            placeholder="请输入订单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="customerName">
        <el-input
            v-model="zbProductionOrderQueryForm.customerName"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>

      <el-form-item label="产品编码" prop="materialCode">
        <el-input
            v-model="zbProductionOrderQueryForm.materialCode"
            placeholder="请输入产品编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleProductionOrderQuery"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="zbProductionOrderQueryForm.status"
            placeholder="请选择状态"
            clearable
            style="width: 190px"
        >
          <el-option
              v-for="(item, index) in status"
              :key="index"
              :label="item"
              :value="index"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="设备类别" prop="equipmentCategoryId">
        <el-select
            v-model="zbProductionOrderQueryForm.equipmentCategoryId"
            placeholder="请输入设备类别名称"
            clearable
            filterable
            style="width: 90%"
        >
          <el-option
              v-for="item in equipmentCategorySelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>

      </el-form-item>
      <el-form-item label="交期时间">
        <el-date-picker
            v-model="dateRange"
            type="daterange"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            start-placeholder="最早交期"
            end-placeholder="最晚交期"
            clearable
            style="width: 300px"
            @change="handleDateRangeChange"
        />
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col v-for="(action, index) in actions" :key="index" :span="1.5">
        <el-button
            plain
            type="primary"
            :icon="action.icon"
            @click="action.handler"
        >
          {{ action.label }}
        </el-button>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <el-table
            :data="productionOrderList"
            v-loading="loading"
            highlight-current-row
            stripe
            border
            @selectionChange="handleSelectionChange"
        >
          <el-table-column type="selection" width="55" />
          <el-table-column label="工单编码" align="center" key="code" prop="code" width="180"/>
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="工单状态" align="center" key="status" fixed="right" prop="status" :formatter="formatStatus" width="150">
            <template #default="scope">
              <el-tag class="ml-2" v-if="scope.row.status === 0">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="success" v-if="scope.row.status === 1">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="warning" v-if="scope.row.status === 2">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="warning" v-if="scope.row.status === 3">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="info" v-if="scope.row.status === 4">{{formatStatus(scope.row)}}</el-tag>
              <el-tag class="ml-2" type="danger" v-if="scope.row.status === 5">{{formatStatus(scope.row)}}</el-tag>
            </template>
          </el-table-column>
<!--          <el-table-column label="工单类型" align="center" key="type" prop="type" :formatter="formatType" width="150"/>-->
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="150"/>
          <el-table-column label="计划开始时间" align="center" key="planStartTime" prop="planStartTime" width="160"/>
          <el-table-column label="计划完成时间" align="center" key="planEndTime" prop="planEndTime" width="160"/>

          <el-table-column label="设备类别" align="center" key="equipmentCategoryName" prop="equipmentCategoryName" width="150"/>
          <el-table-column label="规格型号" align="center" key="specification" prop="specification" width="150"/>
          <el-table-column label="毛高" align="center" key="pileHeight" prop="pileHeight" width="150"/>
          <el-table-column label="克重" align="center" key="gramWeight" prop="gramWeight" width="150"/>
          <el-table-column label="幅宽" align="center" key="breadth" prop="breadth" width="150"/>
          <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing" width="150"/>
          <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum" width="150"/>
          <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight" width="150"/>
          <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth" width="150"/>
          <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp" width="150"/>
          <el-table-column label="烫光" align="center" key="lustring" prop="lustring" width="150"/>
          <el-table-column label="刷毛" align="center" key="brushing" prop="brushing" width="150"/>
          <el-table-column label="计划下机件数" align="center" key="planPcs" prop="planPcs" width="150"/>
          <el-table-column label="下机米数" align="center" key="cutLength" prop="cutLength" width="150"/>

          <el-table-column label="最早交期" align="center" key="earliestDeliveryTime" prop="earliestDeliveryTime" width="160"/>
          <el-table-column label="最晚交期" align="center" key="latestDeliveryTime" prop="latestDeliveryTime" width="160"/>
          <el-table-column label="实际完成数量" align="center" key="actualQuantity" prop="actualQuantity" width="150"/>
          <el-table-column label="实际完成件数" align="center" key="actualPcs" prop="actualPcs" width="150"/>
          <el-table-column label="实际开始时间" align="center" key="actualStartTime" prop="actualStartTime" width="160"/>
          <el-table-column label="实际完成时间" align="center" key="actualEndTime" prop="actualEndTime" width="160"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="180" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
          <el-table-column label="操作" align="center" fixed="right" width="120">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleShowDetail(scope.row)"
              >
                详情
              </el-button>
              <el-button
                  :disabled="scope.row.type === 1"
                  link
                  type="primary"
                  @click="handleUpdateProductionOrder(scope.row)"
              >
                修改
              </el-button>
              <el-button
                  link
                  type="primary"
                  @click="handleExceptionProductionOrder(scope.row)"
              >
                生产异常
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>

    <el-row>
      <el-col :span="24">
        <pagination
            :total="productionOrderListTotal"
            v-model:page="zbProductionOrderQueryForm.pageNum"
            v-model:limit="zbProductionOrderQueryForm.pageSize"
            @pagination="useGetProductionOrderList"
        />
      </el-col>
    </el-row>

    <el-dialog :title="detailDialogTitle" v-model="detailDialogShow" width="1300px" append-to-body draggable>
      <div>
        <h3>工单明细</h3>
        <el-table
            :data="showProductionOrderDetailList"
            height="400"
            v-loading="detailLoading"
            highlight-current-row
            stripe
            border
        >
          <el-table-column label="销售订单编码" align="center" key="saleOrderCode" prop="saleOrderCode" width="150"/>
          <el-table-column label="客户名称" align="center" key="customerName" prop="customerName" width="150"/>
          <el-table-column label="国外客户名称" align="center" key="foreignCustomerName" prop="foreignCustomerName" width="150"/>
<!--          <el-table-column label="客户编码" align="center" key="customerCode" prop="customerCode" width="150"/>-->
          <el-table-column label="产品名称" align="center" key="materialName" prop="materialName" width="150"/>
          <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode" width="150"/>
          <el-table-column label="计划数量" align="center" key="planQuantity" prop="planQuantity" width="150"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName" width="150"/>
          <el-table-column label="计划交期" align="center" key="deliveryTime" prop="deliveryTime" width="160"/>

          <el-table-column label="备注" align="center" key="remark" prop="remark"  width="120" />
          <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"  width="160" />
        </el-table>
      </div>
      <template #footer>
        <el-button
            type="primary"
            plain
            @click="handleCloseDetail">关闭</el-button>
      </template>
    </el-dialog>

    <el-dialog :title="addEditDialogTitle" v-model="addEditDialogShow" width="1000px" append-to-body draggable>
      <el-form ref="addEditDialogFormRef" :model="addEditDialogForm" :rules="addEditDialogRules" label-width="120px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="产品" prop="cpMaterialId">
              <el-select-v2
                  v-model="addEditDialogForm.cpMaterialId"
                  filterable
                  :options="cpMaterialSelect"
                  @change="handleChangeCpMaterialSelect"
                  style="width: 90%"
                  clearable
                  placeholder="请选择产品">
              </el-select-v2>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="坯布物料" prop="pbMaterialId">
              <el-select-v2
                  v-model="addEditDialogForm.pbMaterialId"
                  filterable
                  :options="pbMaterialSelect"
                  :disabled="true"
                  style="width: 90%"
                  clearable
                  placeholder="请选择坯布物料">
              </el-select-v2>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="设备类别" prop="equipmentCategoryId">
              <el-select
                  v-model="addEditDialogForm.equipmentCategoryId"
                  placeholder="请选择设备"
                  clearable
                  filterable
                  :disabled="true"
                  style="width: 90%"
              >
                <el-option
                    v-for="item in equipmentCategorySelect"
                    :key="item.id"
                    :label="item.code + ' [' + item.name + ']'"
                    :value="item.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="规格型号" prop="specification">
              <el-input v-model="addEditDialogForm.specification" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入规格型号"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="毛高" prop="pileHeight">
              <el-input v-model="addEditDialogForm.pileHeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入毛高"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="克重" prop="gramWeight">
              <el-input v-model="addEditDialogForm.gramWeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入克重"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="条距" prop="barSpacing">
              <el-input v-model="addEditDialogForm.barSpacing" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入条距"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="彩条数" prop="colorBarNum">
              <el-input v-model="addEditDialogForm.colorBarNum" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入彩条数"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="坯布克重" prop="greyWeight">
              <el-input v-model="addEditDialogForm.greyWeight" style="width: 90%"
                        :disabled="true"
                        placeholder="请输入坯布克重"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="幅宽" prop="breadth">
              <el-input v-model="addEditDialogForm.breadth" style="width: 90%"
                        placeholder="请输入幅宽"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="定型温度" prop="shapingTemp">
              <el-input v-model="addEditDialogForm.shapingTemp" style="width: 90%"
                        placeholder="请输入定型温度"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="烫光" prop="lustring">
              <el-input v-model="addEditDialogForm.lustring" style="width: 90%"
                        placeholder="请输入烫光"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="刷毛" prop="brushing">
              <el-input v-model="addEditDialogForm.brushing" style="width: 90%"
                        placeholder="请输入刷毛"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="裁条宽度" prop="barWidth">
              <el-input v-model="addEditDialogForm.barWidth" style="width: 90%"
                        placeholder="请输入裁条宽度"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="计划数量" prop="planQuantity">
              <el-input v-model.number="addEditDialogForm.planQuantity"
                        style="width: 90%"
                        placeholder="请输入计划数量"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="单位" prop="unitId">
              <el-select
                  v-model="addEditDialogForm.unitId"
                  placeholder="请选择单位"
                  clearable
                  filterable
                  :disabled="true"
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
            <el-form-item label="下机米数" prop="cutLength">
              <el-input v-model.number="addEditDialogForm.cutLength"
                        style="width: 90%"
                        placeholder="请输入下机米数"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划下机件数" prop="planPcs">
              <el-input v-model.number="addEditDialogForm.planPcs" style="width: 90%"
                        placeholder="请输入计划下机件数"/>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="计划开始时间" prop="planStartTime">
              <el-date-picker
                  clearable
                  v-model="addEditDialogForm.planStartTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择计划开始时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划完成时间" prop="planEndTime">
              <el-date-picker
                  clearable
                  v-model="addEditDialogForm.planEndTime"
                  type="datetime"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  placeholder="选择计划完成时间"
                  style="width: 90%"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="12">
            <el-form-item label="备注" prop="remark">
              <el-input v-model="addEditDialogForm.remark" style="width: 90%" type="textarea"
                        placeholder="请输入内容"/>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddAndUpdateDialog">取 消</el-button>
          <el-button type="primary" @click="handleSaveProductionOrder">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog :title="scheduleDialogTitle" v-model="scheduleDialogShow" width="1300px" append-to-body draggable>
      <div>
        <h3>绒经整经工序工单</h3>
        <el-table
            :data="rjProcessOrderList"
            highlight-current-row
            stripe
            border
            style="width: 100%">
          <el-table-column label="绒经设备" align="center" width="150">
            <template #default="{ row }">
              <el-select
                  v-model="row.equipmentId"
                  filterable
                  placeholder="请选择绒经设备"
                  @change="(data) => handleChangeRjEquipment(data, row)">
                <el-option
                    v-for="equipment in rjEquipmentList"
                    :key="equipment.id"
                    :label="equipment.name"
                    :value="equipment.id">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="计划开始时间" align="center" width="200">
            <template #default="{ row }">
              <el-date-picker
                  v-model="row.planStartTime"
                  type="datetime"
                  placeholder="选择计划开始时间"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  style="width: 100%;"
                  @change="(data) => handleChangeRjPlanStartTime(data, row)"
              >
              </el-date-picker>
            </template>
          </el-table-column>
          <el-table-column label="计划完成时间" align="center" width="200">
            <template #default="{ row }">
              <el-date-picker
                  v-model="row.planEndTime"
                  type="datetime"
                  placeholder="选择计划完成时间"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  style="width: 100%;"
                  @change="(data) => handleChangeRjPlanEndTime(data, row)"
              >
              </el-date-picker>
            </template>
          </el-table-column>
          <el-table-column label="物料名称" align="center" prop="materialName" width="150" />
          <el-table-column label="物料编码" align="center" prop="materialCode" width="150" />
          <el-table-column label="计划数量" align="center" prop="planQuantity" width="150" />
          <el-table-column label="单位" align="center" prop="unitName" width="150" />
          <el-table-column label="工单编码" align="center" prop="productionOrderCode" width="170" />
          <el-table-column label="工序名称" align="center" prop="processName" width="150" />
          <el-table-column label="工序编码" align="center" prop="processCode" width="150" />
          <el-table-column label="下道工序名称" align="center" prop="nextProcessName" width="150" />
          <el-table-column label="下道工序编码" align="center" prop="nextProcessCode" width="150" />
          <el-table-column label="状态" align="center" prop="status" :formatter="formatProcessOrderStatus" width="150" />
          <el-table-column label="类型" align="center" prop="type" :formatter="formatProcessOrderType" width="150" />
          <el-table-column label="实际完成数量" align="center" prop="actualQuantity" width="150" />
          <el-table-column label="实际完成件数" align="center" prop="actualPcs" width="150" />
          <el-table-column label="实际开始时间" align="center" prop="actualStartTime" width="160" />
          <el-table-column label="实际完成时间" align="center" prop="actualEndTime" width="160" />
          <el-table-column label="备注" align="center" prop="remark" width="120" />
          <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
        </el-table>

        <h3>织布工序工单</h3>
        <el-table
            :data="zbProcessOrderList"
            highlight-current-row
            stripe
            border
            style="width: 100%">
          <el-table-column label="织布设备" align="center" width="150">
            <template #default="{ row }">
              <el-select
                  v-model="row.equipmentId"
                  filterable
                  placeholder="请选择织布设备"
                  @change="(data) => handleChangeZbEquipment(data, row)">
                <el-option
                    v-for="equipment in zbEquipmentList"
                    :key="equipment.id"
                    :label="equipment.name"
                    :value="equipment.id">
                </el-option>
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="计划开始时间" align="center" width="200">
            <template #default="{ row }">
              <el-date-picker
                  v-model="row.planStartTime"
                  type="datetime"
                  placeholder="选择计划开始时间"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  style="width: 100%;"
                  @change="(data) => handleChangeZbPlanStartTime(data, row)"
              >
              </el-date-picker>
            </template>
          </el-table-column>
          <el-table-column label="计划完成时间" align="center" width="200">
            <template #default="{ row }">
              <el-date-picker
                  v-model="row.planEndTime"
                  type="datetime"
                  placeholder="选择计划完成时间"
                  value-format="YYYY-MM-DD HH:mm:ss"
                  style="width: 100%;"
                  @change="(data) => handleChangeZbPlanEndTime(data, row)"
              >
              </el-date-picker>
            </template>
          </el-table-column>
          <el-table-column label="物料名称" align="center" prop="materialName" width="150" />
          <el-table-column label="物料编码" align="center" prop="materialCode" width="150" />
          <el-table-column label="计划数量" align="center" prop="planQuantity" width="150" />
          <el-table-column label="单位" align="center" prop="unitName" width="150" />
          <el-table-column label="计划下机件数" align="center" prop="planPcs" width="150" />
          <el-table-column label="工单编码" align="center" prop="productionOrderCode" width="170" />
          <el-table-column label="工序名称" align="center" prop="processName" width="150" />
          <el-table-column label="工序编码" align="center" prop="processCode" width="150" />
          <el-table-column label="下道工序名称" align="center" prop="nextProcessName" width="150" />
          <el-table-column label="下道工序编码" align="center" prop="nextProcessCode" width="150" />
          <el-table-column label="状态" align="center" prop="status" :formatter="formatProcessOrderStatus" width="150" />
          <el-table-column label="类型" align="center" prop="type" :formatter="formatProcessOrderType" width="150" />
          <el-table-column label="实际完成数量" align="center" prop="actualQuantity" width="150" />
          <el-table-column label="实际完成件数" align="center" prop="actualPcs" width="150" />
          <el-table-column label="实际开始时间" align="center" prop="actualStartTime" width="160" />
          <el-table-column label="实际完成时间" align="center" prop="actualEndTime" width="160" />
          <el-table-column label="备注" align="center" prop="remark" width="120" />
          <el-table-column label="创建时间" align="center" prop="createTime" width="160" />
        </el-table>
      </div>

      <template #footer>
        <el-button
            type="primary"
            plain
            @click="handleSaveProcessOrder">确认</el-button>
      </template>
    </el-dialog>

  </div>
</template>

<style scoped>
</style>

<script setup>
import {onMounted, ref, watch} from 'vue';
import _ from "lodash-es";
import {
  cancelProductionOrder,
  exceptionProductionOrder,
  forcedEndOrder, generateRjZbProcessOrder,
  getMaterialByBomIdAndMaterialGroupCode,
  getProductionOrderDetailList,
  getProductionOrderList,
  mtsAddProductionOrder,
  mtsUpdateProductionOrder,
  scheduleProductionOrder
} from "@/api/production-order/production-order.js"
import {getEquipmentCategorySelect} from "@/api/factory/equipment-management/equipmentCategory.js";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js"
import {getFabricSelect} from "@/api/factory/material/fabric.js";
import modal from "@/plugins/modal.js";
import {getProcessSelect} from "@/api/factory/technique/process.js";
import {getRouteProcessList, getRouteSelect} from "@/api/factory/technique/route.js";
import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {getAllMaterialList, getMaterialInfo} from "@/api/factory/material/material.js";
import {getAllBomList, getBomDetailList} from "@/api/factory/bom/bom.js";
import {allListMaterialGroup} from "@/api/factory/material/materialGroup.js";
import * as dic from "@/api/dic.js";
import {getAllSampleList} from "@/api/factory/sample/sample.js";

// 查询参数
const zbProductionOrderQueryForm = ref({
  code: undefined,
  saleOrderCode: undefined,
  customerName: undefined,
  materialCode: undefined,
  earliestDeliveryTime: undefined,
  latestDeliveryTime: undefined,
  status: undefined,
  equipmentCategoryId: undefined,
  pageNum: 1,
  pageSize: 10
});
const zbProductionOrderQueryFormRef = ref(null);

const dateRange = ref([]);
const handleDateRangeChange = (value) => {
  zbProductionOrderQueryForm.value.earliestDeliveryTime = value ? value[0] : undefined;
  zbProductionOrderQueryForm.value.latestDeliveryTime = value ? value[1] : undefined;

  console.log(zbProductionOrderQueryForm.value)
}

const actions = [
  { label: '搜索', icon: 'Search', handler: handleProductionOrderQuery },
  { label: '重置', icon: 'Refresh', handler: resetProductionOrderQueryForm },
  { label: '手动排程(单选)', icon: 'Rank', handler: handleManualScheduleProductionOrder },
  // { label: '自动排程(多选)', icon: 'Rank', handler: handleAutoScheduleProductionOrder },
  { label: '取消工单', icon: 'Close', handler: handleCancelProductionOrder },
  // { label: '新增', icon: 'Plus', handler: handleAddProductionOrder },
  { label: '强制结束', icon: 'Close', handler: handleForcedEnd },
];

// ----------------------------------------------------- 生产工单 -----------------------------------------------------
// 工单列表
const productionOrderList = ref([]);
// 列表总数
const productionOrderListTotal = ref(0);

// 加载
const loading = ref(true);
// 工单类型 0:MTS 1:MTO 2:底经MTS
const type = ['MTS', 'MTO', '底径MTS']
const formatType = (row) => {
  return type[row.type] || '未知类型';
}

// 状态 0:未排程 1:已排程 2:已排产 3:生产中 4:已完成 5:强制结束
const status = ['未排程', '已排程', '已排产', '生产中', '已完成', '强制结束']
const formatStatus = (row) => {
  return status[row.status] || '未知状态';
}


// 初始调用
onMounted(() => {
  // 工单list
  useGetProductionOrderList();
  // 产成品list
  useGetCpMaterialList();
  // 坯布物料list
  useGetPbMaterialList();
  // 单位list
  useGetUnitSelect();
  // 设备类别list
  useGetEquipmentCategorySelect();
  // 材质list
  useGetFabricSelect();
  // 工序list
  useGetProcessList();
  // 工艺list
  useGetRouteList();
  // 设备list
  useGetEquipmentList();
  // bomList
  useGetBomList();
  // materialGroupList
  useGetMaterialGroupList();
});

const materialGroupList = ref([]);
function useGetMaterialGroupList() {
  allListMaterialGroup().then(response => {
    materialGroupList.value = response.data;
  })
}

const bomList = ref([]);
const packageBomSelect = ref([]);

function useGetBomList() {
  const bomQuery = {
    isDefault: 1
  }
  getAllBomList(bomQuery.value).then(response => {
    _.forEach(response.data, bom => {
      bomList.value.push(bom)

      if (bom.bomCategoryCode === 'BZ') {
        packageBomSelect.value.push({
          value: bom.id,
          label: bom.code
        })
      }
    });
  })
}

// 获取设备
const equipmentList = ref([]);
function useGetEquipmentList() {
  getEquipmentSelect().then(response => {
    equipmentList.value = response.data;
  })
}


// 获取工艺
const routeList = ref([]);
function useGetRouteList() {
  getRouteSelect().then(response => {
    routeList.value = response.data;
  })
}

// 获取工序
const processList = ref([]);
function useGetProcessList() {
  getProcessSelect().then(response => {
    processList.value = response.data;
  })
}

// 产成品
const cpMaterialSelect = ref([]);
function useGetCpMaterialList() {
  const materialQuery = {
    // materialCategoryCode: 'CHLB05_SYS'
    materialGroupCode: 'C'
  };
  getAllMaterialList(materialQuery).then(response => {
    _.forEach(response.data, material => {
      cpMaterialSelect.value.push({
        value: material.id,
        label: `${material.code} [${material.name}] [${material.specification}]`,
        material
      })
    })
  })
}
// 坯布物料
const pbMaterialSelect = ref([]);
function useGetPbMaterialList() {
  const materialQuery = {
    materialGroupCode: 'P'
  };
  getAllMaterialList(materialQuery).then(response => {
    _.forEach(response.data, material => {
      pbMaterialSelect.value.push({
        value: material.id,
        label: `${material.code} [${material.name}] [${material.specification}]`,
        material
      })
    })
  })
}


// 产品下拉触发事件
async function handleChangeCpMaterialSelect(selectedId) {
  addEditDialogForm.value.pbMaterialId = undefined
  addEditDialogForm.value.unitId = undefined
  addEditDialogForm.value.equipmentCategoryId = undefined
  addEditDialogForm.value.specification = undefined
  // 毛高，克重，条距，彩条数，坯布克重
  addEditDialogForm.value.pileHeight = undefined
  addEditDialogForm.value.gramWeight = undefined
  addEditDialogForm.value.barSpacing = undefined
  addEditDialogForm.value.colorBarNum = undefined
  addEditDialogForm.value.greyWeight = undefined
  // 幅宽
  addEditDialogForm.value.breadth = undefined
  // 定型温度，烫光，刷毛
  addEditDialogForm.value.shapingTemp = undefined
  addEditDialogForm.value.lustring = undefined
  addEditDialogForm.value.brushing = undefined

  const selectedCpMaterial = _.find(cpMaterialSelect.value, o => o.value === selectedId);
  if (selectedCpMaterial) {
    console.log('选中的产品:', selectedCpMaterial.material);
    // 产品bom
    const bom = _.find(bomList.value, bom => bom.materialId === selectedId);
    if (bom) {
      const query = {
        bomId: bom?.id,
        materialGroupCode: 'P'
      }
      const result = await getMaterialByBomIdAndMaterialGroupCode(query);
      // 坯布物料
      addEditDialogForm.value.pbMaterialId = result.data[0].materialId
    }
    addEditDialogForm.value.unitId = selectedCpMaterial.material.unitId
    addEditDialogForm.value.equipmentCategoryId = selectedCpMaterial.material.equipmentCategoryId
    addEditDialogForm.value.specification = selectedCpMaterial.material.specification
    addEditDialogForm.value.pileHeight = selectedCpMaterial.material.pileHeight
    addEditDialogForm.value.gramWeight = selectedCpMaterial.material.gramWeight
    addEditDialogForm.value.barSpacing = selectedCpMaterial.material.barSpacing
    addEditDialogForm.value.colorBarNum = selectedCpMaterial.material.colorBarNum
    addEditDialogForm.value.greyWeight = selectedCpMaterial.material.greyWeight
    addEditDialogForm.value.shapingTemp = selectedCpMaterial.material.shapingTemp
    addEditDialogForm.value.lustring = selectedCpMaterial.material.lustring
    addEditDialogForm.value.brushing = selectedCpMaterial.material.brushing

    const result_1 = (await getAllSampleList({
      materialCode: selectedCpMaterial.material.code
    }))?.data;
    // 幅宽
    addEditDialogForm.value.breadth = result_1[0].breadth;

  }
}




// 单位下拉
const unitSelect = ref([]);
function useGetUnitSelect() {
  getBaseUnitSelect().then(response => {
    unitSelect.value = response.data;
  })
}
// 设备类别下拉
const equipmentCategorySelect = ref([]);
function useGetEquipmentCategorySelect() {
  getEquipmentCategorySelect().then(response => {
    equipmentCategorySelect.value = response.data;
  });
}
// 材质下拉
const fabricSelect = ref([]);
function useGetFabricSelect() {
  getFabricSelect().then(response => {
    fabricSelect.value = response.data;
  });
}

// 搜索
function handleProductionOrderQuery() {
  // 获取工单数据
  useGetProductionOrderList();
}

const selectedProductionOrderList = ref([]);
async function handleSelectionChange(selection) {
  selectedProductionOrderList.value = selection;
  console.log('选中的生产工单List：', selectedProductionOrderList);
}

// 重置查询
function resetProductionOrderQueryForm() {
  zbProductionOrderQueryForm.value = {
    code: undefined,
    saleOrderCode: undefined,
    customerName: undefined,
    materialCode: undefined,
    earliestDeliveryTime: undefined,
    latestDeliveryTime: undefined,
    status: undefined,
    equipmentCategoryId: undefined
  }
  dateRange.value = []
  useGetProductionOrderList();
}


// 根据工艺路线和工序，找到工序的id，和下一道工序
async function getProcessAndNextProcessByRouteProcess(routeCode, processCode) {
  const routeId = _.find(routeList.value, route => route.code === routeCode)?.id;
  if (!routeId) return modal.msgWarning(routeCode+'工艺未找到');
  const process = _.find(processList.value, process => process.code === processCode);
  if (!process) return modal.msgWarning(processCode+'工序未找到');

  // 工艺路线
  const result = await getRouteProcessList(routeId);
  const routeProcessList = result.data;
  // 当前工序sequence
  const sequence = _.find(routeProcessList, routeProcess => routeProcess.processId === process.id)?.sequence;
  // 下一道工序id
  const nextProcessId = _.find(routeProcessList, routeProcess => routeProcess.sequence === (sequence+1))?.processId;
  const nextProcess = _.find(processList.value, process => process.id === nextProcessId);

  return [process, nextProcess];
}

// 根据产品，递归搜索绒经物料和bomDetail
async function getBomDetailByMaterialAndMaterialGroup(materialId, materialGroupCode) {
  const bom = _.find(bomList.value, bom => bom.materialId === materialId);
  if (bom) {
    const bomDetailList = (await getBomDetailList(bom.id))?.data || [];
    for (const bomDetail of bomDetailList) {
      const material = (await getMaterialInfo({id: bomDetail.materialId}))?.data;
      if (material) {
        const materialGroupObj = _.find(materialGroupList.value, materialGroup => materialGroup.id === material.materialGroupId);
        if (_.startsWith(materialGroupObj.code, materialGroupCode)) {
          return [material, bomDetail];
        } else {
          const result = await getBomDetailByMaterialAndMaterialGroup(material.id, materialGroupCode);
          if (result) {
            return result;
          }
        }
      }
    }
  }
  return null;
}

// 绒经设备下拉
const rjEquipmentList = ref([]);
// 织布设备下拉
const zbEquipmentList = ref([]);

// 手动排程
async function handleManualScheduleProductionOrder() {

  if (selectedProductionOrderList.value.length === 0) {
    modal.msgWarning("请选择一条未排程的工单！")
    return;
  }
  if (selectedProductionOrderList.value.length > 1) {
    modal.msgWarning("手动排程只可选择一条工单数据！")
    return;
  }
  const currentProductionOrder = selectedProductionOrderList.value[0];
  console.log("工单信息", currentProductionOrder)

  // 判断状态!=0
  if (currentProductionOrder.status !== 0) {
    modal.msgWarning("请选择状态为未排程的工单！")
    return;
  }
  // 幅宽为0
  if (currentProductionOrder.breadth === 0) {
    modal.msgWarning("未设置幅宽，不可排程！")
    return;
  }

  rjEquipmentList.value = [];
  zbEquipmentList.value = [];
  // 设备下拉筛选
  _.forEach(equipmentList.value, equipment => {
    if (currentProductionOrder.equipmentCategoryCode === dic.equipmentCategoryCode["平机"]) {

      if (equipment.equipmentCategoryCode === dic.equipmentCategoryCode["平机"]) {
        zbEquipmentList.value.push(equipment);
      } else if (equipment.equipmentCategoryCode === dic.equipmentCategoryCode["平机-绒经"]) {
        rjEquipmentList.value.push(equipment);
      }

    } else if (currentProductionOrder.equipmentCategoryCode === dic.equipmentCategoryCode["大经编"] ||
        currentProductionOrder.equipmentCategoryCode === dic.equipmentCategoryCode["小经编"]) {

      if (equipment.equipmentCategoryCode === currentProductionOrder.equipmentCategoryCode) {
        zbEquipmentList.value.push(equipment);
      } else if (equipment.equipmentCategoryCode === dic.equipmentCategoryCode["经编-绒经"]) {
        rjEquipmentList.value.push(equipment);
      }

    }
  })


  // 工序工单初始化
  rjProcessOrderList.value = [];
  zbProcessOrderList.value = [];
  // 获取rj工序在工艺路线中的id与下一工序
  const rj = await getProcessAndNextProcessByRouteProcess(dic.RouteCode["绒经整经-织布"], dic.ProcessCode["绒经整经"]);
  // 获取zb工序在工艺路线中的id与下一工序
  const zb = await getProcessAndNextProcessByRouteProcess(dic.RouteCode["绒经整经-织布"], dic.ProcessCode["织布"]);

  // 织布设备 != 大经编，生成绒经工序工单
  if (currentProductionOrder.equipmentCategoryCode !== dic.equipmentCategoryCode["大经编"]) {

    // 根据产品，递归搜索绒经物料和bomDetail
    const result_dj = await getBomDetailByMaterialAndMaterialGroup(currentProductionOrder.materialId, 'R');
    if (!result_dj) {
      modal.msgError('产品：' + currentProductionOrder.materialCode + '，未找到绒经物料！');
      return;
    }
    const rjMaterialInfo = result_dj[0];
    const rjBomDetail = result_dj[1];
    console.log('递归搜索绒经物料和bomDetail')
    console.log(result_dj[0], result_dj[1]);

    let convertPlanQuantity;
    if (rjMaterialInfo?.fabricName === '丝光大师') {
      convertPlanQuantity = (currentProductionOrder.planQuantity * (currentProductionOrder.gramWeight * currentProductionOrder.breadth + 40) )/ 1000;
    } else {
      convertPlanQuantity = (currentProductionOrder.planQuantity *
          (currentProductionOrder.gramWeight * currentProductionOrder.breadth - 30)) / 1000;
    }
    // 计算绒经工序工单数量 = 总数（绒经需米数转KG） * 分子/分母
    const rjPlanQuantity = ((convertPlanQuantity * rjBomDetail.numerator)/rjBomDetail.denominator).toFixed(4);

    // 生成绒经整经工序工单
    const rjProcessOrder = {
      productionOrderId: currentProductionOrder.id,
      productionOrderCode: currentProductionOrder.code,
      type: 1,
      processId: rj[0]?.id,
      processCode: rj[0]?.code,
      processName: rj[0]?.name,
      nextProcessId: rj[1]?.id,
      nextProcessCode: rj[1]?.code,
      nextProcessName: rj[1]?.name,
      materialId: rjMaterialInfo.id,
      materialCode: rjMaterialInfo.code,
      materialName: rjMaterialInfo.name,
      equipmentId: undefined,
      equipmentCategoryId: undefined,
      planQuantity: rjPlanQuantity,
      actualQuantity: 0,
      unitId: rjBomDetail.unitId,
      unitName: rjBomDetail.unitName,
      planStartTime: undefined,
      planEndTime: undefined,
      actualStartTime: undefined,
      actualEndTime: undefined,
      cutLength: currentProductionOrder.cutLength,
      planPcs: currentProductionOrder.planPcs,
      actualPcs: 0,
      specification: rjMaterialInfo.specification,
      status: 0,
      planProgress: 0,
      completeProgress: 0,
      chartColor: currentProductionOrder.chartColor,
      remark: '工单计划数量：'+  currentProductionOrder.planQuantity
    };
    rjProcessOrderList.value.push(rjProcessOrder);
  }


  // 根据产品，递归搜索织布物料和bomDetail
  const result_pb = await getBomDetailByMaterialAndMaterialGroup(currentProductionOrder.materialId, 'P');
  if (!result_pb) {
    modal.msgError('产品：' + currentProductionOrder.materialCode + '，未找到坯布物料！');
    return;
  }
  const pbMaterialInfo = result_pb[0];
  const pbBomDetail = result_pb[1];
  console.log('递归搜索坯布物料和bomDetail')
  console.log(result_pb[0], result_pb[1]);
  // 计算坯布工序工单数量 = 总数 * 分子/分母
  const pbPlanQuantity = ((currentProductionOrder.planQuantity * pbBomDetail.numerator)/pbBomDetail.denominator).toFixed(2);
  console.log(pbPlanQuantity);

  // 生成织布工序工单
  const zbProcessOrder = {
    productionOrderId: currentProductionOrder.id,
    productionOrderCode: currentProductionOrder.code,
    type: 2,
    processId: zb[0]?.id,
    processCode: zb[0]?.code,
    processName: zb[0]?.name,
    nextProcessId: zb[1]?.id,
    nextProcessCode: zb[1]?.code,
    nextProcessName: zb[1]?.name,
    materialId: pbMaterialInfo.id,
    materialCode: pbMaterialInfo.code,
    materialName: pbMaterialInfo.name,
    equipmentId: undefined,
    equipmentCategoryId: currentProductionOrder.equipmentCategoryId,
    planQuantity: pbPlanQuantity,
    actualQuantity: 0,
    unitId: pbBomDetail.unitId,
    unitName: pbBomDetail.unitName,
    planStartTime: undefined,
    planEndTime: undefined,
    actualStartTime: undefined,
    actualEndTime: undefined,
    cutLength: currentProductionOrder.cutLength,
    planPcs: currentProductionOrder.planPcs,
    actualPcs: 0,
    specification: pbMaterialInfo.specification,
    status: 0,
    planProgress: 0,
    completeProgress: 0,
    chartColor: currentProductionOrder.chartColor
  };
  zbProcessOrderList.value.push(zbProcessOrder);

  scheduleDialogShow.value = true;
}

// 自动排程
async function handleAutoScheduleProductionOrder() {
  if (selectedProductionOrderList.value.length > 0) {
    // 判断状态 >= 1已排程 存在已排程工单
    const existScheduleOrder = _.some(selectedProductionOrderList.value, productionOrder => {
      return productionOrder.status >= 1;
    })
    if (existScheduleOrder) {
      modal.msgWarning("请选择未排程工单！")
      return;
    }

    // 生产工单自动排程
    await scheduleProductionOrder(selectedProductionOrderList.value);

    modal.msgSuccess("自动排程完成");
    await useGetProductionOrderList();
  }
  else {
      modal.msgWarning("请选择要排程的工单！")
  }
}

// 取消工单
async function handleCancelProductionOrder() {
  if (selectedProductionOrderList.value.length > 0) {
    // 判断状态 >= 3生产中 存在不可取消工单
    const existInvalidOrder = _.some(selectedProductionOrderList.value, productionOrder => {
      return productionOrder.status >= 3;
    })
    if (existInvalidOrder) {
      modal.msgWarning("工单状态>=生产中不可取消！")
      return;
    }

    try {
      const result = await modal.confirm('确认取消该工单？');
      if (result === 'confirm') {
        for (let productionOrder of selectedProductionOrderList.value) {
          await cancelProductionOrder({id : productionOrder.id });
        }
        modal.msgSuccess("取消工单成功");
        await useGetProductionOrderList();
      }
    } catch (e) {
      console.log(e)
    }

  } else {
    modal.msgWarning("请选择要取消的工单！")
  }
}

// ----------------------------------------------------- 强制结束 -----------------------------------------------------
async function handleForcedEnd() {
  if (selectedProductionOrderList.value.length > 0) {
    try {
      const result = await modal.confirm("请确认是否强制结束!");
      if (result === 'confirm') {
        for (let productionOrder of selectedProductionOrderList.value) {
          await forcedEndOrder({id: productionOrder.id, type: 1});
        }
      }
      modal.msgSuccess("强制结束工单成功！");
      await useGetProductionOrderList();
    } catch (e) {
      console.log(e)
    }

  } else {
    modal.msgWarning("请选择要强制结束的工单！")
  }
}

// 新增或修改工单列表
function handleAddProductionOrder() {
  resetAddEditDialogForm();
  addEditDialogForm.value.status = 0;
  addEditDialogForm.value.type = 0;
  addEditDialogForm.value.planQuantity = 0;
  addEditDialogForm.value.cutLength = 0;
  addEditDialogForm.value.planPcs = 0;

  addEditDialogShow.value = true;
  addEditDialogTitle.value = '新增备库工单';
}

// 工单操作修改
async function handleUpdateProductionOrder(row) {
  addEditDialogTitle.value = '修改备库工单';
  console.log(row);
  // 获取工单明细list
  const result = await getProductionOrderDetailList({ productionOrderId: row.id });
  const productionOrderDetailList = result.data;
  console.log(productionOrderDetailList[0])

  // 仅MTS方式可修改，且未排产前可修改，条件 type=0 && status = 0
  if (row.type === 0 && row.status === 0) {
    resetAddEditDialogForm();
    // 产品下拉触发
    await handleChangeCpMaterialSelect(row.materialId);

    addEditDialogForm.value = {
      ...addEditDialogForm.value,
      id: row.id,
      productionOrderDetailId: productionOrderDetailList[0].id,
      code: row.code,
      cpMaterialId: row.materialId, // 产品
      type: row.type,
      status: row.status,
      earliestDeliveryTime: row.earliestDeliveryTime,
      latestDeliveryTime: row.latestDeliveryTime,
      planQuantity: row.planQuantity,
      cutLength: row.cutLength,
      planPcs: row.planPcs,
      planStartTime: row.planStartTime,
      planEndTime: row.planEndTime,
      actualQuantity: row.actualQuantity,
      actualPcs: row.actualPcs,
      actualStartTime: row.actualStartTime,
      actualEndTime: row.actualEndTime,
      shapingTemp: row.shapingTemp,
      lustring: row.lustring,
      brushing: row.brushing,
      barWidth: row.barWidth,
      breadth: row.breadth,
      remark: row.remark,
    };

    addEditDialogShow.value = true;
  } else {
    modal.msgWarning('工单状态：' + status[row.status]+'，不可修改');
  }
}

// 工单生产异常处理
async function handleExceptionProductionOrder(row) {
  try {
    const result = await modal.confirm('工单编码：' + row.code + '，确认工单异常？');
    console.log(result);
    await exceptionProductionOrder({ productionOrderId: row.id });
    await useGetProductionOrderList();
  } catch (error) {
    console.log(error); // 点击“取消”时输出
  }

}

// 获取工单列表
async function useGetProductionOrderList() {
  const result = await getProductionOrderList(zbProductionOrderQueryForm.value);
  productionOrderList.value = result.data.list;
  productionOrderListTotal.value = result.data.total;
  loading.value = false;
}


// ----------------------------------------------------- 生产工单明细 -----------------------------------------------------
const detailDialogTitle = ref('工单明细');
const detailDialogShow = ref(false);
const detailLoading = ref(false);

const showProductionOrderDetailList = ref([]);
// 详情按钮点击,显示对应工单明细
async function handleShowDetail(row) {
  detailDialogShow.value = true;
  detailLoading.value = true;
  const result = await getProductionOrderDetailList({ productionOrderId: row.id });
  showProductionOrderDetailList.value = result.data;
  detailLoading.value = false;
}
function handleCloseDetail() {
  detailDialogShow.value = false;
}

// ----------------------------------------------------- 新增修改弹窗显示 -----------------------------------------------------
const addEditDialogShow = ref(false);
// 新增修改弹窗标题文本
const addEditDialogTitle = ref('');

// 新增修改弹窗参数
const addEditDialogForm = ref({
  id: undefined,
  code: undefined,
  cpMaterialId: undefined,
  pbMaterialId: undefined,
  unitId: undefined,
  equipmentCategoryId: undefined,
  type: 0,
  status: 0,
  earliestDeliveryTime: undefined,
  latestDeliveryTime: undefined,
  planQuantity: 0,
  planPcs: 0,
  cutLength: 0,
  planStartTime: undefined,
  planEndTime: undefined,
  actualQuantity: 0,
  actualPcs: 0,
  actualStartTime: undefined,
  actualEndTime: undefined,
  specification: undefined,
  shapingTemp: undefined,
  lustring: undefined,
  brushing: undefined,
  barWidth: undefined,
  pileHeight: undefined,
  gramWeight: undefined,
  breadth: undefined,
  barSpacing: undefined,
  colorBarNum: undefined,
  greyWeight: undefined,
  remark: undefined
});
const addEditDialogFormRef = ref(null);

// 新增修改弹窗规则定义
const addEditDialogRules = {
  cpMaterialId: [
    { required: true, message: '产品不能为空', trigger: 'change' }
  ],
  pbMaterialId: [
    { required: true, message: '坯布物料不能为空', trigger: 'change' }
  ],
  equipmentCategoryId: [
    { required: true, message: '设备类别不能为空', trigger: 'change' }
  ],
  breadth: [
    { required: true, message: '幅宽不能为空', trigger: 'change' }
  ],
  shapingTemp: [
    { required: true, message: '定型温度不能为空', trigger: 'change' }
  ],
  planQuantity: [
    { required: true, message: '计划数量不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '计划数量必须>=0', trigger: 'blur' }
  ],
  cutLength: [
    { required: true, message: '下机米数不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '下机米数必须>=0', trigger: 'blur' }
  ],
  planPcs: [
    { required: true, message: '计划下机件数不能为空', trigger: 'blur' },
    { type: 'number', min: 0, message: '计划下机件数必须>=0', trigger: 'blur' }
  ],
  planStartTime: [
    { required: true, message: '计划开始时间不能为空', trigger: 'blur' },
  ],
  planEndTime: [
    { required: true, message: '计划结束时间不能为空', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        const startTime = addEditDialogForm.value.planStartTime;
        // 如果开始时间和结束时间都已填写，且结束时间早于或等于开始时间，则提示错误
        if (startTime && value && new Date(startTime) >= new Date(value)) {
          callback(new Error('计划完成时间必须晚于计划开始时间'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
};

watch(
    () => [addEditDialogForm.value.planQuantity, addEditDialogForm.value.cutLength],
    () => {
      updatePlanPcs();
    }
);

// 计划下机件数 = 计划数量/下机米数
function updatePlanPcs() {
  const { equipmentCategoryId, planQuantity, cutLength } = addEditDialogForm.value;
  if (equipmentCategoryId && planQuantity && cutLength > 0) {
    if (planQuantity < cutLength) {
      modal.msgWarning('计划数量要大于下机米数！')
      addEditDialogForm.value.planPcs = 0;
      return;
    }

    const equipmentCategory = _.find(equipmentCategorySelect.value, equipmentCategory => equipmentCategory.id === equipmentCategoryId);
    console.log(equipmentCategory)
    const num = equipmentCategory.code === dic.equipmentCategoryCode["平机"] ? 2 : (equipmentCategory.code === dic.equipmentCategoryCode["小经编"] ? 2 : (equipmentCategory.code === dic.equipmentCategoryCode["大经编"] ? 4 : undefined) )
    if (!num) {
      modal.msgWarning('设备类别不正确！')
      return
    }

    const divisor = cutLength * num; // 计算除数
    const quotient = Math.floor(planQuantity / divisor); // 计算商
    const remainder = planQuantity % divisor; // 计算余数
    if (remainder !== 0) {
      addEditDialogForm.value.planPcs = quotient * num + num;
    } else {
      addEditDialogForm.value.planPcs = quotient * num;
    }
  } else {
    // modal.msgWarning('请选择设备类别，计划数量不能为0，下机米数不能为0！');
    addEditDialogForm.value.planPcs = 0;
  }
}

// 重置弹窗表单数据
function resetAddEditDialogForm() {
  addEditDialogForm.value = {
    id: undefined,
    code: undefined,
    cpMaterialId: undefined,
    pbMaterialId: undefined,
    unitId: undefined,
    equipmentCategoryId: undefined,
    type: 0,
    status: 0,
    earliestDeliveryTime: undefined,
    latestDeliveryTime: undefined,
    planQuantity: 0,
    planPcs: 0,
    cutLength: 0,
    planStartTime: undefined,
    planEndTime: undefined,
    actualQuantity: 0,
    actualPcs: 0,
    actualStartTime: undefined,
    actualEndTime: undefined,
    specification: undefined,
    shapingTemp: undefined,
    lustring: undefined,
    brushing: undefined,
    barWidth: undefined,
    pileHeight: undefined,
    gramWeight: undefined,
    breadth: undefined,
    barSpacing: undefined,
    colorBarNum: undefined,
    greyWeight: undefined,
    remark: undefined
  };
  addEditDialogFormRef.value?.resetFields();
}

// 工单修改保存
function handleSaveProductionOrder() {
  addEditDialogFormRef.value.validate((valid) => {
    if (valid) {
      if (addEditDialogForm.value.id) {
        // 修改工单
        console.log(addEditDialogForm.value);
        mtsUpdateProductionOrder(addEditDialogForm.value).then(response => {
          modal.msgSuccess("修改MTS工单成功");
          addEditDialogShow.value = false;
          useGetProductionOrderList();
        })

      } else {
        // 添加工单
        console.log(addEditDialogForm.value);

        mtsAddProductionOrder(addEditDialogForm.value).then(response => {
          modal.msgSuccess("添加MTS工单成功");
          addEditDialogShow.value = false;
          useGetProductionOrderList();
        })
      }
    }
  });
}

// 工单新增修改取消
function cancelAddAndUpdateDialog() {
  resetAddEditDialogForm();
  addEditDialogShow.value = false;
}

// ----------------------------------------------------- 手动排程弹窗显示 -----------------------------------------------------
const scheduleDialogTitle = ref("工序工单");
const scheduleDialogShow = ref(false);
const rjProcessOrderList = ref([]);
const zbProcessOrderList = ref([]);

// 工单类型 1:绒经工单 2:织布工单 3:底径工单
const processOrderType = ['', '绒经工单', '织布工单', '底径工单']
const formatProcessOrderType = (row) => {
  return processOrderType[row.type] || '未知状态';
}

// 工序工单状态 0:未排产 1:已排产 2:生产中 3:已完成
const processOrderStatus = ['未排产', '已排产', '生产中', '已完成'];
const formatProcessOrderStatus = (row) => {
  return processOrderStatus[row.status] || '未知状态';
}

function handleChangeRjEquipment(selectEquipmentId, row) {
  // 选中设备的对象
  const selectEquipmentObj = _.find(equipmentList.value, o => o.id === selectEquipmentId);

  const rowIndex = _.findIndex(rjProcessOrderList.value, (item) => item === row);
  if (rowIndex === 0) {
    rjProcessOrderList.value = _.map(rjProcessOrderList.value, (item, index) => {
      return {
        ...item,
        equipmentId: selectEquipmentId,
        equipmentCategoryId: selectEquipmentObj.equipmentCategoryId
      };
    });
  }
}
function handleChangeZbEquipment(selectEquipmentId, row) {
  const rowIndex = _.findIndex(zbProcessOrderList.value, (item) => item === row);
  if (rowIndex === 0) {
    zbProcessOrderList.value = _.map(zbProcessOrderList.value, (item, index) => {
      return {
        ...item,
        equipmentId: selectEquipmentId,
      };
    });
  }
}


// 绒经工序工单开始时间触发
function handleChangeRjPlanStartTime(planStartTime, row) {
  if (row.planEndTime && new Date(planStartTime) >= new Date(row.planEndTime)) {
    row.planEndTime = null; // 清空结束时间
  }
  const rowIndex = _.findIndex(rjProcessOrderList.value, o => o === row);
  if (rowIndex === 0) {
    rjProcessOrderList.value = _.map(rjProcessOrderList.value, (o, index) => {
      if (index > 0) {
        return {
          ...o,
          planStartTime
        }
      }
      return o;
    })
  }
}

function handleChangeRjPlanEndTime(planEndTime, row) {
  if (new Date(row.planStartTime) >= new Date(planEndTime)) {
    modal.msgWarning('计划开始时间必须小于计划完成时间!');
    row.planEndTime = null; // 清空结束时间
  }

  const rowIndex = _.findIndex(rjProcessOrderList.value, o => o === row);
  if (rowIndex === 0) {
    rjProcessOrderList.value = _.map(rjProcessOrderList.value, (o, index) => {
      if (index > 0) {
        return {
          ...o,
          planEndTime
        }
      }
      return o;
    })
  }

}

// 织布工序工单时间触发
function handleChangeZbPlanStartTime(planStartTime, row) {
  if (row.planEndTime && new Date(planStartTime) >= new Date(row.planEndTime)) {
    row.planEndTime = null; // 清空结束时间
  }

  const rowIndex = _.findIndex(zbProcessOrderList.value, o => o === row);
  if (rowIndex === 0) {
    zbProcessOrderList.value = _.map(zbProcessOrderList.value, (o, index) => {
      if (index > 0) {
        return {
          ...o,
          planStartTime
        }
      }
      return o;
    })
  }

}
function handleChangeZbPlanEndTime(planEndTime, row) {
  if (new Date(row.planStartTime) >= new Date(planEndTime)) {
    modal.msgWarning('计划开始时间必须小于计划完成时间!');
    row.planEndTime = null; // 清空结束时间
  }

  const rowIndex = _.findIndex(zbProcessOrderList.value, o => o === row);
  if (rowIndex === 0) {
    zbProcessOrderList.value = _.map(zbProcessOrderList.value, (o, index) => {
      if (index > 0) {
        return {
          ...o,
          planEndTime
        }
      }
      return o;
    })
  }
}


function validatePositive(row, field) {
  if (row[field] <= 0) {
    row[field] = null; // 清空无效输入
    modal.msgWarning(`${field} 必须大于 0`);
  }
}

const mergeEquipmentList = ref([]);
// 生成工序工单
function handleSaveProcessOrder() {
  mergeEquipmentList.value = _.concat(rjProcessOrderList.value, zbProcessOrderList.value);
  console.log(mergeEquipmentList.value);


  const equValid = _.every(mergeEquipmentList.value, row => {
    return row.equipmentId && row.planStartTime && row.planEndTime;
  })
  if (!equValid) {
    modal.msgWarning('设备、计划开始时间和计划完成时间为必填项，计划数量和计划下机件数>0！')
    return;
  }

  generateRjZbProcessOrder(mergeEquipmentList.value).then(() => {
    modal.msgSuccess("生成工序工单成功");
    scheduleDialogShow.value = false;
    useGetProductionOrderList();
  })

}

</script>








