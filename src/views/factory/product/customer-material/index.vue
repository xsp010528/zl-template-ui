<template>
    <div class="app-container">

      <!-- 客户产品查询表单 -->
      <el-form :model="customerMaterialQueryParams" ref="customerMaterialQueryForm" :inline="true" key="1">
        <el-form-item label="客户" prop="customerId">
          <el-select
              v-model="customerMaterialQueryParams.customerId"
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
        <el-form-item label="产品" prop="materialId">
          <el-select-v2
              v-model="customerMaterialQueryParams.materialId"
              filterable
              :options="materialSelect"
              style="width: 90%"
              clearable
              placeholder="请选择产品">
          </el-select-v2>
        </el-form-item>
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleCustomerMaterialQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetCustomerMaterialQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddCustomerMaterial"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 客户产品表格 -->
      <el-table v-loading="loading" :data="customerMaterialList" stripe border>
        <el-table-column label="客户名称" align="center" key="customerName" prop="customerName"/>
        <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
        <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
        <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
        <el-table-column label="毛高" align="center" key="pileHeight" prop="pileHeight"/>
        <el-table-column label="克重" align="center" key="gramWeight" prop="gramWeight"/>
        <el-table-column label="彩条数" align="center" key="colorBarNum" prop="colorBarNum"/>
        <el-table-column label="条距" align="center" key="barSpacing" prop="barSpacing"/>
        <el-table-column label="坯布克重" align="center" key="greyWeight" prop="greyWeight"/>
        <el-table-column label="定型温度" align="center" key="shapingTemp" prop="shapingTemp"/>
        <el-table-column label="烫光" align="center" key="lustring" prop="lustring"/>
        <el-table-column label="刷毛" align="center" key="brushing" prop="brushing"/>
        <el-table-column label="包装方式" align="center" key="packageType" prop="packageType"/>
        <el-table-column label="包装长度" align="center" key="packageLength" prop="packageLength"/>
        <el-table-column label="段数" align="center" key="sections" prop="sections"/>
        <el-table-column label="下机长度" align="center" key="cutLength" prop="cutLength"/>
        <el-table-column label="裁条宽度" align="center" key="barWidth" prop="barWidth"/>
        <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
<!--        <el-table-column label="打样长度" align="center" key="sampleLength" prop="sampleLength"/>-->
<!--        <el-table-column label="绒经长度" align="center" key="warpLength" prop="warpLength"/>-->
<!--        <el-table-column label="绒经重量" align="center" key="warpWeight" prop="warpWeight"/>-->
        <el-table-column label="绒经满盘长度" align="center" key="warpPlatefulLength" prop="warpPlatefulLength"/>
        <el-table-column label="纬纱密度" align="center" key="weftDensity" prop="weftDensity"/>
        <el-table-column label="开口" align="center" key="shedding" prop="shedding"/>
        <el-table-column label="织布转速" align="center" key="greyRotate" prop="greyRotate"/>
        <el-table-column label="织布产能（H）" align="center" key="greyCapacity" prop="greyCapacity"/>
        <el-table-column label="绒经产能（H）" align="center" key="warpCapacity" prop="warpCapacity"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center" fixed="right" width="110">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleUpdateCustomerMaterial(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteCustomerMaterial(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="customerMaterialListTotal"
          v-model:page="customerMaterialQueryParams.pageNum"
          v-model:limit="customerMaterialQueryParams.pageSize"
          @pagination="getCustomerMaterialList"
      />

      <!-- 添加或修改客户产品配置对话框 -->
      <el-dialog :title="customerMaterialOperateTitle" v-model="customerMaterialOperateDialogOpen" width="600px" append-to-body
                 draggable>
        <el-form ref="customerMaterialOperateRef" :model="customerMaterialOperateForm" :rules="customerMaterialOperateRules"
                 label-width="120px">
          <el-form-item label="客户" prop="customerId">
            <el-select
                v-model="customerMaterialOperateForm.customerId"
                placeholder="请选择客户"
                :disabled="customerMaterialOperateForm.id !== undefined"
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
          <el-form-item label="产品" prop="materialId">
            <el-select-v2
                v-model="customerMaterialOperateForm.materialId"
                filterable
                :disabled="customerMaterialOperateForm.id !== undefined"
                :options="materialSelect"
                style="width: 90%"
                clearable
                placeholder="请选择产品">
            </el-select-v2>
          </el-form-item>
          <el-form-item label="包装方式" prop="packageType">
            <el-input v-model="customerMaterialOperateForm.packageType" style="width: 90%"
                      placeholder="请输入包装方式"/>
          </el-form-item>
          <el-form-item label="包装长度" prop="packageLength">
            <el-input-number v-model="customerMaterialOperateForm.packageLength" style="width: 90%" ></el-input-number>
          </el-form-item>
          <el-form-item label="段数" prop="sections">
            <el-input-number v-model="customerMaterialOperateForm.sections" style="width: 90%" ></el-input-number>
          </el-form-item>
          <el-form-item label="下机长度" prop="cutLength">
            <el-input-number disabled v-model="customerMaterialOperateForm.cutLength" style="width: 90%" ></el-input-number>
          </el-form-item>
          <el-form-item label="幅宽" prop="breadth">
            <el-input-number v-model="customerMaterialOperateForm.breadth" style="width: 90%" ></el-input-number>
          </el-form-item>
          <el-form-item label="裁条宽度" prop="barWidth">
            <el-input-number v-model="customerMaterialOperateForm.barWidth" style="width: 90%" ></el-input-number>
          </el-form-item>

          <el-form-item label="备注" prop="remark">
            <el-input v-model="customerMaterialOperateForm.remark" style="width: 90%" type="textarea"
                      placeholder="请输入内容"/>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddOrUpdateCustomerMaterial">取 消</el-button>
            <el-button type="primary" @click="addOrUpdateCustomerMaterial">确 定</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>

  import {getCustomerSelect} from "@/api/sale/customer.js";
  import {getMaterialSelect} from "@/api/factory/material/material.js";
  import {
    addCustomerMaterial,
    deleteCustomerMaterial, getCustomerMaterialList,
    updateCustomerMaterial
  } from "@/api/factory/material/customerMaterial.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 客户产品查询参数
        customerMaterialQueryParams: {
          pageNum: 1,
          pageSize: 10,
          customerId: undefined,
          materialId: undefined
        },
        // 客户产品列表
        customerMaterialList: undefined,
        // 客户产品列表总数
        customerMaterialListTotal: 0,
        // 客户产品操作
        customerMaterialOperateTitle: undefined,
        // 客户产品操作对话框打开标志
        customerMaterialOperateDialogOpen: false,
        // 客户产品操作表单
        customerMaterialOperateForm: {
          id: undefined,
          customerId: undefined,
          materialId: undefined,
          packageLength: undefined,
          packageType: undefined,
          sections: undefined,
          cutLength: undefined,
          barWidth: undefined,
          breadth: undefined,
          remark: undefined
        },
        // 客户产品操作校验规则
        customerMaterialOperateRules: {
          materialId: [
            {
              required: true,
              message: '产品不能为空',
              trigger: 'blur'
            }
          ],
          customerId: [
            {
              required: true,
              message: '客户不能为空',
              trigger: 'blur'
            }
          ]
        },
        materialSelect: [],
        customerSelect: []
      };
    },
    mounted() {
      this.getCustomerMaterialList();
      this.getCustomerSelect();
      this.getMaterialSelect();
      this.$watch(() => this.customerMaterialOperateForm.packageLength, this.updateCutLength);
      this.$watch(() => this.customerMaterialOperateForm.sections, this.updateCutLength);

    },
    methods: {
      // 获取客户产品列表
      getCustomerMaterialList() {
        getCustomerMaterialList(this.customerMaterialQueryParams).then(response => {
          this.customerMaterialList = response.data.list;
          this.customerMaterialListTotal = response.data.total;
          this.loading = false;
        })
      },

      //实时修改下机长度，根据包装长度和段数
      updateCutLength() {
        const { packageLength, sections} = this.customerMaterialOperateForm;
        if (packageLength > 0 && sections > 0) {
          this.customerMaterialOperateForm.cutLength = Math.ceil(packageLength * sections);
        } else {
          this.customerMaterialOperateForm.cutLength = 0; // 清空cutPcs以避免错误显示
        }
        this.getCustomerMaterialList();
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

      getCustomerSelect(){
        getCustomerSelect().then(response => {
          this.customerSelect = response.data;
        })
      },

      // 客户产品搜索事件
      handleCustomerMaterialQuery() {
        this.customerMaterialQueryParams.pageNum = 1;
        this.getCustomerMaterialList();
      },

      // 重置客户产品搜索表单
      resetCustomerMaterialQueryForm() {
        this.resetForm("customerMaterialQueryForm");
        this.getCustomerMaterialList();
      },

      // 重置客户产品操作表单
      resetCustomerMaterialOperateForm() {
        this.customerMaterialOperateForm = {
          id: undefined,
          customerId: undefined,
          materialId: undefined,
          packageLength: undefined,
          packageType: undefined,
          sections: undefined,
          cutLength: undefined,
          barWidth: undefined,
          breadth: undefined,
          remark: undefined
        }
        this.resetForm('customerMaterialOperateRef');
      },

      // 添加客户产品按钮
      handleAddCustomerMaterial() {
        this.resetCustomerMaterialOperateForm();
        this.customerMaterialOperateTitle = '添加客户产品';
        this.customerMaterialOperateDialogOpen = true;
        this.customerMaterialOperateForm.status = 1;
      },

      // 修改客户产品按钮
      handleUpdateCustomerMaterial(row) {
        this.resetCustomerMaterialOperateForm();
        this.customerMaterialOperateTitle = '修改客户产品';
        this.customerMaterialOperateForm = row;
        this.customerMaterialOperateDialogOpen = true;
      },

      // 客户产品操作对话框确认按钮-添加或更新客户产品
      addOrUpdateCustomerMaterial() {
        this.$refs['customerMaterialOperateRef'].validate(valid => {
          if (valid) {
            if (this.customerMaterialOperateForm.id) {
              // 修改客户产品信息
              updateCustomerMaterial(this.customerMaterialOperateForm).then(response => {
                this.$modal.msgSuccess("修改客户产品成功");
                this.customerMaterialOperateDialogOpen = false;
                this.getCustomerMaterialList();
              })
            } else {
              // 添加客户产品
              addCustomerMaterial(this.customerMaterialOperateForm).then(response => {
                this.$modal.msgSuccess("添加客户产品成功");
                this.customerMaterialOperateDialogOpen = false;
                this.getCustomerMaterialList();
              })
            }
          }
        })
      },

      // 客户产品操作对话框取消按钮
      cancelAddOrUpdateCustomerMaterial() {
        this.resetCustomerMaterialOperateForm();
        this.customerMaterialOperateDialogOpen = false;
        this.getCustomerMaterialList();
      },

      // 删除
      handleDeleteCustomerMaterial(row) {
        this.$modal.confirm('是否确认删除该客户产品？').then(function () {
          return deleteCustomerMaterial(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除客户产品成功");
          this.getCustomerMaterialList();
        })
      },
    }
  }
  </script>
