<template>
  <div class="app-container">
    <el-form :model="tipConfigQueryParams" ref="tipConfigQueryForm" :inline="true" @submit.native.prevent
             key="1">
      <el-form-item label="编码" prop="code">
        <el-input
            v-model="tipConfigQueryParams.code"
            placeholder="请输入事件配置编码"
            clearable
            style="width: 190px"
        />
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input
            v-model="tipConfigQueryParams.name"
            placeholder="请输入事件配置名称"
            clearable
            style="width: 190px"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
            v-model="tipConfigQueryParams.status"
            placeholder="请选择事件配置状态"
            clearable
        >
          <el-option
              v-for="item in tipConfigStatusOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Search" @click="handleTipConfigQuery">搜索</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Refresh" @click="resetTipConfigQueryForm">重置</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddTipConfig"
        >新增
        </el-button>
      </el-col>
    </el-row>

    <el-table :data="tipConfigList" stripe border>
      <el-table-column label="事件配置编码" align="center" key="code" prop="code"/>
      <el-table-column label="事件配置姓名" align="center" key="name" prop="name"/>
      <el-table-column label="事件提示分类" align="center" key="category" prop="category"/>
      <el-table-column label="标题模板(?占位符)" align="center" key="titleTemplate" prop="titleTemplate"/>
      <el-table-column label="内容模板(?占位符)" align="center" key="contentTemplate" prop="contentTemplate"/>
      <el-table-column label="通知用户" align="center" key="noticeUserName" prop="noticeUserName"/>
      <el-table-column label="事件提示级别" align="center" key="level" prop="level">
        <template #default="scope">
          <el-tag class="ml-2" type="success" v-if="scope.row.level === 0">低</el-tag>
          <el-tag class="ml-2" type="" v-else-if="scope.row.level === 1">中</el-tag>
          <el-tag class="ml-2" type="danger" v-else>高</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" align="center" key="status" prop="status">
        <template #default="scope">
          <el-switch
              v-model="scope.row.status"
              :disabled="scope.row.dataType === 0"
              style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949"
              :active-value="1"
              :inactive-value="0"
              @change="handlePatchTipConfigStatus(scope.row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateTipConfig(scope.row)"
          >
            修改
          </el-button>
          <el-button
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
        :total="tipConfigListTotal"
        v-model:page="tipConfigQueryParams.pageNum"
        v-model:limit="tipConfigQueryParams.pageSize"
        @pagination="getTipConfigList"
    />

    <el-dialog title="添加事件配置" v-model="tipConfigOperateDialogOpen" width="500px" append-to-body draggable>
      <el-form ref="tipConfigOperateRef" :model="tipConfigOperateForm" :rules="tipConfigOperateRules" label-width="150px">
        <el-form-item label="事件配置编码" prop="code">
          <el-input :disabled="tipConfigOperateForm.id !== undefined" v-model="tipConfigOperateForm.code" style="width: 90%" placeholder="请输入事件配置编码"/>
        </el-form-item>
        <el-form-item label="事件配置名称" prop="name">
          <el-input v-model="tipConfigOperateForm.name" style="width: 90%" placeholder="请输入事件配置名称"/>
        </el-form-item>
        <el-form-item label="通知用户" prop="userIdList">
          <el-select
              v-model="tipConfigOperateForm.userIdList"
              placeholder="请选择通知用户"
              multiple
              style="width: 90%"
              clearable
          >
            <el-option
                v-for="item in userSelect"
                :key="item.id"
                :label="item.name"
                :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="事件提示分类" prop="name">
          <el-input v-model="tipConfigOperateForm.category" style="width: 90%" placeholder="请输入提示分类"/>
        </el-form-item>
        <el-form-item label="事件提示级别" prop="level">
          <el-radio-group v-model="tipConfigOperateForm.level">
            <el-radio :label="0">低</el-radio>
            <el-radio :label="1">中</el-radio>
            <el-radio :label="2">高</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="标题模板(?占位符)" prop="titleTemplate">
          <el-input v-model="tipConfigOperateForm.titleTemplate" style="width: 90%" placeholder="请输入标题模板"/>
        </el-form-item>
        <el-form-item label="内容模板(?占位符)" prop="contentTemplate">
          <el-input v-model="tipConfigOperateForm.contentTemplate" style="width: 90%" placeholder="请输入内容模板"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="tipConfigOperateForm.remark" style="width: 90%" type="textarea" placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelTipConfigOperate">取 消</el-button>
          <el-button type="primary" @click="commitTipConfigOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  addTipConfig,
  getTipConfigPage,
  updateTipConfig,
  updateTipConfigStatus
} from "@/api/system/tipConfig";
import {getUserByUserId, getUserSelect} from "@/api/system/user.js";
import {delBom} from "@/api/factory/bom/bom.js";

export default {
  data() {
    return {
      tipConfigQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
        status: undefined
      },
      tipConfigList: undefined,
      tipConfigListTotal: 0,
      userSelect: [],
      tipConfigStatusOptions: [
        {
          label: '启用',
          value: 1
        },
        {
          label: '禁用',
          value: 0
        }
      ],
      tipConfigOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        userIdList: [],
        category: undefined,
        noticeUser: undefined,
        level: undefined,
        titleTemplate: undefined,
        contentTemplate: undefined,
        remark: undefined
      },
      tipConfigOperateDialogOpen: false,
      tipConfigOperateRules: {
        code: [
          {
            required: true,
            message: '事件配置编码不能为空',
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
            message: '事件配置姓名不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        category: [
          {
            required: true,
            message: '事件提示分类不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        level: [
          {
            required: true,
            message: '事件提示等级不能为空',
            trigger: 'blur'
          },
        ],
        titleTemplate: [
          {
            required: true,
            message: '标题模板不能为空',
            trigger: 'blur'
          }
        ],
        contentTemplate: [
          {
            required: true,
            message: '内容模板不能为空',
            trigger: 'blur'
          }
        ],
      }
    };
  },
  mounted() {
    this.getTipConfigList();
  },
  methods: {
    getTipConfigList() {
      getTipConfigPage(this.tipConfigQueryParams).then(response => {
        this.tipConfigList = response.data.list;
        this.tipConfigListTotal = response.data.total;
        this.tipConfigList.forEach(item => {
          item.noticeUser.split(',').forEach(userId => {
            getUserByUserId(userId).then(res => {
              if(item.noticeUserName == null){
                item.noticeUserName = res.data.name;
              }else{
                item.noticeUserName = item.noticeUserName + "," + res.data.name;
              }
            })
          })
        })
      })
    },

    handleTipConfigQuery() {
      this.tipConfigQueryParams.pageNum = 1;
      this.getTipConfigList();
    },

    resetTipConfigQueryForm() {
      this.resetForm("tipConfigQueryForm");
      this.getTipConfigList();
    },

    resetTipConfigOperateForm() {
      this.resetForm("tipConfigOperateForm");
      this.tipConfigOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        userIdList: [],
        category: undefined,
        noticeUser: undefined,
        level: undefined,
        titleTemplate: undefined,
        contentTemplate: undefined,
        remark: undefined
      }
    },


    handlePatchTipConfigStatus(row) {
      updateTipConfigStatus({id: row.id, status: row.status}).then(response => {
        this.$modal.msgSuccess("更新事件配置状态成功");
        this.getTipConfigList();
      })
    },

    handleUpdateTipConfig(row) {
      this.resetTipConfigOperateForm();
      this.tipConfigOperateForm.id = row.id;
      this.tipConfigOperateForm.code = row.code;
      this.tipConfigOperateForm.name = row.name;
      this.tipConfigOperateForm.category = row.category;
      this.tipConfigOperateForm.level = row.level;
      this.tipConfigOperateForm.titleTemplate = row.titleTemplate;
      this.tipConfigOperateForm.contentTemplate = row.contentTemplate;
      this.tipConfigOperateForm.status = row.status;
      this.tipConfigOperateForm.remark = row.remark;
      Promise.all([
        getUserSelect().then(response => {
          this.userSelect = response.data;
          if (row.noticeUser) {
            row.noticeUser.split(',').forEach(userId => {
              this.tipConfigOperateForm.userIdList.push(Number(userId));
            })
          }
        })
      ]).then(response => {
        this.tipConfigOperateDialogOpen = true;
      })
    },

    cancelTipConfigOperate() {
      this.resetTipConfigOperateForm();
      this.tipConfigOperateDialogOpen = false;
    },

    handleAddTipConfig() {
      this.resetTipConfigOperateForm();
      getUserSelect().then(response => {
        this.userSelect = response.data;
      })
      this.tipConfigOperateDialogOpen = true;
    },

    commitTipConfigOperate() {
      this.$refs['tipConfigOperateRef'].validate(valid => {
        if (valid) {
          if (this.tipConfigOperateForm.id) {
            this.tipConfigOperateForm.noticeUser = this.tipConfigOperateForm.userIdList.join(",")
            updateTipConfig(this.tipConfigOperateForm).then(response => {
              this.$modal.msgSuccess("修改事件配置成功");
              this.tipConfigOperateDialogOpen = false;
              this.getTipConfigList();
            })
          } else {
            this.tipConfigOperateForm.noticeUser = this.tipConfigOperateForm.userIdList.join(",")
            addTipConfig(this.tipConfigOperateForm).then(response => {
              this.$modal.msgSuccess("添加事件配置岗功");
              this.tipConfigOperateDialogOpen = false;
              this.getTipConfigList();
            })
          }
        }
      })
    },

    handleDelete(row){
      this.$modal.confirm('是否事件配置编码为"' + row.code + '"的数据项？').then(function() {
        return delTipConfig(row.id);
      }).then(() => {
        this.getTipConfigList();
        this.$modal.msgSuccess("删除成功");
      }).catch(() => {});
    },
  }
}
</script>
