<template>
  <div class="app-container">

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddPermission"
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
        :data="permissionTree"
        row-key="id"
        :default-expand-all="isExpandAll"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        stripe
        border
    >
      <el-table-column label="名称" align="left" header-align="center" key="name" prop="name"/>
      <el-table-column label="ID" align="center" header-align="center" key="id" prop="id" width="100px"/>
      <el-table-column label="编码" align="center" header-align="center" key="code" prop="code"/>
      <el-table-column label="类型" align="center" header-align="center" key="type" prop="type" width="100px">
        <template #default="scope">
          <el-tag
              v-if="scope.row.type === 10 || scope.row.type === 11"
              type=""
          >
            目录
          </el-tag>
          <el-tag
              v-else-if="scope.row.type === 20"
              type=""
          >
            菜单
          </el-tag>
          <el-tag
              v-else-if="scope.row.type === 21 || scope.row.type === 22 || scope.row.type === 23 || scope.row.type === 24"
              type=""
          >
            链接
          </el-tag>
          <el-tag
              v-else
              type=""
          >
            接口
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" header-align="center" key="status" prop="status" width="100px">
        <template #default="scope">
          <el-tag
              v-if="scope.row.status === 0"
              type="danger">
            禁用
          </el-tag>
          <el-tag
              v-else
              type="success">
            启用
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="排序" align="center" header-align="center" key="sequence" prop="sequence" width="100px"/>
      <el-table-column label="路径" align="center" header-align="center" key="path" prop="path" width="120px"/>
      <el-table-column label="组件" align="center" header-align="center" key="component" prop="component"/>
      <el-table-column label="链接" align="center" header-align="center" key="linkUrl" prop="linkUrl"/>
      <el-table-column label="备注" align="left" header-align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleAddPermission(scope.row)"
          >新增
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleUpdatePermission(scope.row)"
          >修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeletePermission(scope.row)"
          >删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-dialog :title="permissionOperateTitle" v-model="permissionOperateDialogOpen" width="500px" append-to-body
               draggable>
      <el-form ref="permissionOperateRef" :model="permissionOperateForm" :rules="permissionOperateRules"
               label-width="84px">
        <el-form-item label="ID" prop="id">
          <el-input-number min="1" v-model="permissionOperateForm.id" style="width: 90%" placeholder="请输入ID"/>
        </el-form-item>
        <el-form-item label="上级" prop="parentId">
          <el-tree-select
              v-model="permissionOperateForm.parentId"
              :data="permissionTree"
              :props="{ value: 'id', label: 'name', children: 'children' }"
              value-key="id"
              style="width: 90%"
              placeholder="请选择上级"
              check-strictly
              clearable
          />
        </el-form-item>
        <el-form-item label="编码" prop="code">
          <el-input v-model="permissionOperateForm.code" style="width: 90%" placeholder="请输入编码"/>
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input v-model="permissionOperateForm.name" style="width: 90%" placeholder="请输入名称"/>
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-select
              v-model="permissionOperateForm.type"
              style="width: 90%"
          >
            <el-option
                label="目录"
                :value="10"
            />
            <el-option
                label="子目录"
                :value="11"
            />
            <el-option
                label="菜单"
                :value="20"
            />
            <el-option
                label="Iframe内链"
                :value="21"
            />
            <el-option
                label="Iframe外链"
                :value="22"
            />
            <el-option
                label="新窗口内链"
                :value="23"
            />
            <el-option
                label="新窗口外链"
                :value="24"
            />
            <el-option
                label="接口"
                :value="30"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group
              v-model="permissionOperateForm.status"
          >
            <el-radio :label="1">
              启用
            </el-radio>
            <el-radio :label="0">
              禁用
            </el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="排序" prop="sequence">
          <el-input-number min="0" v-model="permissionOperateForm.sequence" style="width: 90%"
                           placeholder="请输入显示排序"/>
        </el-form-item>
        <el-form-item label="路径" prop="path">
          <el-input v-model="permissionOperateForm.path" style="width: 90%" placeholder="请输入路径"/>
        </el-form-item>
        <el-form-item label="组件" prop="component">
          <el-input v-model="permissionOperateForm.component" style="width: 90%" placeholder="请输入组件"/>
        </el-form-item>
        <el-form-item label="链接" prop="linkUrl">
          <el-input v-model="permissionOperateForm.linkUrl" style="width: 90%" placeholder="请输入链接"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="permissionOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelPermissionOperate">取 消</el-button>
          <el-button type="primary" @click="commitPermissionOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  addPermission,
  deletePermission,
  getPermissionTree, updatePermission
} from '@/api/platform/permission.js';

export default {
  data() {
    return {
      permissionTree: undefined,
      isExpandAll: true,
      refreshTable: true,
      permissionOperateTitle: undefined,
      permissionOperateDialogOpen: false,
      addOrUpdate: undefined,
      permissionOperateForm: {
        id: undefined,
        parentId: undefined,
        code: undefined,
        name: undefined,
        type: undefined,
        status: 1,
        sequence: 0,
        path: undefined,
        component: undefined,
        linkUrl: undefined,
        remark: undefined
      },
      permissionOperateRules: {
        id: [
          {
            required: true,
            message: '主键ID不能为空',
            trigger: 'blur'
          }
        ],
        type: [
          {
            required: true,
            message: '类型不能为空',
            trigger: 'blur'
          }
        ],
        status: [
          {
            required: true,
            message: '状态不能为空',
            trigger: 'blur'
          }
        ],
        sequence: [
          {
            required: true,
            message: '顺序不能为空',
            trigger: 'blur'
          }
        ],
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
    this.getPermissionTree();
  },
  methods: {
    getPermissionTree() {
      getPermissionTree().then(response => {
        this.permissionTree = response.data;
      })
    },

    resetPermissionOperateForm() {
      this.permissionOperateForm = {
        id: undefined,
        parentId: undefined,
        code: undefined,
        name: undefined,
        type: undefined,
        status: 1,
        sequence: 0,
        path: undefined,
        component: undefined,
        linkUrl: undefined,
        remark: undefined
      }
      this.resetForm('permissionOperateRef');
    },

    handleAddPermission(row) {
      this.addOrUpdate = 1;
      this.resetPermissionOperateForm();
      this.permissionOperateTitle = '添加菜单权限';
      if (row && row.id) {
        this.permissionOperateForm.parentId = row.id;
      }
      this.permissionOperateDialogOpen = true;
    },


    handleUpdatePermission(row) {
      this.addOrUpdate = 2;
      this.resetPermissionOperateForm();
      this.permissionOperateTitle = '修改权限';
      if (row.parentId === -1) {
        row.parentId = undefined;
      }
      this.permissionOperateForm = row;
      this.permissionOperateDialogOpen = true;
    },

    handleDeletePermission(row) {
      this.$modal.confirm('是否确认删除该权限？').then(function () {
        return deletePermission(row.id);
      }).then(() => {
        this.getPermissionTree();
        this.$modal.msgSuccess("删除权限成功");
      })
    },

    commitPermissionOperate() {
      this.$refs['permissionOperateRef'].validate(valid => {
        if (valid) {
          if (this.addOrUpdate === 2) {
            updatePermission(this.permissionOperateForm).then(response => {
              this.$modal.msgSuccess("修改权限成功");
              this.permissionOperateDialogOpen = false;
              this.getPermissionTree();
            })
          } else {
            addPermission(this.permissionOperateForm).then(response => {
              this.$modal.msgSuccess("添加权限成功");
              this.permissionOperateDialogOpen = false;
              this.getPermissionTree();
            })
          }
        }
      })
    },

    cancelPermissionOperate() {
      this.addOrUpdate = undefined;
      this.resetPermissionOperateForm();
      this.permissionOperateDialogOpen = false;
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
