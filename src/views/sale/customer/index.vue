<template>
  <div class="app-container">
    <!-- 客户查询表单 -->
    <el-form :model="customerQueryParams" ref="customerQueryForm" :inline="true" key="1">
      <el-form-item label="客户编码" prop="code">
        <el-input
            v-model="customerQueryParams.code"
            placeholder="请输入客户编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleCustomerQuery"
        />
      </el-form-item>
      <el-form-item label="客户名称" prop="name">
        <el-input
            v-model="customerQueryParams.name"
            placeholder="请输入客户名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleCustomerQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleCustomerQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetCustomerQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddCustomer"
        >新增
        </el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            size="mini"
            @click="handleImport"
        >导入
        </el-button>
      </el-col>
      <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>


    <!-- 客户表格 -->
    <el-table v-loading="loading" :data="customerList" stripe border>
      <el-table-column label="客户编码" align="center" key="code" prop="code"/>
      <el-table-column label="客户名称" align="center" key="name" prop="name"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateCustomer(scope.row)"
          >
            修改
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="customerListTotal"
        v-model:page="customerQueryParams.pageNum"
        v-model:limit="customerQueryParams.pageSize"
        @pagination="getCustomerList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="customerOperateTitle" v-model="customerOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="customerOperateRef" :model="customerOperateForm"
               :rules="customerOperateRules" label-width="100px">

        <el-form-item label="客户编码" prop="code" label-width="100px">
          <el-input :disabled="customerOperateForm.id != null" v-model="customerOperateForm.code" placeholder="请输入客户编码" />
        </el-form-item>
        <el-form-item label="客户名称" prop="name" label-width="100px">
          <el-input v-model="customerOperateForm.name" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="customerOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateCustomer">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateCustomer">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <!--     导入-->
    <el-dialog
        :title="upload.title"
        v-model="upload.open"
        width="400px"
        append-to-body
    >
      <el-upload
          action="/"
          :http-request="uploadFile"
          :before-upload="beforeUpload"
          :on-preview="handlePreview"
          :on-remove="handleRemove"
          :before-remove="beforeRemove"
          :limit="1"
          :on-exceed="handleExceed"
          :file-list="fileList"
          drag
      >
        <i class="el-icon-upload"></i>
        <div class="el-upload__text">
          将文件拖到此处，或<em>点击上传</em>
        </div>
      </el-upload>
      <div class="el-upload__tip text-center" slot="tip">
        <div class="el-upload__tip" slot="tip">
        </div>
        <span>仅允许导入xlsx格式文件。</span>
        <el-link
            type="primary"
            :underline="false"
            style="font-size: 12px; vertical-align: baseline"
            @click="downloadTemplate"
        >下载模板
        </el-link
        >
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button @click="upload.open = false">取 消</el-button>
      </div>
    </el-dialog>

  </div>
</template>

<script>
import {
  getCustomerList, updateCustomer, addCustomer, downCustomerImportTemplate, importCustomer
} from "@/api/sale/customer";
import {getToken} from "@/utils/auth";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 客户查询参数
      customerQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        name: undefined,
      },
      upload: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: '',
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的用户数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: {Authorization: 'Bearer ' + getToken()},
      },
      // 客户操作
      customerOperateTitle: undefined,
      // 客户操作对话框打开标志
      customerOperateDialogOpen: false,
      // 客户操作表单
      customerOperateForm: {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      },
      // 客户操作校验规则
      customerOperateRules: {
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
      // 客户列表
      customerList: undefined,
      // 客户列表总数
      customerListTotal: 0,
      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,
    };
  },
  mounted() {
    this.getCustomerList();
  },
  methods: {
    // 获取客户列表
    getCustomerList() {
      getCustomerList(this.customerQueryParams).then(response => {
        this.customerList = response.data.list;
        this.customerListTotal = response.data.total;
        this.loading = false;
      })
      getSyncStatusByOrderKey("CUSTOMER").then(response => {
        if(response.data.status == 0){
          this.statusName = "未同步";
        }else if(response.data.status == 1){
          this.statusName = "同步中";
        }else{
          this.statusName = "同步完成";
        }
        this.lastSyncTime = response.data.lastSyncTime;
      })
    },

    // 客户搜索事件
    handleCustomerQuery() {
      this.customerQueryParams.pageNum = 1;
      this.getCustomerList();
    },

    // 重置客户搜索表单
    resetCustomerQueryForm() {
      this.resetForm("customerQueryForm");
      this.getCustomerList();
    },

    // 添加客户
    handleAddCustomer() {
      this.resetCustomerOperateForm();
      this.customerOperateTitle = '添加客户';
      this.customerOperateDialogOpen = true;
    },

    // 重置客户操作表单
    resetCustomerOperateForm() {
      this.customerOperateForm = {
        id: undefined,
        code: undefined,
        name: undefined,
        remark: undefined
      }
      this.resetForm('customerOperateRef');
    },

    // 客户操作对话框确认按钮-添加或更新客户
    addOrUpdateCustomer() {
      this.$refs['customerOperateRef'].validate(valid => {
        if (valid) {
          if (this.customerOperateForm.id) {
            // 修改客户
            updateCustomer(this.customerOperateForm).then(response => {
              this.$modal.msgSuccess("修改客户成功");
              this.customerOperateDialogOpen = false;
              this.getCustomerList();
            })
          } else {
            // 添加客户
            addCustomer(this.customerOperateForm).then(response => {
              this.$modal.msgSuccess("添加客户成功");
              this.customerOperateDialogOpen = false;
              this.getCustomerList();
            })
          }
        }
      })
    },
    // 修改设备产能
    handleUpdateCustomer(row) {
      this.resetCustomerOperateForm();
      this.customerOperateForm = row;
      this.customerOperateTitle = '修改客户信息';
      this.customerOperateDialogOpen = true;
    },

    // 客户操作对话框取消按钮
    cancelAddOrUpdateCustomer() {
      this.resetCustomerOperateForm();
      this.customerOperateDialogOpen = false;
    },

    handleImport(){
      this.upload.title = "导入";
      this.upload.open = true;
    },
    /** 下载模板操作 */
    downloadTemplate() {
      downCustomerImportTemplate().then(response => {
        // this.$download.excel(response.msg)
        const blob = new Blob([response]);
        const a = document.createElement('a');
        //此处文件名称和文件后缀根据项目情况而定
        a.download = '客户信息导入模版.xlsx';
        a.style.display = 'none';
        a.href = URL.createObjectURL(blob);
        document.body.appendChild(a);
        a.click();
        URL.revokeObjectURL(a.href);
        document.body.removeChild(a);
        this.$modal.msgSuccess("下载成功");
      })
    },
    // 处理其他参数
    handleOtherParams(params) {
      const formData = new FormData()
      if (typeof params === 'object' && params) {
        Object.keys(params).forEach(k => {
          formData.append(k, params[k])
        })
      }
      return formData
    },
    // 执行导入订单
    uploadFile(ops) {
      this.$modal.loading("正在导入客户信息....");
      const _file = ops.file
      const formData = this.handleOtherParams({
        file: _file
      })
      importCustomer(formData).then(() => {
        this.$modal.msgSuccess("导入成功！");
      }).catch((err) => {
        throw err
      }).finally(() => {
        this.$modal.closeLoading();
        this.upload.open = false;
        this.getSaleOrderList();
      })
    },
  }
}
</script>

<style scoped>
.table-container {
  position: relative;
}
.table-tip {
  position: absolute;
  top: 20px; /* 调整这个值来改变提示信息的位置 */
  right: 10%;
  width: 20%; /* 减去左右可能的边距 */
  text-align: right;
  padding: 5px;
}
</style>
