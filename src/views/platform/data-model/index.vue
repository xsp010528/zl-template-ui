<template>
  <div class="app-container">

    <!-- 数据库表查询表单 -->
    <el-form :model="tableQueryParams" ref="tableQueryForm" :inline="true" key="1">
      <el-form-item label="表名" prop="tableName">
        <el-input
            v-model="tableQueryParams.tableName"
            placeholder="请输入数据库表名"
            clearable
            style="width: 190px"
            @keyup.enter="handleTableQuery"
        />
      </el-form-item>
      <el-form-item label="描述" prop="tableComment">
        <el-input
            v-model="tableQueryParams.tableComment"
            placeholder="请输入数据库表描述"
            clearable
            style="width: 190px"
            @keyup.enter="handleTableQuery"
        />
      </el-form-item>
    </el-form>

    <!-- 表格操作按钮 -->
    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Search" @click="handleTableQuery">搜索</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Refresh" @click="resetTableQueryForm">重置</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddTable"
        >新增
        </el-button>
      </el-col>
    </el-row>

    <!-- 数据库表表格 -->
    <el-table v-loading="loading" :data="tableList" stripe border>
      <el-table-column label="表名" align="center" key="tableName" prop="tableName"/>
      <el-table-column label="描述" align="center" key="tableComment" prop="tableComment"/>
      <el-table-column label="引擎" align="center" key="engine" prop="engine"/>
      <el-table-column label="排序规则" align="center" key="tableCollation" prop="tableCollation"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="更新时间" align="center" key="updateTime" prop="updateTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-link
              type="primary"
              @click="handleViewTable(scope.row)">
            查看
          </el-link>
          <el-link
              type="primary"
              @click="handleUpdateTable(scope.row)">
            修改
          </el-link>
          <el-link
              type="primary"
              @click="handleDeleteTable(scope.row)">
            删除
          </el-link>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="tableListTotal"
        v-model:page="tableQueryParams.pageNum"
        v-model:limit="tableQueryParams.pageSize"
        @pagination="getTableList"
    />

    <!-- 添加数据库表对话框 -->
    <el-dialog title="添加表" v-model="tableAddDialogOpen" width="1500px" append-to-body draggable>
      <el-form ref="tableAddRef" :model="tableAddForm" :rules="tableAddRules" label-width="80px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="表名" prop="tableName">
              <el-input v-model="tableAddForm.tableName" style="width: 90%"
                        placeholder="请输入数据库表名"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="描述" prop="tableComment">
              <el-input v-model="tableAddForm.tableComment" style="width: 90%" placeholder="请输入数据库表描述"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="引擎" prop="engine">
              <el-input disabled v-model="tableAddForm.engine" style="width: 90%"
                        placeholder="请输入数据库表引擎"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="排序规则" prop="tableCollation">
              <el-input disabled v-model="tableAddForm.tableCollation" style="width: 90%"
                        placeholder="请输入数据库表排序规则"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-divider content-position="center">列 自动添加ID、CREATE_TIME、UPDATE_TIME</el-divider>
      <el-button
          type="primary"
          plain
          icon="Plus"
          style="margin-bottom: 20px"
          @click="handleAddTableColumn"
      >新增
      </el-button>
      <el-table :data="tableAddForm.columnList" fit stripe border>
        <el-table-column label="列名" align="center" key="columnName" prop="columnName">
          <template #default="scope">
            <el-input v-model="scope.row.columnName" placeholder="请输入列名" style="width: 90%"/>
          </template>
        </el-table-column>
        <el-table-column label="描述" align="center" key="columnComment" prop="columnComment">
          <template #default="scope">
            <el-input v-model="scope.row.columnComment" placeholder="请输入列描述" style="width: 90%"/>
          </template>
        </el-table-column>
        <el-table-column label="类型" align="center" key="columnType" prop="columnType" width="180px">
          <template #default="scope">
            <el-select
                v-model="scope.row.columnType"
                placeholder="请选择列类型"
                style="width: 150px"
            >
              <el-option
                  key="bigint"
                  label="bigint"
                  value="bigint"
              />
              <el-option
                  key="varchar(255)"
                  label="varchar(255)"
                  value="varchar(255)"
              />
              <el-option
                  key="tinyint"
                  label="tinyint"
                  value="tinyint"
              />
              <el-option
                  key="int"
                  label="int"
                  value="int"
              />
              <el-option
                  key="datetime"
                  label="datetime"
                  value="datetime"
              />
              <el-option
                  key="decimal(20, 4)"
                  label="decimal(20, 4)"
                  value="decimal(20, 4)"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="可空" align="center" key="isNullable" prop="isNullable" width="150px">
          <template #default="scope">
            <el-select
                v-model="scope.row.isNullable"
                placeholder="列是否可空"
                style="width: 120px"
            >
              <el-option
                  key="null"
                  label="是"
                  value="null"
              />
              <el-option
                  key="not null"
                  label="否"
                  value="not null"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="默认值" align="center" key="default" prop="default" width="160px">
          <template #default="scope">
            <el-input v-model="scope.row.default" placeholder="请输入列默认值" style="width: 130px"/>
          </template>
        </el-table-column>
        <el-table-column label="索引" align="center" key="indexType" prop="indexType" width="160px">
          <template #default="scope">
            <el-select
                v-model="scope.row.indexType"
                placeholder="选择索引类型"
                style="width: 130px"
            >
              <el-option
                  key="0"
                  label="无"
                  value="0"
              />
              <el-option
                  key="1"
                  label="唯一"
                  value="1"
              />
              <el-option
                  key="2"
                  label="普通"
                  value="2"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleDeleteTableColumn(scope.row)">
              移除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelAddTable">取 消</el-button>
          <el-button type="primary" @click="commitAddTable">确 定</el-button>
        </div>
      </template>
    </el-dialog>

    <!-- 查看数据库表对话框 -->
    <el-dialog title="查看表" v-model="tableViewDialogOpen" width="1000px" append-to-body draggable>
      <!-- 数据库表表格 -->
      <el-table v-loading="tableViewLoading" :data="tableColumnList" stripe border>
        <el-table-column label="列名" align="center" key="columnName" prop="columnName"/>
        <el-table-column label="描述" align="center" key="columnComment" prop="columnComment"/>
        <el-table-column label="类型" align="center" key="columnType" prop="columnType"/>
        <el-table-column label="可空" align="center" key="isNullable" prop="isNullable">
          <template #default="scope">
            <el-tag
                v-if="scope.row.isNullable === 'YES'"
                class="ml-2"
                effect="light"
                type="success">
              可空
            </el-tag>
            <el-tag
                v-else-if="scope.row.isNullable === 'NO'"
                class="ml-2"
                effect="light"
                type="danger">
              非空
            </el-tag>
            <el-tag
                v-else
                class="ml-2"
                effect="plain"
                type="info">
              {{ scope.row.isNullable }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="键" align="center" key="columnKey" prop="columnKey">
          <template #default="scope">
            <el-tag
                v-if="scope.row.columnKey === 'PRI'"
                class="ml-2"
                effect="light"
                type="success">
              主键
            </el-tag>
            <el-tag
                v-else-if="scope.row.columnKey === 'UNI'"
                class="ml-2"
                effect="light"
                type="warning">
              唯一索引
            </el-tag>
            <el-tag
                v-else-if="scope.row.columnKey === 'MUL'"
                class="ml-2"
                effect="light">
              普通索引
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="自增" align="center" key="extra" prop="extra">
          <template #default="scope">
            <el-tag
                v-if="scope.row.extra === 'auto_increment'"
                class="ml-2"
                effect="light"
                type="success">
              自增
            </el-tag>
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelViewTable">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getTableList,
  addTable,
  updateTable,
  deleteTable,
  getTableColumnList
} from '@/api/platform/data-model.js';

export default {
  data() {
    return {
      loading: true,
      tableQueryParams: {
        pageNum: 1,
        pageSize: undefined,
        tableComment: undefined
      },
      tableList: undefined,
      tableListTotal: 0,
      tableAddDialogOpen: false,
      tableAddForm: {
        tableName: undefined,
        tableComment: undefined,
        engine: 'InnoDB',
        tableCollation: 'utf8mb4_unicode_ci',
        columnList: []
      },
      tableAddRules: {
        tableName: [
          {
            required: true,
            message: '数据库表名不能为空',
            trigger: 'blur'
          }
        ],
        tableComment: [
          {
            required: true,
            message: '数据库表描述不能为空',
            trigger: 'blur'
          }
        ]
      },
      tableViewDialogOpen: false,
      tableViewLoading: true,
      tableColumnList: []
    };
  },
  mounted() {
    this.getTableList();
  },
  methods: {
    // 获取数据库表列表
    getTableList() {
      getTableList(this.tableQueryParams).then(response => {
        this.tableList = response.data.list;
        this.tableListTotal = response.data.total;
        this.loading = false;
      })
    },

    // 数据库表搜索事件
    handleTableQuery() {
      this.tableQueryParams.pageNum = 1;
      this.getTableList();
    },

    // 重置数据库表搜索表单
    resetTableQueryForm() {
      this.resetForm("tableQueryForm");
      this.getTableList();
    },

    // 重置数据库表操作表单
    resetTableAddForm() {
      this.tableAddForm = {
        tableName: undefined,
        tableComment: undefined,
        engine: 'InnoDB',
        tableCollation: 'utf8mb4_unicode_ci',
        columnList: []
      }
      this.resetForm('tableAddRef');
    },

    // 添加数据库表按钮
    handleAddTable() {
      this.resetTableAddForm();
      this.tableAddDialogOpen = true;
    },

    // 查看数据库表按钮
    handleViewTable(row) {
      getTableColumnList({tableName: row.tableName}).then(response => {
        this.tableViewLoading = false;
        this.tableColumnList = response.data;
        this.tableViewDialogOpen = true;
      })
    },

    // 取消查看数据库表
    cancelViewTable() {
      this.tableViewDialogOpen = false;
    },

    // 修改数据库表按钮
    handleUpdateTable(row) {
      this.tableOperateTitle = '修改数据库表';
      this.tableOperateForm = row;
      this.tableOperateDialogOpen = true;
    },

    // 删除数据库表按钮
    handleDeleteTable(row) {
      this.$modal.confirm('是否确认删除该数据库表？').then(function () {
        return deleteTable({tableName: row.tableName});
      }).then(() => {
        this.$modal.msgSuccess("删除数据库表成功");
        this.getTableList();
      })
    },

    // 添加数据库表
    commitAddTable() {
      this.$refs['tableAddRef'].validate(valid => {
        if (valid) {
          addTable(this.tableAddForm).then(response => {
            this.$modal.msgSuccess("添加数据库表成功");
            this.tableAddDialogOpen = false;
            this.getTableList();
          })
        }
      })
    },

    // 数据库表操作对话框取消按钮
    cancelAddTable() {
      this.resetTableAddForm();
      this.tableAddDialogOpen = false;
    },

    // 添加列
    handleAddTableColumn() {
      this.tableAddForm.columnList.push({
        index: this.tableAddForm.columnList.length,
        isNullable: "null",
        indexType: "0"
      })
    },

    // 移除列
    handleDeleteTableColumn(row) {
      this.tableAddForm.columnList.splice(row.index, 1);
    }
  }
}
</script>
<style scoped>
.el-link {
  margin-right: 8px;
}
</style>
