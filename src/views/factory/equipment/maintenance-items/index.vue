<template>
    <div class="app-container">

      <!-- 设备保养项查询表单 -->
      <el-form :model="maintenanceItemsQueryParams" ref="maintenanceItemsQueryForm" :inline="true" key="1">
        <el-form-item label="设备类别" prop="equipmentCategoryId">
          <el-select
              v-model="maintenanceItemsQueryParams.equipmentCategoryId"
              placeholder="请选择设备类别"
              clearable
              filterable
          >
            <el-option
                v-for="item in equipmentCategorySelect"
                :key="item.id"
                :label="item.code + ' [' + item.name + ']'"
                :value="item.id"
            />
          </el-select>
        </el-form-item>

      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleMaintenanceItemsQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetMaintenanceItemsQueryForm">重置</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddMaintenanceItems"
          >新增
          </el-button>
        </el-col>
      </el-row>

      <!-- 设备保养项表格 -->
      <el-table v-loading="loading" :data="maintenanceItemsList" stripe border>
        <el-table-column label="设备类别编码" align="center" key="equipmentCategoryCode" prop="equipmentCategoryCode"/>
        <el-table-column label="设备类别名称" align="center" key="equipmentCategoryName" prop="equipmentCategoryName"/>
        <el-table-column label="检测项" align="center" key="testItem" prop="testItem"/>
        <el-table-column label="检测内容" align="center" key="testContent" prop="testContent"/>
        <el-table-column label="检测周期（天）" align="center" key="testCycle" prop="testCycle"/>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewMaintenanceItems(scope.row)">
              查看详细
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleUpdateMaintenanceItems(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleDeleteMaintenanceItems(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="maintenanceItemsListTotal"
          v-model:page="maintenanceItemsQueryParams.pageNum"
          v-model:limit="maintenanceItemsQueryParams.pageSize"
          @pagination="getMaintenanceItemsList"
      />

      <!-- 设备保养项操作对话框 -->
      <el-dialog :title="maintenanceItemsOperateDialogTitle" v-model="maintenanceItemsOperateDialogOpen" width="1000px" append-to-body
                 draggable>
        <el-form ref="maintenanceItemsOperateRef" :model="maintenanceItemsOperateForm" :rules="maintenanceItemsOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="设备类别" prop="equipmentCategoryId">
                <el-select
                    v-model="maintenanceItemsOperateForm.equipmentCategoryId"
                    :disabled="maintenanceItemsOperateForm.id != null"
                    placeholder="请选择设备类别"
                    clearable
                    filterable
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in equipmentCategorySelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="检测周期（天）" prop="testCycle">
                <el-input-number v-model="maintenanceItemsOperateForm.testCycle" :step="1" style="width: 90%"></el-input-number>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="maintenanceItemsOperateForm.remark" style="width: 96%" type="textarea" placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">检测项</el-divider>
        <el-button
            type="primary"
            plain
            icon="Plus"
            style="margin-bottom: 20px"
            @click="handleAddItems"
        >新增
        </el-button>
        <el-table :data="maintenanceItemsOperateForm.maintenanceItemsList" fit stripe border>
          <el-table-column label="检测项" align="center" key="testItem" prop="testItem">
            <template #default="scope">
              <el-input v-model="scope.row.testItem" style="width: 90%" type="textarea" placeholder="请输入检测项"/>
            </template>
          </el-table-column>
          <el-table-column label="检测内容" align="center" key="testContent" prop="testContent">
            <template #default="scope">
              <el-input v-model="scope.row.testContent" style="width: 90%" type="textarea" placeholder="请输入内容"/>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleDeleteItems(scope.row)">
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateMaintenanceItems">取 消</el-button>
            <el-button type="primary" @click="addAndUpdateMaintenanceItems">确 定</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 查看设备保养项对话框 -->
      <el-dialog title="查看设备保养项" v-model="maintenanceItemsViewDialogOpen" width="1000px" append-to-body draggable>
        <el-form ref="maintenanceItemsViewRef" :model="maintenanceItemsViewForm" :rules="maintenanceItemsOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="设备类别" prop="equipmentCategoryId">
                <el-select
                    v-model="maintenanceItemsViewForm.equipmentCategoryId"
                    placeholder="请选择设备类别"
                    clearable
                    filterable
                    disabled
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in equipmentCategorySelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="检测周期（天）" prop="testCycle">
                <el-input-number disabled v-model="maintenanceItemsViewForm.testCycle" :step="1" style="width: 90%"></el-input-number>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input disabled v-model="maintenanceItemsViewForm.remark" style="width: 96%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
<!--        <el-divider content-position="center">工序</el-divider>-->
        <el-table :data="maintenanceItemsViewForm.maintenanceItemsList" fit stripe border>
          <el-table-column label="检测项" align="center" key="testItem" prop="testItem">
            <template #default="scope">
              <el-input disabled v-model="scope.row.testItem" style="width: 90%" type="textarea" placeholder="请输入检测项"/>
            </template>
          </el-table-column>
          <el-table-column label="检测内容" align="center" key="testContent" prop="testContent">
            <template #default="scope">
              <el-input disabled v-model="scope.row.testContent" style="width: 90%" type="textarea" placeholder="请输入内容"/>
            </template>
          </el-table-column>

        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewMaintenanceItems">取 消</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>

  <script>


  import {
    addMaintenanceItems, deleteMaintenanceItems,
    getMaintenanceItemsList, getMaintenanceItemsLists,
    updateMaintenanceItems
  } from "@/api/factory/equipment-management/maintenanceItems.js";
  import {getEquipmentCategorySelect} from "@/api/factory/equipment-management/equipmentCategory.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // 设备保养项查询参数
        maintenanceItemsQueryParams: {
          pageNum: 1,
          pageSize: 10,
          equipmentCategoryId: undefined
        },
        // 设备保养项列表
        maintenanceItemsList: undefined,
        // 设备保养项列表总数
        maintenanceItemsListTotal: 0,
        maintenanceItemsDetailList: [],
        // 设备保养项操作对话框打开标志
        maintenanceItemsOperateDialogOpen: false,
        maintenanceItemsOperateDialogTitle: undefined,
        // 设备保养项操作表单
        maintenanceItemsOperateForm: {
          id: undefined,
          equipmentCategoryId: undefined,
          testCycle: undefined,
          maintenanceItemsList: []
        },
        // 设备保养项操作校验规则
        maintenanceItemsOperateRules: {
          equipmentCategoryId: [
            {
              required: true,
              message: '设备类别不能为空',
              trigger: 'blur'
            }
          ],
          testCycle: [
            {
              required: true,
              message: '检测周期不能为空',
              trigger: 'blur'
            }
          ]
        },
        equipmentCategorySelect: [],
        maintenanceItemsViewDialogOpen: false,
        maintenanceItemsViewForm: {
          code: undefined,
          name: undefined,
          remark: undefined,
          maintenanceItemsList: []
        },
      };
    },
    mounted() {
      this.getMaintenanceItemsList();
      this.getEquipmentCategorySelect();
    },
    methods: {
      // 获取设备保养项列表
      getMaintenanceItemsList() {
        getMaintenanceItemsList(this.maintenanceItemsQueryParams).then(response => {
          this.maintenanceItemsList = response.data.list;
          this.maintenanceItemsListTotal = response.data.total;
          this.loading = false;
        })
      },

      getEquipmentCategorySelect(){
        getEquipmentCategorySelect().then(response => {
          this.equipmentCategorySelect = response.data;
        })
      },

      // 设备保养项搜索事件
      handleMaintenanceItemsQuery() {
        this.maintenanceItemsQueryParams.pageNum = 1;
        this.getMaintenanceItemsList();
      },

      // 重置设备保养项搜索表单
      resetMaintenanceItemsQueryForm() {
        this.resetForm("maintenanceItemsQueryForm");
        this.getMaintenanceItemsList();
      },

      // 重置设备保养项添加表单
      resetMaintenanceItemsOperateForm() {
        this.maintenanceItemsOperateForm = {
          id: undefined,
          equipmentCategoryId: undefined,
          testCycle: undefined,
          remark: undefined,
          maintenanceItemsList: []
        }
        this.resetForm('maintenanceItemsOperateRef');
      },

      // 重置设备保养项查看表单
      resetMaintenanceItemsViewForm() {
        this.maintenanceItemsViewForm = {
          id: undefined,
          equipmentCategoryId: undefined,
          testCycle: undefined,
          remark: undefined,
          maintenanceItemsList: []
        };
        this.resetForm('maintenanceItemsViewRef');
      },

      // 添加设备保养项按钮
      handleAddMaintenanceItems() {
        this.resetMaintenanceItemsOperateForm();
        this.maintenanceItemsOperateDialogOpen = true;
        this.maintenanceItemsOperateDialogTitle = '添加设备保养项'
      },

      // 修改设备保养项按钮
      handleUpdateMaintenanceItems(row) {
        this.resetMaintenanceItemsOperateForm();
        getMaintenanceItemsLists({equipmentCategoryId: row.equipmentCategoryId}).then(response => {
          let maintenanceItemsList = [];
          for (let i = 0; i < response.data.length; i++) {
            maintenanceItemsList.push({
              index: i,
              ...response.data[i]
            })
          }
          this.maintenanceItemsOperateForm = {
            id: row.id,
            equipmentCategoryId: row.equipmentCategoryId,
            testCycle: row.testCycle,
            remark: row.remark,
            maintenanceItemsList: maintenanceItemsList
          }
          this.maintenanceItemsOperateDialogOpen = true;
          this.maintenanceItemsOperateDialogTitle = '修改设备保养项'
        });
      },

      // 设备保养项操作对话框确认按钮-添加或更新设备保养项
      addAndUpdateMaintenanceItems() {
        this.$refs['maintenanceItemsOperateRef'].validate(valid => {
          if (valid) {
            if (this.maintenanceItemsOperateForm.id) {
              updateMaintenanceItems(this.maintenanceItemsOperateForm).then(response => {
                this.$modal.msgSuccess("修改设备保养项成功");
                this.maintenanceItemsOperateDialogOpen = false;
                this.getMaintenanceItemsList();
              })
            } else {
              // 添加设备保养项
              addMaintenanceItems(this.maintenanceItemsOperateForm).then(response => {
                this.$modal.msgSuccess("添加设备保养项成功");
                this.maintenanceItemsOperateDialogOpen = false;
                this.getMaintenanceItemsList();
              })
            }
          }
        })
      },

      // 设备保养项添加对话框取消按钮
      cancelAddAndUpdateMaintenanceItems() {
        this.resetMaintenanceItemsOperateForm();
        this.maintenanceItemsOperateDialogOpen = false;
      },

      // 添加工序
      handleAddItems() {
        this.maintenanceItemsOperateForm.maintenanceItemsList.push({
          index: this.maintenanceItemsOperateForm.maintenanceItemsList.length,
        })
      },

      // 移除设备保养项明细
      handleDeleteItems(row) {
        // delete this.maintenanceItemsOperateForm.maintenanceItemsList[row.index];
        this.maintenanceItemsOperateForm.maintenanceItemsList.splice(row.index, 1);
      },

      // 查看设备保养项按钮
      handleViewMaintenanceItems(row) {
        this.resetMaintenanceItemsViewForm();
        getMaintenanceItemsLists({equipmentCategoryId: row.equipmentCategoryId}).then(response => {
            this.maintenanceItemsViewForm = {
              equipmentCategoryId: row.equipmentCategoryId,
              testCycle: row.testCycle,
              remark: row.remark,
              maintenanceItemsList: response.data
            };
            this.maintenanceItemsViewDialogOpen = true;
        })
      },

      // 取消查看设备保养项
      cancelViewMaintenanceItems() {
        this.resetMaintenanceItemsViewForm();
        this.maintenanceItemsViewDialogOpen = false;
      },

      // 删除设备保养项
      handleDeleteMaintenanceItems(row) {
        this.$modal.confirm('是否确认删除该设备保养项？').then(function () {
          return deleteMaintenanceItems(row.id);
        }).then(() => {
          this.$modal.msgSuccess("删除设备保养项成功");
          this.getMaintenanceItemsList();
        })
      },

    }
  }
  </script>
