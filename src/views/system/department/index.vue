<template>
  <div class="app-container">

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddDepartment"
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
        :data="departmentTree"
        row-key="id"
        :default-expand-all="isExpandAll"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        stripe
        border
    >
      <el-table-column label="部门编码" align="left" header-align="center" key="code" prop="code"/>
      <el-table-column label="部门名称" align="center" header-align="center" key="name" prop="name"/>
      <el-table-column label="备注" align="left" header-align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleAddDepartment(scope.row)"
          >新增
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleUpdateDepartment(scope.row)"
          >修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteDepartment(scope.row)"
          >删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="departmentOperateTitle" v-model="departmentOperateDialogOpen" width="800px" append-to-body
               draggable>
      <el-form ref="departmentOperateRef" :model="departmentOperateForm" :rules="departmentOperateRules"
               label-width="84px">
        <el-form-item label="上级部门" prop="parentId">
          <el-tree-select
              v-model="departmentOperateForm.parentId"
              :data="departmentTree"
              :props="{ value: 'id', label: 'name', children: 'children' }"
              value-key="id"
              style="width: 90%"
              placeholder="请选择上级部门"
              check-strictly
              clearable
          />
        </el-form-item>
        <el-form-item label="部门编码" prop="code">
          <el-input v-model="departmentOperateForm.code" style="width: 90%" placeholder="请输入部门编码"/>
        </el-form-item>
        <el-form-item label="部门名称" prop="name">
          <el-input v-model="departmentOperateForm.name" style="width: 90%" placeholder="请输入部门名称"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="departmentOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelDepartmentOperate">取 消</el-button>
          <el-button type="primary" @click="commitDepartmentOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  addDepartment,
  deleteDepartment,
  updateDepartment,
  getDepartmentTree
} from '@/api/system/department';

export default {
  data() {
    return {
      departmentTree: undefined,
      isExpandAll: true,
      refreshTable: true,
      departmentOperateTitle: undefined,
      departmentOperateDialogOpen: false,
      departmentOperateForm: {
        id: undefined,
        parentId: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      departmentOperateRules:{
        code: [
          {
            required: true,
            message: '部门编码不能为空',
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
            message: '部门名称不能为空',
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
    this.getDepartmentTree();
  },
  methods: {
    getDepartmentTree() {
      getDepartmentTree().then(response => {
        this.departmentTree = response.data;
      })
    },

    resetDepartmentOperateForm() {
      this.departmentOperateForm = {
        id: undefined,
        parentId: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('departmentOperateRef');
    },

    handleAddDepartment(row) {
      this.resetDepartmentOperateForm();
      this.departmentOperateTitle = '添加部门';
      if (row && row.id) {
        this.departmentOperateForm.parentId = row.id;
      }
      this.departmentOperateDialogOpen = true;
    },


    handleUpdateDepartment(row) {
      this.resetDepartmentOperateForm();
      this.departmentOperateTitle = '修改部门';
      if (row.parentId === -1) {
        row.parentId = undefined;
      }
      this.departmentOperateForm = row;
      this.departmentOperateDialogOpen = true;
    },

    handleDeleteDepartment(row) {
      this.$modal.confirm('是否确认删除该部门？').then(function () {
        return deleteDepartment(row.id);
      }).then(() => {
        this.getDepartmentTree();
        this.$modal.msgSuccess("删除部门成功");
      })
    },

    commitDepartmentOperate() {
      this.$refs['departmentOperateRef'].validate(valid => {
        if (valid) {
          if (this.departmentOperateForm.id) {
            updateDepartment(this.departmentOperateForm).then(response => {
              this.$modal.msgSuccess("修改部门成功");
              this.departmentOperateDialogOpen = false;
              this.getDepartmentTree();
            })
          } else {
            addDepartment(this.departmentOperateForm).then(response => {
              this.$modal.msgSuccess("添加部门成功");
              this.departmentOperateDialogOpen = false;
              this.getDepartmentTree();
            })
          }
        }
      })
    },

    cancelDepartmentOperate() {
      this.resetDepartmentOperateForm();
      this.departmentOperateDialogOpen = false;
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
