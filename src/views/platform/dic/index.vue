<template>
  <div class="app-container">

    <el-form :model="dicQueryParams" ref="dicQueryForm" :inline="true" @submit.native.prevent key="1">
      <el-form-item label="字典KEY" prop="dicKey">
        <el-input
            v-model="dicQueryParams.dicKey"
            placeholder="请输入字典KEY"
            clearable
        />
      </el-form-item>
    </el-form>

    <el-row :gutter="10" class="mb8">
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Search" @click="handleDicQuery">搜索</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button plain type="primary" icon="Refresh" @click="resetDicQueryForm">重置</el-button>
      </el-col>
      <el-col :span="1.5">
        <el-button
            type="primary"
            plain
            icon="Plus"
            @click="handleAddDic"
        >新增
        </el-button>
      </el-col>
    </el-row>

    <el-table :data="dicList" stripe border>
      <el-table-column label="ID" align="center" key="id" prop="id"/>
      <el-table-column label="字典KEY" align="center" key="dicKey" prop="dicKey"/>
      <el-table-column label="字典VALUE" align="center" key="dicValue" prop="dicValue"/>
      <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      <el-table-column label="创建时间" align="center" key="createTime" prop="createTime"/>
      <el-table-column label="操作" align="center">
        <template #default="scope">
          <el-button
              link
              type="primary"
              @click="handleUpdateDic(scope.row)">
            修改
          </el-button>
          <el-button
              link
              type="primary"
              @click="handleDeleteDic(scope.row)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <pagination
        :total="dicListTotal"
        v-model:page="dicQueryParams.pageNum"
        v-model:limit="dicQueryParams.pageSize"
        @pagination="getDicList"
    />

    <el-dialog :title="dicOperateTitle" v-model="dicOperateDialogOpen" width="500px" append-to-body draggable>
      <el-form ref="dicOperateRef" :model="dicOperateForm" :rules="dicOperateRules" label-width="100px">
        <el-form-item label="字典ID" prop="id">
          <el-input-number :disabled="addOrUpdate === 2" min="1" v-model="dicOperateForm.id" style="width: 90%" placeholder="请输入主键ID"/>
        </el-form-item>
        <el-form-item label="字典KEY" prop="dicKey">
          <el-input v-model="dicOperateForm.dicKey" style="width: 90%" placeholder="请输入字典KEY"/>
        </el-form-item>
        <el-form-item label="字典VALUE" prop="dicValue">
          <el-input v-model="dicOperateForm.dicValue" style="width: 90%" placeholder="请输入字典VALUE"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="dicOperateForm.remark" style="width: 90%" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="cancelDicOperate">取 消</el-button>
          <el-button type="primary" @click="commitDicOperate">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import {
  addDic, deleteDic,
  getDicPage, updateDic
} from '@/api/platform/dic';

export default {
  data() {
    return {
      total: 0,
      dicQueryParams: {
        pageNum: 1,
        pageSize: 10,
        dicKey: undefined
      },
      dicList: undefined,
      dicListTotal: 0,
      dicOperateTitle: undefined,
      dicOperateDialogOpen: false,
      dicOperateForm: {
        id: undefined,
        dicKey: undefined,
        dicValue: undefined,
        remark: undefined
      },
      dicOperateRules: {
        id: [
          {
            required: true,
            message: '字典ID不能为空',
            trigger: 'blur'
          }
        ],
        dicKey: [
          {
            required: true,
            message: '字典KEY不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ],
        dicValue: [
          {
            required: true,
            message: '字典VALUE不能为空',
            trigger: 'blur'
          },
          {
            min: 1,
            max: 50,
            message: '长度需介于1和50之间',
            trigger: 'blur'
          }
        ]
      },
      addOrUpdate: 0
    };
  },
  mounted() {
    this.getDicList();
  },
  methods: {
    getDicList() {
      getDicPage(this.dicQueryParams).then(response => {
        this.dicList = response.data.list;
        this.dicListTotal = response.data.total;
      })
    },

    handleDicQuery() {
      this.dicQueryParams.pageNum = 1;
      this.getDicList();
    },

    resetDicQueryForm() {
      this.resetForm("dicQueryForm");
      this.getDicList();
    },

    resetDicOperateForm() {
      this.dicOperateForm = {
        id: undefined,
        dicKey: undefined,
        dicValue: undefined,
        remark: undefined
      }
      this.resetForm('dicOperateRef');
    },

    handleAddDic() {
      this.addOrUpdate = 1;
      this.resetDicOperateForm();
      this.dicOperateTitle = '添加字典';
      this.dicOperateDialogOpen = true;
    },

    handleUpdateDic(row) {
      this.addOrUpdate = 2;
      this.resetDicOperateForm();
      this.dicOperateTitle = '修改字典';
      this.dicOperateForm = row;
      this.dicOperateDialogOpen = true;
    },

    commitDicOperate() {
      this.$refs['dicOperateRef'].validate(valid => {
        if (valid) {
          if (this.addOrUpdate === 1) {
            // 新增
            addDic(this.dicOperateForm).then(response => {
              this.$modal.msgSuccess("新增字典成功");
              this.dicOperateDialogOpen = false;
              this.getDicList();
            })
          } else if (this.addOrUpdate === 2) {
            // 修改字典信息
            updateDic(this.dicOperateForm).then(response => {
              this.$modal.msgSuccess("修改字典成功");
              this.dicOperateDialogOpen = false;
              this.getDicList();
            })
          } else {
            this.$modal.msgSuccess("操作失败");
          }
        }
      })
    },

    cancelDicOperate() {
      this.addOrUpdate = 0;
      this.resetDicOperateForm();
      this.dicOperateDialogOpen = false;
    },

    handleDeleteDic(row) {
      this.$modal.confirm('是否确认删除该字典？').then(function () {
        return deleteDic(row.id);
      }).then(() => {
        this.$modal.msgSuccess("删除字典成功");
        this.getDicList();
      })
    }
  }
}
</script>
