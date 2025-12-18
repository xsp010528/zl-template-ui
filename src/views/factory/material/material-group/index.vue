<template>
  <div class="app-container">

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddMaterialGroup"
        >新增
        </el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="info"
            plain
            icon="Sort"
            @click="toggleExpandAll"
        >展开/折叠
        </el-button>
      </el-col>
    </el-row>

    <el-table
        v-if="refreshTable"
        :data="materialGroupTree"
        row-key="id"
        :default-expand-all="isExpandAll"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        stripe
        border
    >
      <el-table-column label="编码" align="left" header-align="center" key="code" prop="code"/>
      <el-table-column label="名称" align="center" header-align="center" key="name" prop="name"/>
      <el-table-column label="备注" align="left" header-align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateMaterialGroup(scope.row)"
          >修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteMaterialGroup(scope.row)"
          >删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="materialGroupOperateTitle" v-model="materialGroupOperateDialogOpen" width="800px" append-to-body
               draggable>
      <el-form ref="materialGroupOperateRef" :model="materialGroupOperateForm" :rules="materialGroupOperateRules"
               label-width="110px">
        <el-form-item label="上级物料分组" prop="parentId">
          <el-tree-select
              v-model="materialGroupOperateForm.parentId"
              :data="materialGroupTree"
              :props="{ value: 'id', label: 'name', children: 'children' }"
              value-key="id"
              style="width: 90%"
              placeholder="请选择上级物料分组"
              check-strictly
              clearable
          />
        </el-form-item>
        <el-form-item label="编码" prop="code">
          <el-input disabled v-model="materialGroupOperateForm.code" style="width: 90%" placeholder="请输入编码"/>
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="materialGroupOperateForm.name" style="width: 90%" placeholder="请输入名称"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="materialGroupOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelMaterialGroupOperate">取 消</el-button>
          <el-button type="primary" @click="commitMaterialGroupOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>


import {
  addMaterialGroup,
  delMaterialGroup,
  getMaterialGroupTree,
  updateMaterialGroup
} from "@/api/factory/material/materialGroup.js";

export default {
  data() {
    return {
      materialGroupTree: undefined,
      isExpandAll: true,
      refreshTable: true,
      materialGroupOperateTitle: undefined,
      materialGroupOperateDialogOpen: false,
      materialGroupOperateForm: {
        id: undefined,
        parentId: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      materialGroupOperateRules:{
        code: [
          {
            required: true,
            message: '编码不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 30,
            message: '长度需介于1和30之间',
            trigger: 'blur'
          }
        ],
        name: [
          {
            required: true,
            message: '名称不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 30,
            message: '长度需介于1和30之间',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  mounted() {
    this.getMaterialGroupTree();
  },
  methods: {
    getMaterialGroupTree() {
      getMaterialGroupTree().then(response => {
        this.materialGroupTree = response.data;
      })
    },

    resetMaterialGroupOperateForm() {
      this.materialGroupOperateForm = {
        id: undefined,
        parentId: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('materialGroupOperateRef');
    },

    handleAddMaterialGroup(row) {
      this.resetMaterialGroupOperateForm();
      this.materialGroupOperateTitle = '添加物料分组';
      if (row && row.id) {
        this.materialGroupOperateForm.parentId = row.id;
      }
      this.materialGroupOperateDialogOpen = true;
    },


    handleUpdateMaterialGroup(row) {
      this.resetMaterialGroupOperateForm();
      this.materialGroupOperateTitle = '修改物料分组';
      if (row.parentId === -1) {
        row.parentId = undefined;
      }
      this.materialGroupOperateForm = row;
      this.materialGroupOperateDialogOpen = true;
    },

    handleDeleteMaterialGroup(row) {
      this.$modal.confirm('是否确认删除该物料分组？').then(function () {
        return delMaterialGroup(row.id);
      }).then(() => {
        this.getMaterialGroupTree();
        this.$modal.msgSuccess("删除物料分组成功");
      })
    },

    commitMaterialGroupOperate() {
      this.$refs['materialGroupOperateRef'].validate(valid => {
        if (valid) {
          if (this.materialGroupOperateForm.id) {
            updateMaterialGroup(this.materialGroupOperateForm).then(response => {
              this.$modal.msgSuccess("修改物料分组成功");
              this.materialGroupOperateDialogOpen = false;
              this.getMaterialGroupTree();
            })
          } else {
            addMaterialGroup(this.materialGroupOperateForm).then(response => {
              this.$modal.msgSuccess("添加物料分组成功");
              this.materialGroupOperateDialogOpen = false;
              this.getMaterialGroupTree();
            })
          }
        }
      })
    },

    cancelMaterialGroupOperate() {
      this.resetMaterialGroupOperateForm();
      this.materialGroupOperateDialogOpen = false;
    },

    toggleExpandAll() {
      this.refreshTable = false;
      this.isExpandAll = !this.isExpandAll;
      this.$nextTick(() => {
        this.refreshTable = true;
      })
    }
  }
}
</script>
