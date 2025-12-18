<template>
    <div class="app-container">

      <!-- BOM查询表单 -->
      <el-form :model="bomQueryParams" ref="bomQueryForm" :inline="true" key="1">
        <el-form-item label="BOM编码" prop="code">
          <el-input
              v-model="bomQueryParams.code"
              placeholder="请输入BOM编码"
              clearable
              style="width: 190px"
              @keyup.enter="handleBomQuery"
          />
        </el-form-item>
        <el-form-item label="产品" prop="materialId">
          <el-select-v2
              v-model="bomQueryParams.materialId"
              filterable
              :options="materialSelect"
              style="width: 400px"
              clearable
              placeholder="请选择产品">
          </el-select-v2>
        </el-form-item>
        <el-form-item label="bom类别" prop="bomCategoryId">
          <el-select
              v-model="bomQueryParams.bomCategoryId"
              placeholder="请选择BOM类别"
              clearable
              filterable
          >
            <el-option
                v-for="item in bomCategorySelect"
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
          <el-button plain type="primary" icon="Search" @click="handleBomQuery">搜索</el-button>
          <el-button plain type="primary" icon="Refresh" @click="resetBomQueryForm">重置</el-button>
          <el-button
              type="primary"
              plain
              icon="Plus"
              @click="handleAddBom"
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
          <el-button
              type="primary"
              :disabled = "multiple"
              plain
              icon="Download"
              size="mini"
              @click="handleExport"
          >导出
          </el-button>
        </el-col>
        <el-col :span="8">
          <el-button plain type="text" style="float: right;">同步状态：{{statusName}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            上次同步时间：{{lastSyncTime}} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          </el-button>
        </el-col>
      </el-row>



      <!-- BOM表格 -->
      <el-table v-loading="loading" :data="bomList" @selection-change="handleBomSelectionChange" stripe border>
        <el-table-column type="selection" width="55" align="center"/>
        <el-table-column label="BOM编码" align="center" key="code" prop="code"/>
        <el-table-column label="bom类别" align="center" key="bomCategoryName" prop="bomCategoryName"/>
        <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode"/>
        <el-table-column label="产品名称" align="center" key="materialName" prop="materialName"/>
        <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
        <el-table-column label="是否默认" align="center" key="isDefault" prop="isDefault">
          <template #default="scope">
            <el-tag class="ml-2" type="danger" v-if="scope.row.isDefault === 0">否</el-tag>
             <el-tag class="ml-2" type="success" v-if="scope.row.isDefault === 1">是</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="数据类型" align="center" key="dataType" prop="dataType">
          <template #default="scope">
            <el-tag class="ml-2" type="info" v-if="scope.row.dataType === 0">系统</el-tag>
            <el-tag class="ml-2" type="success" v-if="scope.row.dataType === 1">用户</el-tag>
            <el-tag class="ml-2" type="warning" v-if="scope.row.dataType === 2">三方</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button
                link
                type="primary"
                @click="handleViewBom(scope.row)">
              查看
            </el-button>
            <el-button
                :disabled="scope.row.dataType === 0"
                link
                type="primary"
                @click="handleUpdateBom(scope.row)"
            >
              修改
            </el-button>
            <el-button
                link
                type="primary"
                @click="handleCopyBom(scope.row)"
            >
              复制
            </el-button>
            <el-button
                :disabled="scope.row.dataType === 0"
                link
                type="primary"
                @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
          :total="bomListTotal"
          v-model:page="bomQueryParams.pageNum"
          v-model:limit="bomQueryParams.pageSize"
          @pagination="getBomList"
      />

      <!-- BOM操作对话框 -->
      <el-dialog :title="bomOperateDialogTitle" v-model="bomOperateDialogOpen" width="1400px" append-to-body draggable>
        <el-form ref="bomOperateRef" :model="bomOperateForm" :rules="bomOperateRules" label-width="120px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="BOM编码" prop="code">
                <el-input :disabled="bomOperateForm.id !== undefined" v-model="bomOperateForm.code" style="width: 90%"
                          placeholder="请输入BOM编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="产品" prop="materialId">
                <el-select-v2
                    v-model="bomOperateForm.materialId"
                    filterable
                    :options="materialSelect"
                    :disabled="bomOperateForm.id !== undefined"
                    style="width: 90%"
                    placeholder="请选择产品">
                </el-select-v2>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="单位" prop="unitId">
                <el-select
                    v-model="bomOperateForm.unitId"
                    placeholder="请选择单位"
                    clearable
                    filterable
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in unitSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="bom类别" prop="bomCategoryId">
                <el-select
                    v-model="bomOperateForm.bomCategoryId"
                    placeholder="请选择设备类别"
                    clearable
                    filterable
                    style="width: 90%"
                >
                  <el-option
                      v-for="item in bomCategorySelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="是否默认" prop="isDefault">
              <el-radio-group v-model="bomOperateForm.isDefault">
                <el-radio :label="0">否</el-radio>
                <el-radio :label="1">是</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input v-model="bomOperateForm.remark" style="width: 96%" type="textarea" placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">BOM明细</el-divider>
        <el-button
            type="primary"
            plain
            icon="Plus"
            style="margin-bottom: 20px"
            @click="handleAddBomDetail"
        >新增
        </el-button>
        <el-table :data="bomOperateForm.bomDetailList" fit stripe border>
          <el-table-column label="物料" align="center" key="materialId" prop="materialId" width="600px">
            <template #default="scope">
              <el-select-v2
                  v-model="scope.row.materialId"
                  filterable
                  :options="materialSelect"
                  style="width: 560px"
                  placeholder="请选择物料">
              </el-select-v2>
            </template>
          </el-table-column>
          <el-table-column label="物料单位" align="center" key="unitId" prop="unitId" width="200px">
            <template #default="scope">
                <el-select
                    v-model="scope.row.unitId"
                    placeholder="请选择物料单位"
                    clearable
                    filterable
                    style="width: 90%"
                >
                    <el-option
                        v-for="item in unitSelect"
                        :key="item.id"
                        :label="item.code + ' [' + item.name + ']'"
                        :value="item.id"
                    />
                </el-select>
            </template>
          </el-table-column>
          <el-table-column label="分子" align="center" key="numerator" prop="numerator">
            <template #default="scope">
              <el-input-number v-model="scope.row.numerator" min="0.0001" :precision="4" :step="1"></el-input-number>
            </template>
          </el-table-column>
          <el-table-column label="分母" align="center" key="denominator" prop="denominator">
            <template #default="scope">
              <el-input-number v-model="scope.row.denominator" min="1" :precision="0" :step="1"></el-input-number>
            </template>
          </el-table-column>
          <el-table-column label="操作" align="center">
            <template #default="scope">
              <el-button
                  link
                  type="primary"
                  @click="handleDeleteBomDetail(scope.row)">
                移除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelAddAndUpdateBom">取 消</el-button>
            <el-button type="primary" @click="addAndUpdateBom">确 定</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- 查看BOM对话框 -->
      <el-dialog title="查看BOM" v-model="bomViewDialogOpen" width="1000px" append-to-body draggable>
        <el-form ref="bomViewRef" :model="bomViewForm" label-width="100px">
          <el-row>
            <el-col :span="12">
              <el-form-item label="BOM编码" prop="code">
                <el-input disabled v-model="bomViewForm.code" style="width: 90%" placeholder="请输入BOM编码"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="产品编码" prop="materialCode">
                <el-input disabled v-model="bomViewForm.materialCode" style="width: 90%"
                          placeholder="请输入产品编码"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="单位" prop="unitId">
                <el-select
                    v-model="bomViewForm.unitId"
                    placeholder="请选择单位"
                    clearable
                    filterable
                    disabled
                >
                  <el-option
                      v-for="item in unitSelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="bom类别" prop="bomCategoryId">
                <el-select
                    v-model="bomViewForm.bomCategoryId"
                    placeholder="请选择设备类别"
                    clearable
                    filterable
                    style="width: 90%"
                    disabled
                >
                  <el-option
                      v-for="item in bomCategorySelect"
                      :key="item.id"
                      :label="item.code + ' [' + item.name + ']'"
                      :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="是否默认" prop="isDefault">
              <el-radio-group disabled v-model="bomViewForm.isDefault">
                <el-radio :label="0">否</el-radio>
                <el-radio :label="1">是</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="备注" prop="remark">
                <el-input disabled v-model="bomViewForm.remark" style="width: 96%" type="textarea"
                          placeholder="请输入内容"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-divider content-position="center">BOM明细</el-divider>
        <el-table :data="bomViewForm.bomDetailList" fit stripe border>
          <el-table-column label="物料编码" align="center" key="materialCode" prop="materialCode"/>
          <el-table-column label="物料名称" align="center" key="materialName" prop="materialName"/>
          <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
          <el-table-column label="分子" align="center" key="numerator" prop="numerator"/>
          <el-table-column label="分母" align="center" key="denominator" prop="denominator"/>
        </el-table>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelViewBom">取 消</el-button>
          </div>
        </template>
      </el-dialog>

      <!-- BOM导入对话框 -->
      <el-dialog
          title="BOM导入"
          v-model="bomImportDialogOpen"
          width="400px"
          append-to-body
      >
        <el-upload
            action="/"
            :http-request="uploadFile"
            :limit="1"
            drag
        >
          <i class="el-icon-upload"></i>
          <div class="el-upload__text">
            将文件拖到此处，或<em>点击上传</em>
          </div>
        </el-upload>
        <div class="el-upload__tip text-center" slot="tip">
          <div class="el-upload__tip" slot="tip">
            <!-- <el-checkbox v-model="upload.updateSupport"/>
            是否更新已经存在的用户数据 -->
          </div>
          <span>仅允许导入xlsx格式文件。</span>
          <el-link
              type="primary"
              :underline="false"
              style="font-size: 12px; vertical-align: baseline"
              @click="downBomImportTemplate"
          >下载模板
          </el-link
          >
        </div>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="bomImportDialogOpen = false">取 消</el-button>
          </div>
        </template>
      </el-dialog>

    </div>
  </template>

  <script>
  import {
    getBomList,
    addBom,
    updateBom,
    getBomDetailList,
    importBom, downBomImportTemplate, delBom, exportBom
  } from '@/api/factory/bom/bom.js';
  import {getSyncStatusByOrderKey} from "@/api/platform/orderSyncStatus.js";
  import {getBomCategorySelect} from "@/api/factory/bom/bomCategory.js";
  import {getBaseUnitSelect} from "@/api/factory/material/unit.js";
  import {getMaterialSelect} from "@/api/factory/material/material.js";
  import {exportSimplePicking} from "@/api/stock/simpleInWarehouse.js";

  export default {
    data() {
      return {
        // 遮罩层
        loading: true,
        // 总条数
        total: 0,
        // BOM查询参数
        bomQueryParams: {
          pageNum: 1,
          pageSize: 10,
          code: undefined,
          materialId: undefined,
          bomCategoryId: undefined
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
        },
        // BOM列表
        bomList: undefined,
        // BOM列表总数
        bomListTotal: 0,
        bomDetailList: [],
        // BOM操作对话框打开标志
        bomOperateDialogOpen: false,
        bomOperateDialogTitle: undefined,
        // BOM操作表单
        bomOperateForm: {
          id: undefined,
          code: undefined,
          materialId: undefined,
          unitId: undefined,
          isDefault: undefined,
          bomCategoryId: undefined,
          remark: undefined,
          bomDetailList: []
        },
        // BOM操作校验规则
        bomOperateRules: {
          code: [
            {
              required: true,
              message: 'BOM编码不能为空',
              trigger: 'blur'
            },
            {
              min: 1,
              max: 50,
              message: '长度需介于1和50之间',
              trigger: 'blur'
            }
          ],
          materialId: [
            {
              required: true,
              message: '产品不能为空',
              trigger: 'blur'
            }
          ],
          unitId: [
            {
              required: true,
              message: '单位不能为空',
              trigger: 'blur'
            }
          ],
          isDefault: [
            {
              required: true,
              message: '默认不能为空',
              trigger: 'blur'
            }
          ],
          bomCategoryId: [
            {
              required: true,
              message: 'bom类别不能为空',
              trigger: 'blur'
            }
          ]
        },
        materialSelect: [],
        unitSelect: [],
        bomViewDialogOpen: false,
        bomViewForm: {
          code: undefined,
          name: undefined,
          parentId: undefined,
          materialCode: undefined,
          remark: undefined,
          bomCategoryId: undefined,
          bomDetailList: []
        },
        bomImportDialogOpen: false,
        //同步状态
        statusName: undefined,
        //同步时间
        lastSyncTime: undefined,

        bomCategorySelect: [],
        bomIdList: [],
        single: true,
        multiple: true,
      };
    },
    mounted() {
      this.getBomList();
      this.getMaterialSelect();
      this.getBaseUnitSelect();
      this.getBomCategorySelect();
    },
    methods: {
      // 获取BOM列表
      getBomList() {
        getBomList(this.bomQueryParams).then(response => {
          this.bomList = response.data.list;
          this.bomListTotal = response.data.total;
          this.loading = false;
        })
        getSyncStatusByOrderKey("BOM").then(response => {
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
      // 获取计量单位下拉
      getBaseUnitSelect() {
        getBaseUnitSelect().then(response => {
            this.unitSelect = response.data;
        })
      },

      // 获取计量单位下拉
      getBomCategorySelect() {
        getBomCategorySelect().then(response => {
          this.bomCategorySelect = response.data;
        })
      },

      // 获取物料下拉
      getMaterialSelect() {
        getMaterialSelect().then(response => {
          response.data.forEach(material => {
            this.materialSelect.push({
              value: material.id,
              label: material.code + ' [' + material.name + ']'+ ' [' + material.specification + ']'
            })
          });
        })
      },

      // BOM搜索事件
      handleBomQuery() {
        this.bomQueryParams.pageNum = 1;
        this.getBomList();
      },

      // 重置BOM搜索表单
      resetBomQueryForm() {
        this.resetForm("bomQueryForm");
        this.getBomList();
      },

      // 重置BOM添加表单
      resetBomOperateForm() {
        this.bomOperateForm = {
          id: undefined,
          code: undefined,
          unitId: undefined,
          isDefault: undefined,
          materialId: undefined,
          bomCategoryId: undefined,
          remark: undefined,
          bomDetailList: []
        }
        this.resetForm('bomOperateRef');
      },

      // 重置BOM查看表单
      resetBomViewForm() {
        this.bomViewForm = {
          code: undefined,
          unitId: undefined,
          isDefault: undefined,
          materialCode: undefined,
          bomCategoryId: undefined,
          remark: undefined,
          bomDetailList: []
        }
      },

      // 添加BOM按钮
      handleAddBom() {
        this.resetBomOperateForm();
        this.bomOperateDialogOpen = true;
        this.bomOperateDialogTitle = '添加BOM'
      },

      // 修改BOM按钮
      handleUpdateBom(row) {
        this.resetBomOperateForm();
        getBomDetailList(row.id).then(response => {
          let bomDetailList = [];
          for (let i = 0; i < response.data.length; i++) {
            bomDetailList.push({
              index: i,
              ...response.data[i]
            })
          }
          this.bomOperateForm = {
            id: row.id,
            code: row.code,
            unitId: row.unitId,
            isDefault: row.isDefault,
            materialId: row.materialId,
            bomCategoryId: row.bomCategoryId,
            remark: row.remark,
            bomDetailList: bomDetailList
          }
          this.bomOperateDialogOpen = true;
          this.bomOperateDialogTitle = '修改BOM'
        });
      },

      // BOM操作对话框确认按钮-添加或更新BOM
      addAndUpdateBom() {
        this.$refs['bomOperateRef'].validate(valid => {
          if (valid) {
            if (this.bomOperateForm.id) {
              updateBom(this.bomOperateForm).then(response => {
                this.$modal.msgSuccess("修改BOM成功");
                this.bomOperateDialogOpen = false;
                this.getBomList();
              })
            } else {
              // 添加BOM
              addBom(this.bomOperateForm).then(response => {
                this.$modal.msgSuccess("添加BOM成功");
                this.bomOperateDialogOpen = false;
                this.getBomList();
              })
            }
          }
        })
      },

      // BOM添加对话框取消按钮
      cancelAddAndUpdateBom() {
        this.resetBomOperateForm();
        this.bomOperateDialogOpen = false;
      },

      // 添加BOM明细
      handleAddBomDetail() {
        this.bomOperateForm.bomDetailList.push({
          index: this.bomOperateForm.bomDetailList.length,
          materialId: undefined,
          numerator: 0.0001,
          denominator: 0.0001,
        //   isInject: 0
        })
      },

      // 移除BOM明细
      handleDeleteBomDetail(row) {
        // delete this.bomOperateForm.bomDetailList[row.index];
        this.bomOperateForm.bomDetailList.splice(row.index, 1);
      },

      // 查看BOM按钮
      handleViewBom(row) {
        getBomDetailList(row.id).then(response => {
          this.bomViewForm = {
            code: row.code,
            unitId: row.unitId,
            isDefault: row.isDefault,
            materialCode: row.materialCode,
            bomCategoryId: row.bomCategoryId,
            remark: row.remark,
            bomDetailList: response.data
          };
          this.bomViewDialogOpen = true;
        })
      },

      // 取消查看BOM
      cancelViewBom() {
        this.resetBomViewForm();
        this.bomViewDialogOpen = false;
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

      uploadFile(ops) {
        this.$modal.loading("正在导入Bom....");
        const _file = ops.file
        const formData = this.handleOtherParams({
          file: _file
          // 这里也可以写其他参数
        })
        // 调用接口 - 这里就可以使用全局统一axios处理之后的接口
        importBom(formData).then(() => {
          this.$modal.msgSuccess("上传成功");
        }).catch((err) => {
          throw err
        }).finally(() => {
          this.$modal.closeLoading();
          this.upload.open = false;
          this.getBomList();
        })
      },

      handleImport() {
        this.bomImportDialogOpen = true;
      },

      /** 下载模板操作 */
      downBomImportTemplate() {
        downBomImportTemplate().then(response => {
          console.log(response,response)
          const blob = new Blob([response]);
          const a = document.createElement('a');
          // 此处文件名称和文件后缀根据项目情况而定
          a.download = 'BOM导入模版.xlsx';
          a.style.display = 'none';
          a.href = URL.createObjectURL(blob);
          document.body.appendChild(a);
          a.click();
          URL.revokeObjectURL(a.href);
          document.body.removeChild(a);
          this.$modal.msgSuccess("下载成功!");
        })
      },

      handleDelete(row){
        this.$modal.confirm('是否删除BOM编号为"' + row.code + '"的数据项？').then(function() {
          return delBom(row.id);
        }).then(() => {
          this.getBomList();
          this.$modal.msgSuccess("删除成功");
        }).catch(() => {});
      },

      // 复制BOM按钮
      handleCopyBom(row) {
        this.resetBomOperateForm();
        getBomDetailList(row.id).then(response => {
          let bomDetailList = [];
          for (let i = 0; i < response.data.length; i++) {
            response.data[i].id = null;
            bomDetailList.push({
              index: i,
              ...response.data[i]
            })
          }
          this.bomOperateForm = {
            id: undefined,
            code: row.code,
            unitId: row.unitId,
            isDefault: row.isDefault,
            materialId: row.materialId,
            bomCategoryId: row.bomCategoryId,
            remark: row.remark,
            bomDetailList: bomDetailList
          }
          this.bomOperateDialogOpen = true;
          this.bomOperateDialogTitle = '复制BOM'
        });
      },

      handleBomSelectionChange(selection) {
        this.bomIdList = selection.map(item => item.id);
        this.single = selection.length !== 1;
        this.multiple = !selection.length;
      },

      handleExport() {
        this.$modal.loading("正在导出Bom信息....");
        exportBom({bomIdList: this.bomIdList}).then(response => {
          const blob = new Blob([response]);
          const a = document.createElement('a');
          // 此处文件名称和文件后缀根据项目情况而定
          a.download = 'bom信息.xlsx';
          a.style.display = 'none';
          a.href = URL.createObjectURL(blob);
          document.body.appendChild(a);
          a.click();
          URL.revokeObjectURL(a.href);
          document.body.removeChild(a);
          this.$modal.closeLoading();
          this.$modal.msgSuccess("导出成功!");

        }).catch(err => {
          this.$modal.closeLoading();
        })
      },


    }
  }
  </script>
