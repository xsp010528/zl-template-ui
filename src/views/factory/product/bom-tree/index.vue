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
      </el-form>

      <!-- 表格操作按钮 -->
      <el-row :gutter="10" class="mb8">
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Search" @click="handleBomQuery">搜索</el-button>
        </el-col>
        <el-col :span="1.5">
          <el-button plain type="primary" icon="Refresh" @click="resetBomQueryForm">重置</el-button>
        </el-col>
      </el-row>

      <!-- BOM表格 -->
      <el-table v-loading="loading"
                :data="bomList"
                row-key="id"
                lazy
                :load="load"
                :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
                stripe border>
        <el-table-column label="BOM编码" align="center" key="code" prop="code"/>
        <el-table-column label="产品编码" align="center" key="materialCode" prop="materialCode"/>
        <el-table-column label="产品名称" align="center" key="materialName" prop="materialName"/>
        <el-table-column label="单位" align="center" key="unitName" prop="unitName"/>
        <el-table-column label="用量" align="center" key="usageNumber" prop="usageNumber"/>
        <el-table-column label="是否默认" align="center" key="isDefault" prop="isDefault">
          <template #default="scope">
            <el-tag class="ml-2" type="danger" v-if="scope.row.isDefault === 0">否</el-tag>
             <el-tag class="ml-2" type="success" v-if="scope.row.isDefault === 1">是</el-tag>
          </template>
        </el-table-column>

        <el-table-column label="备注" align="center" key="remark" prop="remark"/>
      </el-table>
      <pagination
          :total="bomListTotal"
          v-model:page="bomQueryParams.pageNum"
          v-model:limit="bomQueryParams.pageSize"
          @pagination="getBomList"
      />



    </div>
  </template>

  <script>
  import {
    getBomList,
    getBomByMaterialId
  } from '@/api/factory/bom/bom.js';
  import {getMaterialSelect} from "@/api/factory/material/material.js";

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
          materialTypeId: undefined,
          isDefault: 1,
        },
        // BOM列表
        bomList: undefined,
        // BOM列表总数
        bomListTotal: 0,
        bomDetailList: [],
        materialSelect: [],
      };
    },
    mounted() {
      this.getBomList();
      this.getMaterialSelect();
    },
    methods: {
      // 获取BOM列表
      getBomList() {
        // this.bomQueryParams.bomCategoryCode = 'CP';
        getBomList(this.bomQueryParams).then(response => {
          this.bomList = response.data.list;
          this.bomListTotal = response.data.total;
          if(response.data.list != null){
            this.bomList.forEach(bom =>{
              bom.usageNumber = 1;
              getBomByMaterialId(bom.materialId).then(res => {
                if(res.data.length !== 0){
                  //下级图标设置
                  bom.hasChildren = true;
                  bom.children = null;
                }
              })
            })
          }

          this.loading = false;

        })
      },

      // 获取物料下拉
      getMaterialSelect() {
        getMaterialSelect().then(response => {
          response.data.forEach(material => {
            this.materialSelect.push({
              value: material.id,
              label: material.code + ' [' + material.name + ']'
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


      // 在这里调接口查下一级数据就好了
      load(tree, treeNode, resolve) {
        // getBomByMaterialId(tree.materialId).then(response => {
        //   const childList = response.data;
        //   // childList.forEach(item => {
        //   //   item.usageNumber = item.numerator/item.denominator;
        //   //   // if()
        //   //   // getBomByMaterialId(item.materialId).then(res => {
        //   //   //   if(res.data.length !== 0){
        //   //   //     item.hasChildren = true;
        //   //   //     item.children = null;
        //   //   //   }
        //   //   // })
        //   // })
        //   console.log("childList",childList);
        //   setTimeout(() => {
        //     resolve(childList)
        //   }, 50)
        //
        // })

        setTimeout(() => {
          getBomByMaterialId(tree.materialId).then(response => {
            // const childList = response.data;
            // console.log("childList",childList);
            resolve(response.data);
          })
        }, 200)


      },





    }
  }
  </script>
