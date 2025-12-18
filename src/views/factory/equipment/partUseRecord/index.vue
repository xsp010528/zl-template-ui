<template>
  <div class="app-container">
    <!-- 消耗单查询表单 -->
    <el-form :model="usePartRecordsQueryParams" ref="usePartRecordsQueryForm" :inline="true" key="1">
      <el-form-item label="备件编码" prop="partCode">
        <el-input
            v-model="usePartRecordsQueryParams.partCode"
            placeholder="请输入备件编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleUsePartRecordsQuery"
        />
      </el-form-item>
      <el-form-item label="备件名称" prop="partName">
        <el-input
            v-model="usePartRecordsQueryParams.partName"
            placeholder="请输入备件名称"
            clearable
            style="width: 190px"
            @keyup.enter="handleUsePartRecordsQuery"
        />
      </el-form-item>
<!--      <el-form-item label="设备" prop="equipmentId">-->
<!--        <el-select-->
<!--            v-model="usePartRecordsQueryParams.equipmentId"-->
<!--            placeholder="请选择设备"-->
<!--            clearable-->
<!--            filterable-->
<!--            style="width: 90%"-->
<!--        >-->
<!--          <el-option-->
<!--              v-for="item in equipmentSelect"-->
<!--              :key="item.id"-->
<!--              :label="item.code + ' [' + item.name + ']'"-->
<!--              :value="item.id"-->
<!--          />-->
<!--        </el-select>-->
<!--      </el-form-item>-->
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleUsePartRecordsQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetUsePartRecordsQueryForm">重置</el-button>
      </el-col>
    </el-row>


    <!-- 消耗单表格 -->
    <el-table v-loading="loading" :data="usePartRecordsList" stripe border>
      <el-table-column label="备件编码" align="center" key="partCode" prop="partCode"/>
      <el-table-column label="备件名称" align="center" key="partName" prop="partName"/>
      <el-table-column label="数量" align="center" key="useNum" prop="useNum"/>
      <el-table-column label="使用类型" align="center" key="useType" prop="useType">
        <template #default="scope">
          <el-tag
              v-if="scope.row.useType == 0"
              class="ml-2"
              effect="light"
              type="info">
            维修
          </el-tag>
          <el-tag
              v-else-if="scope.row.useType == 1"
              class="ml-2"
              effect="light"
              type="">
            保养
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
      <el-table-column label="更换时间" align="center" key="useName" prop="useName"/>
    </el-table>
    <pagination
        :total="usePartRecordsListTotal"
        v-model:page="usePartRecordsQueryParams.pageNum"
        v-model:limit="usePartRecordsQueryParams.pageSize"
        @pagination="getUsePartRecordsList"
    />


  </div>
</template>

<script>

import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {getUsePartRecordsList} from "@/api/factory/equipment-management/equipmentConsumables.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 消耗单查询参数
      usePartRecordsQueryParams: {
        pageNum: 1,
        pageSize: 10,
        partCode: undefined,
        partName: undefined,
      },
      // 消耗单列表
      usePartRecordsList: undefined,
      // 消耗单列表总数
      usePartRecordsListTotal: 0,
    };
  },
  mounted() {
    this.getUsePartRecordsList();
  },
  methods: {
    // 获取消耗单列表
    getUsePartRecordsList() {
      getUsePartRecordsList(this.usePartRecordsQueryParams).then(response => {
        this.usePartRecordsList = response.data.list;
        this.usePartRecordsListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 消耗单搜索事件
    handleUsePartRecordsQuery() {
      this.usePartRecordsQueryParams.pageNum = 1;
      this.getUsePartRecordsList();
    },

    // 重置消耗单搜索表单
    resetUsePartRecordsQueryForm() {
      this.resetForm("usePartRecordsQueryForm");
      this.getUsePartRecordsList();
    },



  }
}
</script>

