<template>
  <div class="app-container">
    <el-form :model="userQueryParams" ref="userQueryForm" :inline="true" label-width="70px" @submit.native.prevent
             key="1">
      <el-form-item label="用户编码" prop="code">
        <el-input
            v-model="userQueryParams.code"
            placeholder="请输入用户编码"
            clearable
            style="width: 190px"
        />
      </el-form-item>
      <el-form-item label="用户姓名" prop="name">
        <el-input
            v-model="userQueryParams.name"
            placeholder="请输入用户姓名"
            clearable
            style="width: 190px"
        />
      </el-form-item>
      <el-form-item label="用户状态" prop="status">
        <el-select
            v-model="userQueryParams.status"
            placeholder="请选择用户状态"
            clearable
        >
          <el-option
              v-for="item in userStatusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Search" @click="handleUserQuery">搜索</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Refresh" @click="resetUserQueryForm">重置</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddUser"
        >新增
        </el-button>
      </el-col>
    </el-row>

    <el-table :data="userList" stripe border>
      <el-table-column label="用户编码" align="center" key="code" prop="code"/>
      <el-table-column label="用户姓名" align="center" key="name" prop="name"/>
      <el-table-column label="部门名称" align="center" key="departmentNames" prop="departmentNames"/>
      <el-table-column label="岗位名称" align="center" key="positionNames" prop="positionNames"/>
      <el-table-column label="状态" align="center" key="status" prop="status">
        <template #default="scope">
          <el-switch
              v-model="scope.row.status"
              :disabled="scope.row.dataType === 0"
              style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              :active-value="1"
              :inactive-value="0"
              @change="handlePatchUserStatus(scope.row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handleUpdateUser(scope.row)"
          >
            修改
          </el-button>
          <el-button
              :disabled="scope.row.dataType === 0"
              link
              type="primary"
              @click="handlePatchUserPassword(scope.row)"
          >
            重置密码
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="userListTotal"
        v-model:page="userQueryParams.pageNum"
        v-model:limit="userQueryParams.pageSize"
        @pagination="getUserList"
    />

    <el-dialog :title="userOperateTitle" v-model="userOperateDialogOpen" width="500px" append-to-body draggable>
      <el-form ref="userOperateRef" :model="userOperateForm" :rules="userOperateRules" label-width="80px">
        <el-form-item label="用户编码" prop="code">
          <el-input :disabled="userOperateForm.id !== undefined" v-model="userOperateForm.code" style="width: 90%"
                    placeholder="请输入用户编码"/>
        </el-form-item>
        <el-form-item label="用户姓名" prop="name">
          <el-input v-model="userOperateForm.name" style="width: 90%" placeholder="请输入用户姓名"/>
        </el-form-item>
        <el-form-item label="密码" prop="password" v-show="showName">
          <el-input :disabled="userOperateForm.id !== undefined" v-model="userOperateForm.password" type="password"
                    style="width: 90%" placeholder="请输入密码"/>
        </el-form-item>
        <el-form-item label="岗位" prop="positionIdList">
          <el-select
              v-model="userOperateForm.positionIdList"
              placeholder="请选择岗位"
              multiple
              style="width: 90%"
              clearable
          >
            <el-option
                v-for="item in positionSelect"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="部门" prop="departmentIdList">
          <el-tree-select
              v-model="userOperateForm.departmentIdList"
              :data="departmentTree"
              :props="{ value: 'id', label: 'name', children: 'children' }"
              value-key="id"
              style="width: 90%"
              placeholder="请选择部门"
              check-strictly
              clearable
              multiple
          />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="userOperateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelUserOperate">取 消</el-button>
          <el-button type="primary" @click="commitUserOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <el-dialog title="重置密码" v-model="patchPasswordDialogOpen" width="500px" append-to-body draggable>
      <el-form ref="patchPasswordRef" :model="patchPasswordForm" :rules="patchPasswordRules" label-width="80px">
        <el-form-item label="密码" prop="password">
          <el-input v-model="patchPasswordForm.password" type="password" style="width: 90%" placeholder="请输入密码"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelResetPassword">取 消</el-button>
          <el-button type="primary" @click="commitPatchPassword">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  addUser,
  getUserPage,
  patchUserPassword,
  updateUser,
  updateUserStatus
} from "@/api/system/user";
import {getPositionSelect} from "@/api/system/position";
import {getDepartmentTree} from "@/api/system/department.js";

export default {
  data() {
    return {
      userQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
        status: undefined
      },
      showName: false,
      userOperateTitle: "",
      userList: undefined,
      userListTotal: 0,
      departmentTree: undefined,
      companySelect: [],
      departmentSelect: [],
      positionSelect: [],
      userStatusOptions: [
        {
          label: '启用',
          value: 1
        },
        {
          label: '禁用',
          value: 0
        }
      ],
      typeSelect: [
        {
          label: 'WEB端用户',
          value: 0
        },
        {
          label: 'PAD端用户',
          value: 1
        }
      ],
      userOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        password: undefined,
        positionIdList: [],
        departmentIdList: [],
        remark: undefined
      },
      userOperateDialogOpen: false,
      userOperateRules: {
        code: [
          {
            required: true,
            message: '用户编码不能为空',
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
            message: '用户姓名不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 3,
            message: '长度需介于1和3之间',
            trigger: 'blur'
          }
        ]
      },

      patchPasswordDialogOpen: false,
      patchPasswordForm: {
        id: undefined,
        password: undefined
      },

      patchPasswordRules: {
        password: [
          {
            required: true,
            message: '密码不能为空',
            trigger: 'blur'
          }
        ]
      }

    };
  },
  mounted() {
    this.getUserList();
  },
  methods: {
    getUserList() {
      getUserPage(this.userQueryParams).then(response => {
        this.userList = response.data.list;
        this.userListTotal = response.data.total;
      })
    },

    handleUserQuery() {
      this.userQueryParams.pageNum = 1;
      this.getUserList();
    },

    resetUserQueryForm() {
      this.resetForm("userQueryForm");
      this.getUserList();
    },

    resetPatchPasswordForm() {
      this.patchPasswordForm = {
        id: undefined,
        password: undefined,
      }
      this.resetForm('patchPasswordRef');
    },

    resetUserOperateForm() {
      this.resetForm("userOperateForm");
      this.userOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        password: undefined,
        positionIdList: [],
        departmentIdList: [],
        remark: undefined
      }
    },

    handlePatchUserPassword(row) {
      this.resetPatchPasswordForm();
      this.patchPasswordForm.id = row.id;
      this.patchPasswordDialogOpen = true;


      // this.$modal.confirm('是否确认重置该用户密码？').then(function () {
      //   return patchUserPassword({id: row.id});
      // }).then(() => {
      //   this.getUserList();
      //   this.$modal.msgSuccess("重置用户密码成功");
      // })
    },

    cancelResetPassword() {
      this.patchPasswordDialogOpen = false;
      this.resetPatchPasswordForm();
      this.getUserList();
    },

    commitPatchPassword() {
      patchUserPassword(this.patchPasswordForm).then(response => {
        this.$modal.msgSuccess("重置密码成功");
        this.getUserList();
        this.patchPasswordDialogOpen = false;
      })
    },

    handlePatchUserStatus(row) {
      updateUserStatus({id: row.id, status: row.status}).then(response => {
        this.$modal.msgSuccess("更新用户状态成功");
        this.getUserList();
      })
    },

    handleUpdateUser(row) {
      this.resetUserOperateForm();
      this.userOperateForm.id = row.id;
      this.userOperateForm.code = row.code;
      this.userOperateForm.name = row.name;
      this.userOperateForm.password = row.password;
      this.userOperateForm.remark = row.remark;
      Promise.all([
        getDepartmentTree().then(response => {
          this.departmentTree = response.data;
          if (row.departmentIds) {
            row.departmentIds.split(',').forEach(departmentId => {
              this.userOperateForm.departmentIdList.push(Number(departmentId));
            })
          }
        }),
        getPositionSelect().then(response => {
          this.positionSelect = response.data;
          if (row.positionIds) {
            row.positionIds.split(',').forEach(positionId => {
              this.userOperateForm.positionIdList.push(Number(positionId));
            })
          }
        })
      ]).then(response => {
        this.showName = false;
        this.userOperateTitle = "修改用户";
        this.userOperateDialogOpen = true;
      })
    },

    cancelUserOperate() {
      this.resetUserOperateForm();
      this.userOperateDialogOpen = false;
    },


    handleAddUser() {
      this.resetUserOperateForm();
      getDepartmentTree().then(response => {
        this.departmentTree = response.data;
      })
      getPositionSelect().then(response => {
        this.positionSelect = response.data;
      })
      this.userOperateTitle = "添加用户";
      this.showName = true;
      this.userOperateDialogOpen = true;
    },

    commitUserOperate() {
      this.$refs['userOperateRef'].validate(valid => {
        if (valid) {
          if (this.userOperateForm.id) {
            updateUser(this.userOperateForm).then(response => {
              this.$modal.msgSuccess("修改用户成功");
              this.userOperateDialogOpen = false;
              this.getUserList();
            })
          } else {
            addUser(this.userOperateForm).then(response => {
              this.$modal.msgSuccess("添加用户岗功");
              this.userOperateDialogOpen = false;
              this.getUserList();
            })
          }
        }
      })
    }
  }
}
</script>
