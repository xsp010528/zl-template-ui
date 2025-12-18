<template>
  <div class="app-container">
    <!-- 设备维修查询表单 -->
    <el-form :model="equipmentRepairQueryParams" ref="equipmentRepairQueryForm" :inline="true" key="1">
      <el-form-item label="维修单编码" prop="code">
        <el-input
            v-model="equipmentRepairQueryParams.code"
            placeholder="请输入维修单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleEquipmentRepairQuery"
        />
      </el-form-item>
      <el-form-item label="设备" prop="equipmentId">
        <el-select
            v-model="equipmentRepairQueryParams.equipmentId"
            placeholder="请选择设备"
            clearable
            filterable
            style="width: 90%"
        >
          <el-option
              v-for="item in equipmentSelect"
              :key="item.id"
              :label="item.code + ' [' + item.name + ']'"
              :value="item.id"
          />
        </el-select>
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Search" @click="handleEquipmentRepairQuery">搜索</el-button>
        <el-button plain type="primary" icon="Refresh" @click="resetEquipmentRepairQueryForm">重置</el-button>
      </el-col>
    </el-row>


    <!-- 设备维修表格 -->
    <el-table v-loading="loading" :data="equipmentRepairList" stripe border>
      <el-table-column label="维修单" align="center" key="code" prop="code"/>
      <el-table-column label="设备编码" align="center" key="equipmentCode" prop="equipmentCode"/>
      <el-table-column label="设备名称" align="center" key="equipmentName" prop="equipmentName"/>
      <el-table-column label="故障类型" align="center" key="faultType" prop="faultType">
        <template #default="scope">
          <el-tag
              v-if="scope.row.faultType == 0"
              class="ml-2"
              effect="light"
              type="info">
            其他故障
          </el-tag>
          <el-tag
              v-else-if="scope.row.faultType == 1"
              class="ml-2"
              effect="light"
              type="">
            机械故障
          </el-tag>
          <el-tag
              v-else-if="scope.row.faultType == 2"
              class="ml-2"
              effect="light"
              type="success">
            电气故障
          </el-tag>
          <el-tag
              v-else-if="scope.row.faultType == 3"
              class="ml-2"
              effect="light"
              type="success">
            传输故障
          </el-tag>
          <el-tag
              v-else-if="scope.row.faultType == 4"
              class="ml-2"
              effect="light"
              type="">
            机械故障
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="故障描述" align="center" key="faultDescription" prop="faultDescription"/>
      <el-table-column label="报修人" align="center" key="userName" prop="userName"/>
      <el-table-column label="报修时间" align="center" key="subtime" prop="subtime"/>
      <el-table-column label="故障原因（维修）" align="center" key="faultReason" prop="faultReason"/>
      <el-table-column label="维修方案" align="center" key="faultHandle" prop="faultHandle"/>
      <el-table-column label="开始时间" align="center" key="startTime" prop="startTime"/>
      <el-table-column label="完成时间" align="center" key="endTime" prop="endTime"/>
      <el-table-column label="维修人" align="center" key="repairUserName" prop="repairUserName"/>
      <el-table-column label="状态" align="center" key="status" prop="status">
        <template #default="scope">
          <el-tag
              v-if="scope.row.status == 0"
              class="ml-2"
              effect="light"
              type="info">
            未处理
          </el-tag>
          <el-tag
              v-else-if="scope.row.status == 1"
              class="ml-2"
              effect="light"
              type="">
            维修中
          </el-tag>
          <el-tag
              v-else-if="scope.row.status == 2"
              class="ml-2"
              effect="light"
              type="success">
            已处理
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="equipmentRepairListTotal"
        v-model:page="equipmentRepairQueryParams.pageNum"
        v-model:limit="equipmentRepairQueryParams.pageSize"
        @pagination="getEquipmentRepairList"
    />


  </div>
</template>

<script>

import {getEquipmentSelect} from "@/api/factory/equipment-management/equipment.js";
import {getEquipmentRepairList} from "@/api/factory/equipment-management/equipmentRepair.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 设备维修查询参数
      equipmentRepairQueryParams: {
        pageNum: 1,
        pageSize: 10,
        code: undefined,
        equipmentId: undefined,
      },
      // 设备维修列表
      equipmentRepairList: undefined,
      // 设备维修列表总数
      equipmentRepairListTotal: 0,
      equipmentSelect: undefined,
    };
  },
  mounted() {
    this.getEquipmentRepairList();
    this.getEquipmentSelect();
  },
  methods: {
    // 获取设备维修列表
    getEquipmentRepairList() {
      getEquipmentRepairList(this.equipmentRepairQueryParams).then(response => {
        this.equipmentRepairList = response.data.list;
        this.equipmentRepairListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 设备维修搜索事件
    handleEquipmentRepairQuery() {
      this.equipmentRepairQueryParams.pageNum = 1;
      this.getEquipmentRepairList();
    },

    // 重置设备维修搜索表单
    resetEquipmentRepairQueryForm() {
      this.resetForm("equipmentRepairQueryForm");
      this.getEquipmentRepairList();
    },

    getEquipmentSelect(){
      getEquipmentSelect().then((response) => {
        this.equipmentSelect = response.data;
      })
    }

  }
}
</script>

