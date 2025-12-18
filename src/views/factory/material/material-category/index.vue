<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryRef" :inline="true" v-show="showSearch" label-width="110px">
      <el-form-item label="存货类别编码" prop="code">
        <el-input
            v-model="queryParams.code"
            placeholder="请输入存货类别编码"
            clearable
            @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="存货类别名称" prop="name">
        <el-input
            v-model="queryParams.name"
            placeholder="请输入存货类别名称"
            clearable
            @keyup.enter="handleQuery"
        />
      </el-form-item>
<!--      <el-form-item>-->
<!--        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>-->
<!--        <el-button icon="Refresh" @click="resetQuery">重置</el-button>-->
<!--      </el-form-item>-->
    </el-form>

    <!-- 表格操作按钮 -->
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
    </el-row>

    <el-table v-loading="loading" :data="MaterialCategoryList" @selection-change="handleSelectionChange">
      <!-- <el-table-column type="selection" width="55" align="center" /> -->
      <!--      <el-table-column label="id" align="center" prop="id" />-->
      <el-table-column label="存货类别编码" align="center" prop="code" />
      <el-table-column label="存货类别名称" align="center" prop="name" />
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

    <!-- 添加或修改存货类别信息对话框 -->
    <el-dialog :title="title" v-model="open" width="600px" append-to-body>
      <el-form ref="MaterialCategoryRef" :model="form" :rules="rules" label-width="140px">
        <el-form-item label="存货类别编码" prop="code" label-width="140px">
          <el-input :disabled="form.id != null" v-model="form.code" placeholder="请输入存货类别编码" />
        </el-form-item>
        <el-form-item label="存货类别名称" prop="name" label-width="140px">
          <el-input v-model="form.name" placeholder="请输入存货类别名称" />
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

<script setup name="MaterialCategory">


import {getCurrentInstance, reactive, ref, toRefs} from "vue";
import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
import {
  addMaterialCategory,
  listMaterialCategory,
  updateMaterialCategory
} from "@/api/factory/material/materialCategory.js";
import {delUnitInformation} from "@/api/factory/material/unit.js";

const { proxy } = getCurrentInstance();

const MaterialCategoryList = ref([]);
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
      { required: true, message: "存货类别编码不能为空", trigger: "blur" }
    ],
    name: [
      { required: true, message: "存货类别名称不能为空", trigger: "blur" }
    ],
  }
});

const { queryParams, form, rules } = toRefs(data);

/** 查询存货类别信息列表 */
function getList() {
  loading.value = true;
  listMaterialCategory(queryParams.value).then(response => {
    MaterialCategoryList.value = response.data.list;
    total.value = response.data.total;
    loading.value = false;
  });
  getSyncStatusByOrderKey("MATERIAL_CATEGORY").then(response => {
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
  getList();
}

// 表单重置
function reset() {
  form.value = {
    id: null,
    code: null,
    name: null,
    remark: null,
    createTime: null,
    updateTime: null,
    createBy: null,
    updateBy: null
  };
  proxy.resetForm("MaterialCategoryRef");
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
  single.value = selection.length !== 1;
  multiple.value = !selection.length;
}

/** 新增按钮操作 */
function handleAdd() {
  reset();
  open.value = true;
  title.value = "添加存货类别信息";
}

/** 修改按钮操作 */
function handleUpdate(row) {
  reset();
  // const _id = row.id || ids.value
  // getUnitInformation(row.id).then(response => {
  form.value = row;
  open.value = true;
  title.value = "修改存货类别信息";
  // });
}

/** 提交按钮 */
function submitForm() {
  proxy.$refs["MaterialCategoryRef"].validate(valid => {
    if (valid) {
      if (form.value.id != null) {
        updateMaterialCategory(form.value).then(response => {
          proxy.$modal.msgSuccess("修改成功");
          open.value = false;
          getList();
        });
      } else {
        addMaterialCategory(form.value).then(response => {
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
  proxy.$modal.confirm('是否确认删除存货类别信息编号为"' + _ids + '"的数据项？').then(function() {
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
