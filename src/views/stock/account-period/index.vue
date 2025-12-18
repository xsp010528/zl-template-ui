<template>
  <div class="app-container">

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="16">
        <el-button plain type="primary" icon="Refresh" @click="getAccountPeriodList">刷新</el-button>
        <el-button plain type="primary" icon="Check" @click="closeAccountPeriod">账期完结</el-button>
      </el-col>
    </el-row>


    <!-- 表格 -->
    <el-table v-loading="loading" :data="viewList" stripe border>
      <el-table-column label="账期年月" align="center" key="accountTime" prop="accountTime"/>
      <el-table-column label="账期完结时间" align="center" key="closeTime" prop="closeTime"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
    </el-table>
    <pagination
        :total="viewListTotal"
        v-model:page="viewQueryParams.pageNum"
        v-model:limit="viewQueryParams.pageSize"
        @pagination="getAccountPeriodList"
    />

  </div>
</template>

<script>
import {closeAccountPeriod, getAccountPeriodList} from "@/api/stock/account-period.js";

export default {
  data() {
    return {
      // 遮罩层
      loading: true,
      // 总条数
      total: 0,
      // 查询参数
      viewQueryParams: {
        pageNum: 1,
        pageSize: 10
      },
      // 列表
      viewList: undefined,
      // 列表总数
      viewListTotal: 0,
    };
  },
  mounted() {
    this.getAccountPeriodList();
  },
  methods: {
    // 获取列表
    getAccountPeriodList() {
      getAccountPeriodList(this.viewQueryParams).then(response => {
        this.viewList = response.data.list;
        this.viewListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 账期完结
    async closeAccountPeriod() {
      try {
        let result = await this.$modal.confirm('是否确认账期完结？');
        if (result === 'confirm') {
          closeAccountPeriod().then(response => {
            this.$modal.msgSuccess("账期完结成功！");
            this.getAccountPeriodList();
          })
        }
      } catch (e) {
        console.log(e)
      }
    }

  }
}
</script>

