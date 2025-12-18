<template>
  <div class="app-container">

    <el-form :model="positionQueryParams" ref="positionQueryForm" :inline="true" label-width="68px" @submit.native.prevent key="1">
      <el-form-item label="岗位名称" prop="name">
        <el-input
            v-model="positionQueryParams.name"
            placeholder="请输入岗位名称"
            clearable
            style="width: 190px"
        />
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Search" @click="handlePositionQuery">搜索</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Refresh" @click="resetPositionQueryForm">重置</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddPosition"
        >新增
        </el-button>
      </el-col>
    </el-row>

    <el-table :data="positionList" stripe border>
      <el-table-column label="岗位编码" align="center" key="code" prop="code"/>
      <el-table-column label="岗位名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleUpdatePosition(scope.row)">
            修改
          </el-button>
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleDeletePosition(scope.row)">
            删除
          </el-button>
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleAllocatePermission(scope.row)">
            权限
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="positionListTotal"
        v-model:page="positionQueryParams.pageNum"
        v-model:limit="positionQueryParams.pageSize"
        @pagination="getPositionList"
    />

    <el-dialog :title="positionOperateTitle" v-model="positionOperateDialogOpen" width="500px" append-to-body draggable>
      <el-form ref="positionOperateRef" :model="positionOperateForm" :rules="positionOperateRules" label-width="80px">
        <el-form-item label="岗位编码" prop="code">
          <el-input :disabled="positionOperateForm.id !== undefined" v-model="positionOperateForm.code" style="width: 90%" placeholder="请输入岗位编码"/>
        </el-form-item>
        <el-form-item label="岗位名称" prop="name">
          <el-input v-model="positionOperateForm.name" style="width: 90%" placeholder="请输入岗位名称"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="positionOperateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelPositionOperate">取 消</el-button>
          <el-button type="primary" @click="commitPositionOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog title="分配权限" v-model="permissionAllocateDialogOpen" width="500px" append-to-body draggable>
      <el-checkbox v-model="permissionTreeExpand" @change="handlePermissionTreeExpand($event)">展开/折叠</el-checkbox>
      <el-checkbox v-model="permissionTreeSelectAll" @change="handlePermissionTreeSelectAll($event)">全选/全不选
      </el-checkbox>
      <el-checkbox v-model="permissionTreeConnect" @change="handlePermissionTreeConnect($event)">父子联动</el-checkbox>
      <el-tree
          class="tree-border"
          :data="permissionTree"
          show-checkbox
          ref="permissionTreeRef"
          node-key="id"
          :check-strictly="!permissionTreeConnect"
          empty-text="加载中，请稍等"
          :props="{label: 'name', children: 'children'}"
      ></el-tree>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelPositionPermissionUpdate">取消</el-button>
          <el-button type="primary" @click="commitPositionPermissionUpdate">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getPositionList,
  addPosition,
  updatePosition,
  deletePosition,
  patchPositionPermission,
  getPositionPermission
} from '@/api/system/position';
import {getPermissionTree} from '@/api/system/permission.js';

export default {
  data() {
    return {
      positionQueryParams: {
        pageNum: 1,
        pageSize: 10,
        name: undefined
      },
      positionList: undefined,
      positionListTotal: 0,
      positionStatusOptions: [
        {
          label: '启用',
          value: 1
        },
        {
          label: '禁用',
          value: 0
        }
      ],
      positionOperateTitle: undefined,
      positionOperateDialogOpen: false,
      positionOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      positionOperateRules: {
        code: [
          {
            required: true,
            message: '岗位编码不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        name: [
          {
            required: true,
            message: '岗位名称不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ]
      },
      permissionAllocateDialogOpen: false,
      permissionTreeExpand: false,
      permissionTreeSelectAll: false,
      permissionTreeConnect: true,
      permissionTree: undefined,
      selectedPositionId: undefined,
    };
  },
  mounted() {
    this.getPositionList();
  },
  methods: {
    getPositionList() {
      getPositionList(this.positionQueryParams).then(response => {
        this.positionList = response.data.list;
        this.positionListTotal = response.data.total;
      })
    },

    handlePositionQuery() {
      this.positionQueryParams.pageNum = 1;
      this.getPositionList();
    },

    resetPositionQueryForm() {
      this.resetForm("positionQueryForm");
      this.getPositionList();
    },

    resetPositionOperateForm() {
      this.positionOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('positionOperateRef');
    },

    handleAddPosition() {
      this.resetPositionOperateForm();
      this.positionOperateTitle = '添加岗位';
      this.positionOperateDialogOpen = true;
    },

    handleUpdatePosition(row) {
      this.resetPositionOperateForm();
      this.positionOperateTitle = '修改岗位';
      this.positionOperateForm = row;
      this.positionOperateDialogOpen = true;
    },

    handleDeletePosition(row) {
      this.$modal.confirm('是否确认删除该岗位？').then(function () {
        return deletePosition(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除岗位成功");
        this.getPositionList();
      })
    },

    handleAllocatePermission(row) {
      this.selectedPositionId = row.id;
      getPermissionTree().then(response => {
        this.permissionTree = response.data;
        getPositionPermission(row.id).then(response => {
          this.permissionAllocateDialogOpen = true;
          this.$nextTick(() => {
            response.data.forEach(permissionId => {
              this.$refs.permissionTreeRef.setChecked(permissionId, true, false);
            })
          })
        })
      })
    },

    commitPositionOperate() {
      this.$refs['positionOperateRef'].validate(valid => {
        if (valid) {
          if (this.positionOperateForm.id) {
            updatePosition(this.positionOperateForm).then(response => {
              this.$modal.msgSuccess("修改岗位成功");
              this.positionOperateDialogOpen = false;
              this.getPositionList();
            })
          } else {
            addPosition(this.positionOperateForm).then(response => {
              this.$modal.msgSuccess("添加岗位成功");
              this.positionOperateDialogOpen = false;
              this.getPositionList();
            })
          }
        }
      })
    },

    cancelPositionOperate() {
      this.resetPositionOperateForm();
      this.positionOperateDialogOpen = false;
    },

    handlePermissionTreeExpand(value) {
      for (let i = 0; i < this.permissionTree.length; i++) {
        this.$refs.permissionTreeRef.store.nodesMap[this.permissionTree[i].id].expanded = value;
      }
    },

    handlePermissionTreeSelectAll(value) {
      this.$refs.permissionTreeRef.setCheckedNodes(value ? this.permissionTree : []);
    },

    handlePermissionTreeConnect(value) {
      this.permissionTreeConnect = !!value;
    },

    cancelPositionPermissionUpdate() {
      if (this.$refs.permissionTreeRef !== undefined) {
        this.$refs.permissionTreeRef.setCheckedKeys([]);
      }
      this.permissionTreeExpand = false;
      this.permissionTreeSelectAll = false;
      this.permissionTreeConnect = true;
      this.permissionAllocateDialogOpen = false;
    },

    commitPositionPermissionUpdate() {
      patchPositionPermission({
        positionId: this.selectedPositionId,
        permissionIdList: this.getPermissionTreeCheckedKeys()
      }).then(response => {
        this.$modal.msgSuccess("修改岗位权限成功");
        this.cancelPositionPermissionUpdate();
      })
    },

    getPermissionTreeCheckedKeys() {
      let checkedKeys = this.$refs.permissionTreeRef.getCheckedKeys();
      let halfCheckedKeys = this.$refs.permissionTreeRef.getHalfCheckedKeys();
      checkedKeys.unshift.apply(checkedKeys, halfCheckedKeys);
      return checkedKeys;
    }
  }
}
</script>
