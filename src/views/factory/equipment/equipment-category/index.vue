<template>
  <div class="app-container">
    <!-- 设备类别查询表单 -->
    <el-form :model="equipmentCategoryQueryParams" ref="equipmentCategoryQueryForm" :inline="true" key="1">
      <el-form-item label="设备类别编码" prop="code">
        <el-input
            v-model="equipmentCategoryQueryParams.code"
            placeholder="请输入设备类别编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleEquipmentCategoryQuery"
        />
      </el-form-item>
      <el-form-item label="设备类别名称" prop="name">
        <el-input
            v-model="equipmentCategoryQueryParams.name"
            placeholder="请输入设备类别名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleEquipmentCategoryQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleEquipmentCategoryQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetEquipmentCategoryQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddEquipmentCategory"
        >新增
        </el-button>
      </el-col>
    </el-row>


    <!-- 设备类别表格 -->
    <el-table v-loading="loading" :data="equipmentCategoryList" stripe border>
      <el-table-column label="设备类别编码" align="center" key="code" prop="code"/>
      <el-table-column label="设备类别名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateEquipmentCategory(scope.row)"
          >
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteEquipmentCategory(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="equipmentCategoryListTotal"
        v-model:page="equipmentCategoryQueryParams.pageNum"
        v-model:limit="equipmentCategoryQueryParams.pageSize"
        @pagination="getEquipmentCategoryList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="equipmentCategoryOperateTitle" v-model="equipmentCategoryOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="equipmentCategoryOperateRef" :model="equipmentCategoryOperateForm"
               :rules="equipmentCategoryOperateRules" label-width="100px">

        <el-form-item label="设备类别编码" prop="code" label-width="100px">
          <el-input :disabled="equipmentCategoryOperateForm.id != null" v-model="equipmentCategoryOperateForm.code" placeholder="请输入设备类别编码" />
        </el-form-item>
        <el-form-item label="设备类别名称" prop="name" label-width="100px">
          <el-input v-model="equipmentCategoryOperateForm.name" placeholder="请输入设备类别名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="equipmentCategoryOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateEquipmentCategory">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateEquipmentCategory">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script>
import {
  addEquipmentCategory, deleteEquipmentCategory,
  getEquipmentCategoryList,
  updateEquipmentCategory
} from "@/api/factory/equipment-management/equipmentCategory.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 设备类别查询参数
      equipmentCategoryQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
      },
      // 设备类别操作
      equipmentCategoryOperateTitle: undefined,
      // 设备类别操作对话框打开标志
      equipmentCategoryOperateDialogOpen: false,
      // 设备类别操作表单
      equipmentCategoryOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // 设备类别操作校验规则
      equipmentCategoryOperateRules: {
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
      },
      // 设备类别列表
      equipmentCategoryList: undefined,
      // 设备类别列表总数
      equipmentCategoryListTotal: 0,
    };
  },
  mounted() {
    this.getEquipmentCategoryList();
  },
  methods: {
    // 获取设备类别列表
    getEquipmentCategoryList() {
      getEquipmentCategoryList(this.equipmentCategoryQueryParams).then(response => {
        this.equipmentCategoryList = response.data.list;
        this.equipmentCategoryListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 设备类别搜索事件
    handleEquipmentCategoryQuery() {
      this.equipmentCategoryQueryParams.pageNum = 1;
      this.getEquipmentCategoryList();
    },

    // 重置设备类别搜索表单
    resetEquipmentCategoryQueryForm() {
      this.resetForm("equipmentCategoryQueryForm");
      this.getEquipmentCategoryList();
    },

    // 添加设备类别
    handleAddEquipmentCategory() {
      this.resetEquipmentCategoryOperateForm();
      this.equipmentCategoryOperateTitle = '添加设备类别';
      this.equipmentCategoryOperateDialogOpen = true;
    },

    // 重置设备类别操作表单
    resetEquipmentCategoryOperateForm() {
      this.equipmentCategoryOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('equipmentCategoryOperateRef');
    },

    // 设备类别操作对话框确认按钮-添加或更新设备类别
    addOrUpdateEquipmentCategory() {
      this.$refs['equipmentCategoryOperateRef'].validate(valid => {
        if (valid) {
          if (this.equipmentCategoryOperateForm.id) {
            // 修改设备类别
            updateEquipmentCategory(this.equipmentCategoryOperateForm).then(response => {
              this.$modal.msgSuccess("修改设备类别成功");
              this.equipmentCategoryOperateDialogOpen = false;
              this.getEquipmentCategoryList();
            })
          } else {
            // 添加设备类别
            addEquipmentCategory(this.equipmentCategoryOperateForm).then(response => {
              this.$modal.msgSuccess("添加设备类别成功");
              this.equipmentCategoryOperateDialogOpen = false;
              this.getEquipmentCategoryList();
            })
          }
        }
      })
    },
    // 修改设备产能
    handleUpdateEquipmentCategory(row) {
      this.resetEquipmentCategoryOperateForm();
      this.equipmentCategoryOperateForm = row;
      this.equipmentCategoryOperateTitle = '修改设备类别信息';
      this.equipmentCategoryOperateDialogOpen = true;
    },

    // 设备类别操作对话框取消按钮
    cancelAddOrUpdateEquipmentCategory() {
      this.resetEquipmentCategoryOperateForm();
      this.equipmentCategoryOperateDialogOpen = false;
    },

    // 删除
    handleDeleteEquipmentCategory(row) {
      this.$modal.confirm('是否确认删除该设备类别？').then(function () {
        return deleteEquipmentCategory(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除设备类别成功");
        this.getEquipmentCategoryList();
      })
    }
  }
}
</script>

