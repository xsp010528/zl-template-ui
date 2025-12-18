<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="68px">
      <el-form-item label="单位编码" prop="code">
        <el-input
          v-model="queryParams.code"
          placeholder="请输入单位编码"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="单位名称" prop="name">
        <el-input
          v-model="queryParams.name"
          placeholder="请输入单位名称"
          clearable
          @keyup.enter="handleQuery"
        />
      </el-form-item>
<!--      <el-form-item>-->
<!--        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>-->
<!--        <el-button icon="Refresh" @click="resetQuery">重置</el-button>-->
<!--      </el-form-item>-->
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetQuery">重置</el-button>
      </el-col>
        <el-col :span="8">
        <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </el-button>
      </el-col>
      <!--      <el-col :span="1.5">-->
<!--        <el-button-->
<!--          type="primary"-->
<!--          plain-->
<!--          icon="Plus"-->
<!--          @click="handleAdd"-->
<!--        >新增</el-button>-->
<!--      </el-col>-->
      <!-- <el-col :span="1.5">
        <el-button
          type="success"
          plain
          icon="Edit"
          :disabled="single"
          @click="handleUpdate"
          v-hasPermi="['menu:sys:basis:unitManagement:unitInformation:update']"
        >修改</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
          type="danger"
          plain
          icon="Delete"
          :disabled="multiple"
          @click="handleDelete"
          v-hasPermi="['menu:sys:basis:unitManagement:unitInformation:delete']"
        >删除</el-button>
      </el-col> -->
<!--      <el-col :span="1.5">-->
<!--        <el-button-->
<!--          type="warning"-->
<!--          plain-->
<!--          icon="Download"-->
<!--          @click="handleExport"-->
<!--          v-hasPermi="['unitManagement:unitInformation:export']"-->
<!--        >导出</el-button>-->
<!--      </el-col>-->
<!--      <right-toolbar v-model:showSearch="showSearch" @queryTable="getList"></right-toolbar>-->
    </el-row>


    <el-table v-loading="loading" :data="unitInformationList" @selection-change="handleSelectionChange">
      <!-- <el-table-column type="selection" width="55" align="center" /> -->
<!--      <el-table-column label="id" align="center" prop="id" />-->
      <el-table-column label="单位编码" align="center" prop="code" />
      <el-table-column label="单位名称" align="center" prop="name" />
<!--      <el-table-column label="中文名称" align="center" prop="nameCn" />-->
<!--      <el-table-column label="英文名称小写" align="center" prop="nameEnLowercase" />-->
<!--      <el-table-column label="英文名称大写" align="center" prop="nameEnUppercase" />-->
      <el-table-column label="备注" align="center" prop="remark" />
<!--      <el-table-column label="操作" align="center" class-name="small-padding fixed-width">-->
<!--        <template #default="scope">-->
<!--          <el-button link type="primary" icon="Edit" @click="handleUpdate(scope.row)">修改</el-button>-->
<!--          &lt;!&ndash; <el-button link type="primary" icon="Delete" @click="handleDelete(scope.row)" v-hasPermi="['menu:sys:basis:unitManagement:unitInformation:delete']">删除</el-button> &ndash;&gt;-->
<!--        </template>-->
<!--      </el-table-column>-->
    </el-table>
    
    <pagination
      v-show="total>0"
      :total="total"
      v-model:page="queryParams.pageNum"
      v-model:limit="queryParams.pageSize"
      @pagination="getList"
    />

    <!-- 添加或修改单位信息对话框 -->
    <el-dialog :title="title" v-model="open" width="600px" append-to-body>
      <el-form ref="unitInformationRef" :model="form" :rules="rules" label-width="100px">
        <el-form-item label="单位编码" prop="code" label-width="100px">
          <el-input :disabled="form.id != null" v-model="form.code" placeholder="请输入单位编码" />
        </el-form-item>
        <el-form-item label="单位名称" prop="name" label-width="100px">
          <el-input v-model="form.name" placeholder="请输入单位名称" />
        </el-form-item>
        <el-form-item label="中文名称" prop="nameCn" label-width="100px">
          <el-input v-model="form.nameCn" placeholder="请输入中文名称" />
        </el-form-item>
        <el-form-item label="英文名称小写" prop="nameEnLowercase" label-width="100px">
          <el-input v-model="form.nameEnLowercase" placeholder="请输入英文名称小写" />
        </el-form-item>
        <el-form-item label="英文名称大写" prop="nameEnUppercase" label-width="100px">
          <el-input v-model="form.nameEnUppercase" placeholder="请输入英文名称大写" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="primary" @click="submitForm">确 定</el-button>
          <el-button @click="cancel">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup name="UnitInformation">
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
import {
  addUnitInformation,
  delUnitInformation,
  listUnitInformation,
  updateUnitInformation
} from "@/api/factory/material/unit.js";

const { proxy } = getCurrentInstance();

const unitInformationList = ref([]);
const open = ref(false);
const loading = ref(true);
const showSearch = ref(true);
const ids = ref([]);
const single = ref(true);
const multiple = ref(true);
const total = ref(0);
const title = ref("");
const statusName = ref("");
const lastSyncTime = ref("");

const data = reactive({
  form: {},
  queryParams: {
    pageNum: 1,
    pageSize: 10,
    code: null,
    name: null,
  },
  rules: {
    code: [
      { required: true, message: "单位编码不能为空", trigger: "blur" }
    ],
    name: [
      { required: true, message: "单位名称不能为空", trigger: "blur" }
    ],
  }
});

const { queryParams, form, rules } = toRefs(data);

/** 查询单位信息列表 */
function getList() {
  loading.value = true;
  listUnitInformation(queryParams.value).then(response => {
    unitInformationList.value = response.data.list;
    total.value = response.data.total;
    loading.value = false;
  });
  getSyncStatusByOrderKey("UNIT").then(response => {
    if(response.data.status == 0){
      statusName.value = "未同步";
    }else if(response.data.status == 1){
      statusName.value = "同步中";
    }else{
      statusName.value = "同步完成";
    }
    lastSyncTime.value = response.data.lastSyncTime;
  })
}

// 取消按钮
function cancel() {
  open.value = false;
  reset();
}

// 表单重置
function reset() {
  form.value = {
    id: null,
    code: null,
    name: null,
    nameCn: null,
    nameEnLowercase: null,
    nameEnUppercase: null,
    remark: null,
    createTime: null,
    updateTime: null,
    createBy: null,
    updateBy: null
  };
  proxy.resetForm("unitInformationRef");
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value.pageNum = 1;
  getList();
}

/** 重置按钮操作 */
function resetQuery() {
  proxy.resetForm("queryRef");
  handleQuery();
}

// 多选框选中数据
function handleSelectionChange(selection) {
  ids.value = selection.map(item => item.id);
  single.value = selection.length != 1;
  multiple.value = !selection.length;
}

/** 新增按钮操作 */
function handleAdd() {
  reset();
  open.value = true;
  title.value = "添加单位信息";
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset();
  // const _id = row.id || ids.value
  // getUnitInformation(row.id).then(response => {
    form.value = row;
    open.value = true;
    title.value = "修改单位信息";
  // });
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["unitInformationRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateUnitInformation(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addUnitInformation(form.value).then(response => {
          proxy.$modal.msgSuccess("新增成功");
          open.value = false;
          getList();
        });
      }
    }
  });
}

/** 删除按钮操作 */
function handleDelete(row) {
  const _ids = row.id || ids.value;
  proxy.$modal.confirm('是否确认删除单位信息编号为"' + _ids + '"的数据项？').then(function() {
    return delUnitInformation(_ids);
  }).then(() => {
    getList();
    proxy.$modal.msgSuccess("删除成功");
  }).catch(() => {});
}

/** 导出按钮操作 */
function handleExport() {
  proxy.download('unitManagement/unitInformation/export', {
    ...queryParams.value
  }, `unitInformation_${new Date().getTime()}.xlsx`)
}

getList();
</script>
