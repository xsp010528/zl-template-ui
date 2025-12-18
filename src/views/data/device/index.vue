<template>
  <div class="app-container">
    <!-- 设备查询表单 -->
    <el-form :model="deviceQueryParams" ref="deviceQueryForm" :inline="true" key="1">
      <el-form-item label="设备编码" prop="serial">
        <el-input
            v-model="deviceQueryParams.serial"
            placeholder="请输入设备编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleDeviceQuery"
        />
      </el-form-item>
      <el-form-item label="设备名称" prop="name">
        <el-input
            v-model="deviceQueryParams.name"
            placeholder="请输入设备名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleDeviceQuery"
        />
      </el-form-item>
      <el-form-item label="机台编码" prop="equipmentId">
        <el-input
            v-model="deviceQueryParams.equipmentId"
            placeholder="请输入机台编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleDeviceQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleDeviceQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetDeviceQueryForm">重置</el-button>
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddDevice"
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
        <el-button plain type="text" style="float: right;">同步状态：{{ statusName }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{ lastSyncTime }} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
    </el-row>


    <!-- 设备表格 -->
    <el-table v-loading="loading" :data="deviceList" stripe border>
      <el-table-column label="设备ID" align="center" key="id" prop="id"/>
      <el-table-column label="设备编码" align="center" key="serial" prop="serial"/>
      <el-table-column label="设备名称" align="center" key="name" prop="name"/>
      <el-table-column label="机台编码" align="center" key="equipmentId" prop="equipmentId"/>
      <el-table-column label="机台名称" align="center" key="equipmentName" prop="equipmentName"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateDevice(scope.row)"
          >
            关联
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="deviceListTotal"
        v-model:page="deviceQueryParams.pageNum"
        v-model:limit="deviceQueryParams.pageSize"
        @pagination="getDeviceList"
    />

    <!-- 添加或修改对话框 -->
    <el-dialog :title="deviceOperateTitle" v-model="deviceOperateDialogOpen" width="600px"
               append-to-body draggable>
      <el-form ref="deviceOperateRef" :model="deviceOperateForm"
               :rules="deviceOperateRules" label-width="100px">

        <el-form-item label="设备编码" prop="serial" label-width="100px">
          <el-input :disabled="deviceOperateForm.id != null" v-model="deviceOperateForm.serial"
                    placeholder="请输入设备编码"/>
        </el-form-item>
        <el-form-item label="设备名称" prop="name" label-width="100px">
          <el-input v-model="deviceOperateForm.name" placeholder="请输入设备名称"/>
        </el-form-item>
        <el-form-item label="关联机台" prop="equipmentName">
          <el-select
              v-model="deviceOperateForm.equipmentName"
              placeholder="请选择机台名称"
              style="width: 100%"
              :popper-append-to-body="false"
          >
            <el-option
                v-for="item in equipmentCodes"
                :key="item.name"
                :label="item.name"
                :value="item.name"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="deviceOperateForm.remark" style="width: 90%" type="textarea"
                    placeholder="请输入内容"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddOrUpdateDevice">取 消</el-button>
          <el-button type="primary" @click="addOrUpdateDevice">确 定</el-button>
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
  getDeviceList, updateDevice, addDevice, downDeviceImportTemplate, importDevice, getEquipmentCodes
} from "@/api/data/device.js";
import {getToken} from "@/utils/auth";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 设备查询参数
      deviceQueryParams: {
        pageNum: 1,
        pageSize: 10,
        serial: undefined,
        equipmentId: undefined,
        name: undefined,
      },
      // 下拉框值
      selectedValue: undefined,
      // 机台编码
      equipmentCodes: [],
      upload: {
        // 是否显示弹出层（用户导入）
        open: false,
        // 弹出层标题（用户导入）
        title: '',
        // 是否禁用上传
        isUploading: false,
        // 是否更新已经存在的设备数据
        updateSupport: 0,
        // 设置上传的请求头部
        headers: {Authorization: 'Bearer ' + getToken()},
      },
      // 设备操作
      deviceOperateTitle: undefined,
      // 设备操作对话框打开标志
      deviceOperateDialogOpen: false,
      // 设备操作表单
      deviceOperateForm: {
        id: undefined,
        serial: undefined,
        name: undefined,
        equipmentId: undefined,
        equipmentName: undefined,


        state: 0,

        remark: undefined
      },
      // 设备操作校验规则
      deviceOperateRules: {
        serial: [
          {
            required: true,
            message: '设备编码不能为空',
            trigger: 'blur'
          }
        ],
        equipmentName: [
          {
            required: true,
            message: '机台编码不能为空',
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
      // 设备列表
      deviceList: undefined,
      // 设备列表总数
      deviceListTotal: 0,
      //同步状态
      statusName: undefined,
      //同步时间
      lastSyncTime: undefined,
    };
  },
  mounted() {
    this.getDeviceList();
    this.getEquipmentCodes();
  },
  methods: {
    // 获取设备列表
    getDeviceList() {
      getDeviceList(this.deviceQueryParams).then(response => {
        this.deviceList = response.data.list;
        this.deviceListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 获取机台编码
    getEquipmentCodes() {
      getEquipmentCodes().then(response => {
        this.equipmentCodes = response.data.sort((a, b) => {
          // 1. 拆分名称中的文本和数字部分
          const regex = /(\D+)(\d+)/;
          const aMatch = a.name.match(regex);
          const bMatch = b.name.match(regex);

          // 2. 处理可能存在的格式错误（如无数字的情况）
          const aText = aMatch ? aMatch[1] : a.name;
          const aNum = aMatch ? parseInt(aMatch[2]) : 0;
          const bText = bMatch ? bMatch[1] : b.name;
          const bNum = bMatch ? parseInt(bMatch[2]) : 0;

          // 3. 优先按文本部分排序，若相同则按数字部分排序
          if (aText === bText) {
            return aNum - bNum; // 同组按数字升序
          } else {
            return aText.localeCompare(bText, 'zh'); // 中文名称排序
          }
        });
      });
    },

  // 设备搜索事件
  handleDeviceQuery() {
    this.deviceQueryParams.pageNum = 1;
    this.getDeviceList();
  },

  // 重置设备搜索表单
  resetDeviceQueryForm() {
    this.resetForm("deviceQueryForm");
    this.getDeviceList();
  },

  // 添加设备
  handleAddDevice() {
    this.resetDeviceOperateForm();
    this.deviceOperateTitle = '添加设备';
    this.deviceOperateDialogOpen = true;
  },

  // 重置设备操作表单
  resetDeviceOperateForm() {
    this.deviceOperateForm = {
      id: undefined,

      // code: undefined,
      // name: undefined,
      serial: undefined,
      equipmentId: undefined,
      code: undefined,
      name: undefined,

      remark: undefined
    }
    this.resetForm('deviceOperateRef');
  },
  // 设备操作对话框确认按钮-添加或更新设备
  addOrUpdateDevice() {
    this.$refs['deviceOperateRef'].validate(valid => {
      if (valid) {
        if (this.deviceOperateForm.id) {
          // 修改设备
          updateDevice(this.deviceOperateForm).then(response => {
            this.$modal.msgSuccess("修改设备成功");
            this.deviceOperateDialogOpen = false;
            this.getDeviceList();
          })
        } else {
          // 添加设备
          addDevice(this.deviceOperateForm).then(response => {
            this.$modal.msgSuccess("添加设备成功");
            this.deviceOperateDialogOpen = false;
            this.getDeviceList();
          })
        }
      }
    })
  },
  // 修改设备信息
  handleUpdateDevice(row) {
    this.resetDeviceOperateForm();
    this.deviceOperateForm = row;
    this.deviceOperateTitle = '修改设备信息';
    this.deviceOperateDialogOpen = true;
  },

  // 设备操作对话框取消按钮
  cancelAddOrUpdateDevice() {
    this.resetDeviceOperateForm();
    this.deviceOperateDialogOpen = false;
  },

  handleImport() {
    this.upload.title = "导入";
    this.upload.open = true;
  },
  /** 下载模板操作 */
  downloadTemplate() {
    downDeviceImportTemplate().then(response => {
      // this.$download.excel(response.msg)
      const blob = new Blob([response]);
      const a = document.createElement('a');
      //此处文件名称和文件后缀根据项目情况而定
      a.download = '设备信息导入模版.xlsx';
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
    this.$modal.loading("正在导入设备信息....");
    const _file = ops.file
    const formData = this.handleOtherParams({
      file: _file
    })
    importDevice(formData).then(() => {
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
