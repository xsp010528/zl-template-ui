<template>
  <div class="app-container">
    <!-- 线径查询表单 -->
    <el-form :model="lineDiamQueryParams" ref="lineDiamQueryForm" :inline="true" key="1">
      <el-form-item label="线径编码" prop="code">
        <el-input
            v-model="lineDiamQueryParams.code"
            placeholder="请输入线径编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleLineDiamQuery"
        />
      </el-form-item>
      <el-form-item label="线径名称" prop="name">
        <el-input
            v-model="lineDiamQueryParams.name"
            placeholder="请输入线径名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleLineDiamQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleLineDiamQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetLineDiamQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddLineDiam"
        >新增
        </el-button>
      </el-col>
    </el-row>


    <!-- 线径表格 -->
    <el-table v-loading="loading" :data="lineDiamList" stripe border>
      <el-table-column label="线径编码" align="center" key="code" prop="code"/>
      <el-table-column label="线径名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateLineDiam(scope.row)"
          >
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteLineDiam(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="lineDiamListTotal"
        v-model:page="lineDiamQueryParams.pageNum"
        v-model:limit="lineDiamQueryParams.pageSize"
        @pagination="getLineDiamList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="lineDiamOperateTitle" v-model="lineDiamOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="lineDiamOperateRef" :model="lineDiamOperateForm"
               :rules="lineDiamOperateRules" label-width="100px">

        <el-form-item label="线径编码" prop="code" label-width="100px">
          <el-input :disabled="lineDiamOperateForm.id != null" v-model="lineDiamOperateForm.code" placeholder="请输入线径编码" />
        </el-form-item>
        <el-form-item label="线径名称" prop="name" label-width="100px">
          <el-input v-model="lineDiamOperateForm.name" placeholder="请输入线径名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="lineDiamOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateLineDiam">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateLineDiam">确 定</el-button>
        </div>
      </template>
    </el-dialog>

  </div>
</template>

<script>
import {addLineDiam, deleteLineDiam, getLineDiamList, updateLineDiam} from "@/api/factory/line-diam/line-diam.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 线径查询参数
      lineDiamQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
      },
      // 线径操作
      lineDiamOperateTitle: undefined,
      // 线径操作对话框打开标志
      lineDiamOperateDialogOpen: false,
      // 线径操作表单
      lineDiamOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // 线径操作校验规则
      lineDiamOperateRules: {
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
      // 线径列表
      lineDiamList: undefined,
      // 线径列表总数
      lineDiamListTotal: 0,
    };
  },
  mounted() {
    this.getLineDiamList();
  },
  methods: {
    // 获取线径列表
    getLineDiamList() {
      getLineDiamList(this.lineDiamQueryParams).then(response => {
        this.lineDiamList = response.data.list;
        this.lineDiamListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 线径搜索事件
    handleLineDiamQuery() {
      this.lineDiamQueryParams.pageNum = 1;
      this.getLineDiamList();
    },

    // 重置线径搜索表单
    resetLineDiamQueryForm() {
      this.resetForm("lineDiamQueryForm");
      this.getLineDiamList();
    },

    // 添加线径
    handleAddLineDiam() {
      this.resetLineDiamOperateForm();
      this.lineDiamOperateTitle = '添加线径';
      this.lineDiamOperateDialogOpen = true;
    },

    // 重置线径操作表单
    resetLineDiamOperateForm() {
      this.lineDiamOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('lineDiamOperateRef');
    },

    // 线径操作对话框确认按钮-添加或更新线径
    addOrUpdateLineDiam() {
      this.$refs['lineDiamOperateRef'].validate(valid => {
        if (valid) {
          if (this.lineDiamOperateForm.id) {
            // 修改线径
            updateLineDiam(this.lineDiamOperateForm).then(response => {
              this.$modal.msgSuccess("修改线径成功");
              this.lineDiamOperateDialogOpen = false;
              this.getLineDiamList();
            })
          } else {
            // 添加线径
            addLineDiam(this.lineDiamOperateForm).then(response => {
              this.$modal.msgSuccess("添加线径成功");
              this.lineDiamOperateDialogOpen = false;
              this.getLineDiamList();
            })
          }
        }
      })
    },
    handleUpdateLineDiam(row) {
      this.resetLineDiamOperateForm();
      this.lineDiamOperateForm = row;
      this.lineDiamOperateTitle = '修改线径信息';
      this.lineDiamOperateDialogOpen = true;
    },

    // 线径操作对话框取消按钮
    cancelAddOrUpdateLineDiam() {
      this.resetLineDiamOperateForm();
      this.lineDiamOperateDialogOpen = false;
    },

    // 删除
    handleDeleteLineDiam(row) {
      this.$modal.confirm('是否确认删除该线径？').then(function () {
        return deleteLineDiam(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除线径成功");
        this.getLineDiamList();
      })
    }
  }
}
</script>

