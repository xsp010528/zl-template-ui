<template>
  <div class="app-container">
    <!-- bom类别查询表单 -->
    <el-form :model="bomCategoryQueryParams" ref="bomCategoryQueryForm" :inline="true" key="1">
      <el-form-item label="bom类别编码" prop="code">
        <el-input
            v-model="bomCategoryQueryParams.code"
            placeholder="请输入bom类别编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleBomCategoryQuery"
        />
      </el-form-item>
      <el-form-item label="bom类别名称" prop="name">
        <el-input
            v-model="bomCategoryQueryParams.name"
            placeholder="请输入bom类别名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleBomCategoryQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleBomCategoryQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetBomCategoryQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddBomCategory"
        >新增
        </el-button>
      </el-col>
    </el-row>


    <!-- bom类别表格 -->
    <el-table v-loading="loading" :data="bomCategoryList" stripe border>
      <el-table-column label="bom类别编码" align="center" key="code" prop="code"/>
      <el-table-column label="bom类别名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateBomCategory(scope.row)"
          >
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteBomCategory(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="bomCategoryListTotal"
        v-model:page="bomCategoryQueryParams.pageNum"
        v-model:limit="bomCategoryQueryParams.pageSize"
        @pagination="getBomCategoryList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="bomCategoryOperateTitle" v-model="bomCategoryOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="bomCategoryOperateRef" :model="bomCategoryOperateForm"
               :rules="bomCategoryOperateRules" label-width="100px">

        <el-form-item label="bom类别编码" prop="code" label-width="100px">
          <el-input :disabled="bomCategoryOperateForm.id != null" v-model="bomCategoryOperateForm.code" placeholder="请输入bom类别编码" />
        </el-form-item>
        <el-form-item label="bom类别名称" prop="name" label-width="100px">
          <el-input v-model="bomCategoryOperateForm.name" placeholder="请输入bom类别名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="bomCategoryOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateBomCategory">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateBomCategory">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script>

import {
  addBomCategory,
  deleteBomCategory,
  getBomCategoryList,
  updateBomCategory
} from "@/api/factory/bom/bomCategory.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // bom类别查询参数
      bomCategoryQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
      },
      // bom类别操作
      bomCategoryOperateTitle: undefined,
      // bom类别操作对话框打开标志
      bomCategoryOperateDialogOpen: false,
      // bom类别操作表单
      bomCategoryOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // bom类别操作校验规则
      bomCategoryOperateRules: {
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
      // bom类别列表
      bomCategoryList: undefined,
      // bom类别列表总数
      bomCategoryListTotal: 0,
    };
  },
  mounted() {
    this.getBomCategoryList();
  },
  methods: {
    // 获取bom类别列表
    getBomCategoryList() {
      getBomCategoryList(this.bomCategoryQueryParams).then(response => {
        this.bomCategoryList = response.data.list;
        this.bomCategoryListTotal = response.data.total;
        this.loading = false;
      })
    },

    // bom类别搜索事件
    handleBomCategoryQuery() {
      this.bomCategoryQueryParams.pageNum = 1;
      this.getBomCategoryList();
    },

    // 重置bom类别搜索表单
    resetBomCategoryQueryForm() {
      this.resetForm("bomCategoryQueryForm");
      this.getBomCategoryList();
    },

    // 添加bom类别
    handleAddBomCategory() {
      this.resetBomCategoryOperateForm();
      this.bomCategoryOperateTitle = '添加bom类别';
      this.bomCategoryOperateDialogOpen = true;
    },

    // 重置bom类别操作表单
    resetBomCategoryOperateForm() {
      this.bomCategoryOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('bomCategoryOperateRef');
    },

    // bom类别操作对话框确认按钮-添加或更新bom类别
    addOrUpdateBomCategory() {
      this.$refs['bomCategoryOperateRef'].validate(valid => {
        if (valid) {
          if (this.bomCategoryOperateForm.id) {
            // 修改bom类别
            updateBomCategory(this.bomCategoryOperateForm).then(response => {
              this.$modal.msgSuccess("修改bom类别成功");
              this.bomCategoryOperateDialogOpen = false;
              this.getBomCategoryList();
            })
          } else {
            // 添加bom类别
            addBomCategory(this.bomCategoryOperateForm).then(response => {
              this.$modal.msgSuccess("添加bom类别成功");
              this.bomCategoryOperateDialogOpen = false;
              this.getBomCategoryList();
            })
          }
        }
      })
    },
    // 修改bom产能
    handleUpdateBomCategory(row) {
      this.resetBomCategoryOperateForm();
      this.bomCategoryOperateForm = row;
      this.bomCategoryOperateTitle = '修改bom类别信息';
      this.bomCategoryOperateDialogOpen = true;
    },

    // bom类别操作对话框取消按钮
    cancelAddOrUpdateBomCategory() {
      this.resetBomCategoryOperateForm();
      this.bomCategoryOperateDialogOpen = false;
    },

    // 删除
    handleDeleteBomCategory(row) {
      this.$modal.confirm('是否确认删除该bom类别？').then(function () {
        return deleteBomCategory(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除bom类别成功");
        this.getBomCategoryList();
      })
    }
  }
}
</script>

