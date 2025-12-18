<template>
  <div class="app-container">
    <!-- 备件查询表单 -->
    <el-form :model="partQueryParams" ref="partQueryForm" :inline="true" key="1">
      <el-form-item label="备件编码" prop="code">
        <el-input
            v-model="partQueryParams.code"
            placeholder="请输入备件编码"
            clearable
            style="width: 190px"
            @keyup.enter="handlePartQuery"
        />
      </el-form-item>
      <el-form-item label="备件名称" prop="name">
        <el-input
            v-model="partQueryParams.name"
            placeholder="请输入备件名称"
            clearable
            style="width: 190px"
            @keyup.enter="handlePartQuery"
        />
      </el-form-item>
      <el-form-item label="型号" prop="model">
        <el-input
            v-model="partQueryParams.model"
            placeholder="请输入型号"
            clearable
            style="width: 190px"
            @keyup.enter="handlePartQuery"
        />
      </el-form-item>
      <el-form-item label="品牌" prop="brand">
        <el-input
            v-model="partQueryParams.brand"
            placeholder="请输入备件名称"
            clearable
            style="width: 190px"
            @keyup.enter="handlePartQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handlePartQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetPartQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddPart"
        >新增
        </el-button>
      </el-col>
    </el-row>


    <!-- 备件表格 -->
    <el-table v-loading="loading" :data="partList" stripe border>
      <el-table-column label="备件编码" align="center" key="code" prop="code"/>
      <el-table-column label="备件名称" align="center" key="name" prop="name"/>
      <el-table-column label="型号" align="center" key="model" prop="model"/>
      <el-table-column label="库存量" align="center" key="stockNum" prop="stockNum"/>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="安全库存" align="center" key="safeNum" prop="safeNum"/>
      <el-table-column label="品牌" align="center" key="brand" prop="brand"/>
      <el-table-column label="价格" align="center" key="price" prop="price"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleAddPartStockNum(scope.row)"
          >
            增加库存
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleUpdatePart(scope.row)"
          >
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeletePart(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="partListTotal"
        v-model:page="partQueryParams.pageNum"
        v-model:limit="partQueryParams.pageSize"
        @pagination="getPartList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="partOperateTitle" v-model="partOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="partOperateRef" :model="partOperateForm"
               :rules="partOperateRules" label-width="100px">

        <el-form-item label="备件编码" prop="code">
          <el-input :disabled="partOperateForm.id != null" style="width: 90%" v-model="partOperateForm.code" placeholder="请输入备件编码" />
        </el-form-item>
        <el-form-item label="备件名称" prop="name" >
          <el-input v-model="partOperateForm.name" style="width: 90%" placeholder="请输入备件名称" />
        </el-form-item>
        <el-form-item label="型号" prop="model">
          <el-input v-model="partOperateForm.model" style="width: 90%" placeholder="请输入备件型号" />
        </el-form-item>
        <el-form-item label="库存量" prop="stockNum">
          <el-input-number v-model="partOperateForm.stockNum" style="width: 90%" :precision="4"></el-input-number>
        </el-form-item>
        <el-form-item label="单位" prop="unitId">
          <el-select
              v-model="partOperateForm.unitId"
              placeholder="请选择单位"
              clearable
              filterable
              style="width: 90%"
          >
            <el-option
                v-for="item in baseUnitSelect"
                :key="item.id"
                :label="item.code + ' [' + item.name + ']'"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="安全库存" prop="safeNum">
          <el-input-number v-model="partOperateForm.safeNum" style="width: 90%" :precision="4"></el-input-number>
        </el-form-item>
        <el-form-item label="品牌" prop="brand">
          <el-input v-model="partOperateForm.brand" style="width: 90%" placeholder="请输入备件型号" />
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input-number v-model="partOperateForm.price" style="width: 90%" :precision="4"></el-input-number>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="partOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdatePart">取 消</el-button>
          <el-button type="primary" @click="addOrUpdatePart">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 增加库存   -->
    <el-dialog :title="addPartStockNumTitle" v-model="addPartStockNumDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="addPartStockNumRef" :model="addPartStockNumForm"
               :rules="addPartStockNumRules" label-width="100px">

        <el-form-item label="数量" prop="number">
          <el-input-number v-model="addPartStockNumForm.number" style="width: 90%" :precision="4"></el-input-number>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddPartStockNum">取 消</el-button>
          <el-button type="primary" @click="addPartStockNumSubbmit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>


import {
  addPart,
  addStockNum,
  deletePart,
  getPartList,
  updatePart
} from "@/api/factory/equipment-management/equipmentPart.js";
import {getBaseUnitSelect} from "@/api/factory/material/unit.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 备件查询参数
      partQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
        model: undefined,
        brand: undefined,
      },
      // 备件操作
      partOperateTitle: undefined,
      // 备件操作对话框打开标志
      partOperateDialogOpen: false,
      // 备件操作表单
      partOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        model: undefined,
        stockNum: undefined,
        unitId: undefined,
        safeNum: undefined,
        brand: undefined,
        price: undefined,
        remark: undefined
      },
      // 备件操作校验规则
      partOperateRules: {
        code: [
          {
            required: true,
            message: '编码不能为空',
            trigger: 'blur'
          }
        ],
        name: [
          {
            required: true,
            message: '名称不能为空',
            trigger: 'blur'
          }
        ],
        model: [
          {
            required: true,
            message: '型号不能为空',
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
        stockNum: [
          { required: true, message: '库存量必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('库存量必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
        safeNum: [
          { required: true, message: '安全库存必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('安全库存必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ],
      },
      // 备件列表
      partList: undefined,
      // 备件列表总数
      partListTotal: 0,
      // 单位下拉
      baseUnitSelect: [],
      // 增加库存
      addPartStockNumTitle: undefined,
      // 增加库存对话框打开标志
      addPartStockNumDialogOpen: false,
      // 增加库存操作表单
      addPartStockNumForm: {
        id: undefined,
        number: undefined
      },
      // 备件操作校验规则
      addPartStockNumRules: {
        number: [
          { required: true, message: '数量必填', trigger: 'blur' },
          { validator: (rule, value, callback) => {
              if (value <= 0) {
                callback(new Error('数量必须大于0'));
              } else {
                callback();
              }
            }, trigger: 'blur'
          }
        ]
      },
    };
  },
  mounted() {
    this.getPartList();
    this.getBaseUnitSelect();
  },
  methods: {
    // 获取备件列表
    getPartList() {
      getPartList(this.partQueryParams).then(response => {
        this.partList = response.data.list;
        this.partListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 获取计量单位下拉
    getBaseUnitSelect() {
      getBaseUnitSelect().then(response => {
        this.baseUnitSelect = response.data;
      })
    },

    // 备件搜索事件
    handlePartQuery() {
      this.partQueryParams.pageNum = 1;
      this.getPartList();
    },


    // 重置备件搜索表单
    resetPartQueryForm() {
      this.resetForm("partQueryForm");
      this.getPartList();
    },

    // 添加备件
    handleAddPart() {
      this.resetPartOperateForm();
      this.partOperateTitle = '添加备件';
      this.partOperateDialogOpen = true;
    },

    // 重置备件操作表单
    resetPartOperateForm() {
      this.partOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        model: undefined,
        stockNum: undefined,
        unitId: undefined,
        safeNum: undefined,
        brand: undefined,
        price: undefined,
        remark: undefined
      }
      this.resetForm('partOperateRef');
    },

    // 备件操作对话框确认按钮-添加或更新备件
    addOrUpdatePart() {
      this.$refs['partOperateRef'].validate(valid => {
        if (valid) {
          if (this.partOperateForm.id) {
            // 修改备件
            updatePart(this.partOperateForm).then(response => {
              this.$modal.msgSuccess("修改备件成功");
              this.partOperateDialogOpen = false;
              this.getPartList();
            })
          } else {
            // 添加备件
            addPart(this.partOperateForm).then(response => {
              this.$modal.msgSuccess("添加备件成功");
              this.partOperateDialogOpen = false;
              this.getPartList();
            })
          }
        }
      })
    },
    handleUpdatePart(row) {
      this.resetPartOperateForm();
      this.partOperateForm = row;
      this.partOperateTitle = '修改备件信息';
      this.partOperateDialogOpen = true;
    },

    // 备件操作对话框取消按钮
    cancelAddOrUpdatePart() {
      this.resetPartOperateForm();
      this.partOperateDialogOpen = false;
    },

    // 删除
    handleDeletePart(row) {
      this.$modal.confirm('是否确认删除该备件？').then(function () {
        return deletePart(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除备件成功");
        this.getPartList();
      })
    },

    //增加库存数量
    handleAddPartStockNum(row){
      this.resetAddPartStockNumForm();
      this.addPartStockNumForm = {
        id: row.id,
        number: undefined
      };
      this.addPartStockNumTitle = "增加库存";
      this.addPartStockNumDialogOpen = true;
    },

    // 重置备件操作表单
    resetAddPartStockNumForm() {
      this.addPartStockNumForm = {
        id: undefined,
        number: undefined
      }
      this.resetForm('addPartStockNumRef');
    },

    cancelAddPartStockNum(){
      this.resetAddPartStockNumForm();
      this.addPartStockNumDialogOpen = false;
    },

    addPartStockNumSubbmit(){
      addStockNum(this.addPartStockNumForm).then(response => {
        this.$modal.msgSuccess("增加库存数量成功！")
        this.addPartStockNumDialogOpen = false;
        this.getPartList();
      })


    }


  }
}
</script>

