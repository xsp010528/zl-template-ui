<template>
  <div class="app-container">
    <!-- 托盘查询表单 -->
    <el-form :model="trayQueryParams" ref="trayQueryForm" :inline="true" key="1">
      <el-form-item label="托盘编码" prop="code">
        <el-input
            v-model="trayQueryParams.code"
            placeholder="请输入托盘编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleTrayQuery"
        />
      </el-form-item>
      <el-form-item label="托盘名称" prop="name">
        <el-input
            v-model="trayQueryParams.name"
            placeholder="请输入托盘名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleTrayQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleTrayQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetTrayQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddTray"
        >新增
        </el-button>
      </el-col>
    </el-row>


    <!-- 托盘表格 -->
    <el-table v-loading="loading" :data="trayList" stripe border>
      <el-table-column label="托盘编码" align="center" key="code" prop="code"/>
      <el-table-column label="托盘名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateTray(scope.row)"
          >
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteTray(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="trayListTotal"
        v-model:page="trayQueryParams.pageNum"
        v-model:limit="trayQueryParams.pageSize"
        @pagination="getTrayList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="trayOperateTitle" v-model="trayOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="trayOperateRef" :model="trayOperateForm"
               :rules="trayOperateRules" label-width="100px">

        <el-form-item label="托盘编码" prop="code" label-width="100px">
          <el-input :disabled="trayOperateForm.id != null" v-model="trayOperateForm.code" placeholder="请输入托盘编码" />
        </el-form-item>
        <el-form-item label="托盘名称" prop="name" label-width="100px">
          <el-input v-model="trayOperateForm.name" placeholder="请输入托盘名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="trayOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateTray">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateTray">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script>
import {
  addTray, deleteTray,
  getTrayList,
  updateTray
} from "@/api/factory/equipment-management/tray.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 托盘查询参数
      trayQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
      },
      // 托盘操作
      trayOperateTitle: undefined,
      // 托盘操作对话框打开标志
      trayOperateDialogOpen: false,
      // 托盘操作表单
      trayOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // 托盘操作校验规则
      trayOperateRules: {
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
      // 托盘列表
      trayList: undefined,
      // 托盘列表总数
      trayListTotal: 0,
    };
  },
  mounted() {
    this.getTrayList();
  },
  methods: {
    // 获取托盘列表
    getTrayList() {
      getTrayList(this.trayQueryParams).then(response => {
        this.trayList = response.data.list;
        this.trayListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 托盘搜索事件
    handleTrayQuery() {
      this.trayQueryParams.pageNum = 1;
      this.getTrayList();
    },

    // 重置托盘搜索表单
    resetTrayQueryForm() {
      this.resetForm("trayQueryForm");
      this.getTrayList();
    },

    // 添加托盘
    handleAddTray() {
      this.resetTrayOperateForm();
      this.trayOperateTitle = '添加托盘';
      this.trayOperateDialogOpen = true;
    },

    // 重置托盘操作表单
    resetTrayOperateForm() {
      this.trayOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('trayOperateRef');
    },

    // 托盘操作对话框确认按钮-添加或更新托盘
    addOrUpdateTray() {
      this.$refs['trayOperateRef'].validate(valid => {
        if (valid) {
          if (this.trayOperateForm.id) {
            // 修改托盘
            updateTray(this.trayOperateForm).then(response => {
              this.$modal.msgSuccess("修改托盘成功");
              this.trayOperateDialogOpen = false;
              this.getTrayList();
            })
          } else {
            // 添加托盘
            addTray(this.trayOperateForm).then(response => {
              this.$modal.msgSuccess("添加托盘成功");
              this.trayOperateDialogOpen = false;
              this.getTrayList();
            })
          }
        }
      })
    },
    handleUpdateTray(row) {
      this.resetTrayOperateForm();
      this.trayOperateForm = row;
      this.trayOperateTitle = '修改托盘信息';
      this.trayOperateDialogOpen = true;
    },

    // 托盘操作对话框取消按钮
    cancelAddOrUpdateTray() {
      this.resetTrayOperateForm();
      this.trayOperateDialogOpen = false;
    },

    // 删除
    handleDeleteTray(row) {
      this.$modal.confirm('是否确认删除该托盘？').then(function () {
        return deleteTray(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除托盘成功");
        this.getTrayList();
      })
    }
  }
}
</script>

