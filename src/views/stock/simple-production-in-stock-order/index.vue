<template>
  <div class="app-container">
    <!-- 简单入库查询表单 -->
    <el-form :model="simpleInWarehouseQueryParams" ref="simpleInWarehouseQueryForm" :inline="true" key="1">
      <el-form-item label="物料" prop="materialId">
        <el-select-v2
            v-model="simpleInWarehouseQueryParams.materialId"
            filterable
            :options="materialSelect"
            placeholder="请选择物料"
            style="width: 500px">
        </el-select-v2>
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Search" @click="handleSimpleInWarehouseQuery">搜索</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Refresh" @click="resetSimpleInWarehouseQueryForm">重置</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddSimpleInWarehouse"
        >新增
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleGenerateSimpleInWarehouse"
        >生成领料信息
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            size="mini"
            @click="handleImport"
        >导入
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            :disabled = "multiple"
            plain
            icon="Download"
            size="mini"
            @click="handleExport"
        >导出
        </el-button>
      </el-col>
    </el-row>

    <!-- 简单入库表格 -->
    <el-table v-loading="loading" :data="simpleInWarehouseList" @selection-change="handlesSimpleInWarehouseSelectionChange" stripe border>
      <el-table-column type="selection" width="55" align="center"/>
      <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
      <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
      <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
      <el-table-column label="单位名称" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="幅宽" align="center" key="breadth" prop="breadth"/>
      <el-table-column label="是否丝光大师" align="center" key="fabric" prop="fabric">
        <template #default="scope">
          <el-tag v-if="scope.row.fabric === 0" class="ml-2" effect="light" type="info">否</el-tag>
          <el-tag v-if="scope.row.fabric === 1" class="ml-2" effect="light" type="success">是</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="坯布克重" align="center" key="gramWeight" prop="gramWeight"/>
      <el-table-column label="是否坯布" align="center" key="isGrey" prop="isGrey">
        <template #default="scope">
          <el-tag v-if="scope.row.isGrey === 0" class="ml-2" effect="light" type="info">否</el-tag>
          <el-tag v-if="scope.row.isGrey === 1" class="ml-2" effect="light" type="success">是</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateSimpleInWarehouse(scope.row)"
          >
            修改
          </el-button>
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="simpleInWarehouseListTotal"
        v-model:page="simpleInWarehouseQueryParams.pageNum"
        v-model:limit="simpleInWarehouseQueryParams.pageSize"
        @pagination="getSimpleInWarehouseList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="simpleInWarehouseOperateTitle" v-model="simpleInWarehouseOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="simpleInWarehouseOperateRef" :model="simpleInWarehouseOperateForm"
               :rules="simpleInWarehouseOperateRules" label-width="100px">

        <el-form-item label="物料" prop="materialId">
          <el-select-v2
              v-model="simpleInWarehouseOperateForm.materialId"
              filterable
              :options="materialSelect"
              placeholder="请选择产品"
              style="width: 90%;">
          </el-select-v2>
        </el-form-item>
        <el-form-item label="单位" prop="unitId">
          <el-select
              v-model="simpleInWarehouseOperateForm.unitId"
              placeholder="请选择单位"
              clearable
              filterable
              style="width: 90%;"
          >
            <el-option
                v-for="item in unitSelect"
                :key="item.id"
                :label="item.code + ' [' + item.name + ']'"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="是否坯布" prop="isGrey">
          <el-radio-group v-model="simpleInWarehouseOperateForm.isGrey" >
            <el-radio :label="0" >否</el-radio>
            <el-radio :label="1">是</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否丝光大师" prop="fabric">
          <el-radio-group v-model="simpleInWarehouseOperateForm.fabric" >
            <el-radio :label="0" >否</el-radio>
            <el-radio :label="1">是</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="幅宽" prop="breadth" label-width="100px">
          <el-input-number v-model="simpleInWarehouseOperateForm.breadth" min="0.01" :precision="4" :step="1" style="width: 90%;"></el-input-number>
        </el-form-item>
        <el-form-item label="坯布克重" prop="breadth" label-width="100px">
          <el-input-number v-model="simpleInWarehouseOperateForm.gramWeight" min="0.01" :precision="4" :step="1" style="width: 90%;"></el-input-number>
        </el-form-item>
        <el-form-item label="数量" prop="quantity" label-width="100px">
          <el-input-number v-model="simpleInWarehouseOperateForm.quantity" min="0.01" :precision="2" :step="1" style="width: 90%;"></el-input-number>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="simpleInWarehouseOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateSimpleInWarehouse">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateSimpleInWarehouse">确 定</el-button>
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

    <el-dialog title="领料信息" v-model="simplePickingListDialogOpen" width="1400px" append-to-body
               draggable>
      <el-table :data="simplePickingList" fit stripe border>
        <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
        <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
        <el-table-column label="规格型号" align="center" key="specification" prop="specification"/>
        <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
        <el-table-column label="数量" align="center" key="quantity" prop="quantity"/>

      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelViewSimplePickingLis">取 消</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script>

import {getToken} from "@/utils/auth";
import {
  addSimpleInWarehouse, delSimpleInWarehouse,
  downSimpleInWarehouseImportTemplate, exportSimplePicking, generateSimplePicking,
  getSimpleInWarehouseList,
  importSimpleInWarehouse, updateSimpleInWarehouse
} from "@/api/stock/simpleInWarehouse.js";
import {getMaterialSelect} from "@/api/factory/material/material.js";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 简单入库查询参数
      simpleInWarehouseQueryParams: {
        pageNum: 1,
        pageSize: 10,
        materialId: undefined,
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
      // 客户操作
      simpleInWarehouseOperateTitle: undefined,
      // 客户操作对话框打开标志
      simpleInWarehouseOperateDialogOpen: false,
      // 客户操作表单
      simpleInWarehouseOperateForm: {
        id: undefined,
        materialId: undefined,
        unitId: undefined,
        breadth: undefined,
        fabric: undefined,
        gramWeight: undefined,
        isGrey: undefined,
        quantity: undefined,
        remark: undefined
      },
      // 客户操作校验规则
      simpleInWarehouseOperateRules: {
        materialId: [
          {
            required: true,
            message: '物料不能为空',
            trigger: 'blur'
          }
        ],
        unitId: [
          {
            required: true,
            message: '单位不能为空',
            trigger: 'blur'
          }
        ],
        isGrey: [
          {
            required: true,
            message: '是否坯布不能为空',
            trigger: 'blur'
          }
        ],
        quantity: [
          {
            required: true,
            message: '数量不能为空',
            trigger: 'blur'
          }
        ]
      },
      // 简单入库列表
      simpleInWarehouseList: undefined,
      // 简单入库列表总数
      simpleInWarehouseListTotal: 0,
      simpleInWarehouseIdList: [],
      //物料下拉
      materialSelect: [],
      //单位下拉
      unitSelect: [],
      single: true,
      multiple: true,
      simplePickingListDialogOpen: false,
      simplePickingList: [],
    };
  },
  mounted() {
    this.getSimpleInWarehouseList();
    this.getUnitSelect();
    this.getMaterialSelect()
  },
  methods: {
    // 获取简单入库列表
    getSimpleInWarehouseList() {
      getSimpleInWarehouseList(this.simpleInWarehouseQueryParams).then(response => {
        this.simpleInWarehouseList = response.data.list;
        this.simpleInWarehouseListTotal = response.data.total;
        this.loading = false;
      })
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

    getUnitSelect(){
      getBaseUnitSelect().then(response => {
        this.unitSelect = response.data;
      })
    },

    // 简单入库搜索事件
    handleSimpleInWarehouseQuery() {
      this.simpleInWarehouseQueryParams.pageNum = 1;
      this.getSimpleInWarehouseList();
    },

    // 重置简单入库搜索表单
    resetSimpleInWarehouseQueryForm() {
      this.resetForm("simpleInWarehouseQueryForm");
      this.getSimpleInWarehouseList();
    },

    // 添加客户
    handleAddSimpleInWarehouse() {
      this.resetSimpleInWarehouseOperateForm();
      this.simpleInWarehouseOperateTitle = '添加简单入库信息';
      this.simpleInWarehouseOperateDialogOpen = true;
    },

    // 重置客户操作表单
    resetSimpleInWarehouseOperateForm() {
      this.simpleInWarehouseOperateForm = {
        id: undefined,
        materialId: undefined,
        unitId: undefined,
        breadth: undefined,
        fabric: undefined,
        gramWeight: undefined,
        isGrey: undefined,
        quantity: undefined,
        remark: undefined
      }
      this.resetForm('simpleInWarehouseOperateRef');
    },

    // 客户操作对话框确认按钮-添加或更新客户
    addOrUpdateSimpleInWarehouse() {
      this.$refs['simpleInWarehouseOperateRef'].validate(valid => {
        if (valid) {
          if (this.simpleInWarehouseOperateForm.id) {
            // 修改客户
            updateSimpleInWarehouse(this.simpleInWarehouseOperateForm).then(response => {
              this.$modal.msgSuccess("修改入库信息成功");
              this.simpleInWarehouseOperateDialogOpen = false;
              this.getSimpleInWarehouseList();
            })
          } else {
            // 添加客户
            addSimpleInWarehouse(this.simpleInWarehouseOperateForm).then(response => {
              this.$modal.msgSuccess("添加入库信息成功");
              this.simpleInWarehouseOperateDialogOpen = false;
              this.getSimpleInWarehouseList();
            })
          }
        }
      })
    },
    // 修改设备产能
    handleUpdateSimpleInWarehouse(row) {
      this.resetSimpleInWarehouseOperateForm();
      this.simpleInWarehouseOperateForm = row;
      this.simpleInWarehouseOperateTitle = '修改简单入库信息';
      this.simpleInWarehouseOperateDialogOpen = true;
    },

    // 客户操作对话框取消按钮
    cancelAddOrUpdateSimpleInWarehouse() {
      this.resetSimpleInWarehouseOperateForm();
      this.simpleInWarehouseOperateDialogOpen = false;
    },

    handleImport(){
      this.upload.title = "导入";
      this.upload.open = true;
    },
    /** 下载模板操作 */
    downloadTemplate() {
      downSimpleInWarehouseImportTemplate().then(response => {
        // this.$download.excel(response.msg)
        const blob = new Blob([response]);
        const a = document.createElement('a');
        //此处文件名称和文件后缀根据项目情况而定
        a.download = '简单生产入库单导入模版.xlsx';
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
      this.$modal.loading("正在导入简单生产入库单信息....");
      const _file = ops.file
      const formData = this.handleOtherParams({
        file: _file
      })
      importSimpleInWarehouse(formData).then(() => {
        this.$modal.msgSuccess("导入成功！");
      }).catch((err) => {
        throw err
      }).finally(() => {
        this.$modal.closeLoading();
        this.upload.open = false;
        this.getSimpleInWarehouseList();
      })
    },
    handlesSimpleInWarehouseSelectionChange(selection) {
      this.simpleInWarehouseIdList = selection.map(item => item.id);
      this.single = selection.length !== 1;
      this.multiple = !selection.length;
    },

    handleExport() {
      this.$modal.loading("正在导出领料信息....");
      exportSimplePicking({simpleInWarehouseIdList: this.simpleInWarehouseIdList}).then(response => {
          const blob = new Blob([response]);
          const a = document.createElement('a');
          // 此处文件名称和文件后缀根据项目情况而定
          a.download = '简单领料信息.xlsx';
          a.style.display = 'none';
          a.href = URL.createObjectURL(blob);
          document.body.appendChild(a);
          a.click();
          URL.revokeObjectURL(a.href);
          document.body.removeChild(a);
          this.$modal.closeLoading();
          this.$modal.msgSuccess("导出成功!");

      }).catch(err => {
        this.$modal.closeLoading();
      })
    },

    //生成简单领料信息
    handleGenerateSimpleInWarehouse() {
      if (this.simpleInWarehouseIdList.length === 0) {
        this.$modal.msgError("请选择要生成领料信息的入库单");
        return;
      }
      generateSimplePicking({simpleInWarehouseIdList: this.simpleInWarehouseIdList}).then(response => {
        this.$modal.msgSuccess("生成成功");
        this.simplePickingListDialogOpen = true;
        this.simplePickingList = response.data;

      })
    },

    handleDelete(row){
      this.$modal.confirm('是否删除此条数据项？').then(function() {
        return delSimpleInWarehouse(row.id);
      }).then(() => {
        this.getSimpleInWarehouseList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },

    cancelViewSimplePickingLis(){
      this.simplePickingListDialogOpen = false;
      this.simplePickingList.length = 0;
      this.getSimpleInWarehouseList();
    }
  }
}
</script>
