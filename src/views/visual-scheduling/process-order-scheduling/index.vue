<template>
  <div class="app-container">
    <el-form :model="queryParams" ref="queryForm" :inline="true" key="1">
      <el-form-item label="任务单编码" prop="productionOrderCode">
        <el-input
            v-model="queryParams.productionOrderCode"
            placeholder="请输入任务单编码"
            clearable
            style="width: 190px"
            @keyup.enter="handleQuery"
        />
      </el-form-item>


      <el-form-item label="计划开始时间" prop="planStartTime">
        <el-date-picker
            v-model="queryParams.planStartTime"
            type="date"
            placeholder="请输入计划开始时间"
            clearable
            format="YYYY/MM/DD"
            value-format="YYYY-MM-DD"
            @keyup.enter="handleQuery"
        />

      </el-form-item>
      <el-form-item label="计划结束时间" prop="planEndTime">
        <el-date-picker
            v-model="queryParams.planEndTime"
            type="date"
            placeholder="请输入计划结束时间"
            format="YYYY/MM/DD"
            value-format="YYYY-MM-DD"
            clearable
            @keyup.enter="handleQuery"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery">搜索</el-button>
        <el-button icon="Refresh" @click="resetQueryForm">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 图表 -->
    <v-chart
        style="width: 100%; height: 80vh"
        ref="chart"
        autoresize
        :option="chartOption"/>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import ECharts, {THEME_KEY, UPDATE_OPTIONS_KEY} from "vue-echarts";
import { getProcessOrderGantList } from "@/api/visual-scheduling/scheduling-order.js";
import moment from "moment";

export default {
  components: {
    'v-chart': ECharts
  },
  provide: {
    [THEME_KEY]: 'light',
    [UPDATE_OPTIONS_KEY]: {notMerge: true},
  },
  data() {
    return {
      // 遮罩层
      loading: true,
      // 图表配置
      chartOption: undefined,
      // 工序工单甘特图数据
      processOrderGanttList: [],
      // 机台名称数组
      categories: [],
      // 甘特图数据
      data: [],
      queryParams:{
        productionOrderCode: undefined,
        planStartTime: moment(new Date()).format('YYYY-MM-DD'),
        planEndTime: undefined,
      }
    };
  },
  mounted() {
    this.getProcessOrderGantt();
    this.makeOption();
  },
  methods: {
    // 获取工序工单甘特图数据
    async getProcessOrderGantt() {
      const result = await getProcessOrderGantList(this.queryParams);
      this.processOrderGanttList = result.data;
      this.categories.length = 0;
      this.data.length = 0;

      this.processOrderGanttList.forEach((processOrderGantt, index) => {
        this.categories.push(processOrderGantt.equipmentName);
        processOrderGantt.processOrderList.forEach(processOrderGantt => {
          let result = {
            value: [index, processOrderGantt.startTime, processOrderGantt.endTime, processOrderGantt.code,
              processOrderGantt.productionOrderCode, processOrderGantt.materialCode, processOrderGantt.processRate + ' %'],
            itemStyle: {
              normal: {
                color: processOrderGantt.chartColor
              }
            }
          }
          this.data.push(result)
        })
      })

    },

    makeOption() {
      let _this = this;
      this.chartOption = {
        tooltip: {},
        title: {
          text: '工序工单甘特图',
          left: 'center'
        },
        dataZoom: [
          {
            type: 'slider',
            filterMode: 'weakFilter',
            showDataShadow: false,
            height: 20,
            bottom: 0,
            start: 0,
            handleIcon:
                'path://M10.7,11.9H9.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
            handleSize: '80%',
            showDetail: false
          },
          {
            type: 'inside',
            filterMode: 'weakFilter'
          }
        ],
        grid: {
          show: true,
          top: 40,
          bottom: 50,
          left: 70,
          right: 30,
          backgroundColor: '#fff',
          borderWidth: 0
        },
        xAxis: {
          type: 'time',
          scale: true,
          axisLine: {
            show: false
          },
          axisLabel: {
            formatter: '{yyyy}-{MM}-{dd} {HH}:{mm}',
            fontWeight: 'normal',
            fontSize: 12
          },
          axisTick: {
            show: true
          }
        },
        yAxis: {
          data: _this.categories,
          axisLine: {
            show: false
          },
          axisLabel: {
            show: true,
            rotate: 40,
            fontWeight: 'bolder',
            fontSize: 14
          },
          axisTick: {
            show: false
          }
        },
        series: [
          {
            type: 'custom',
            renderItem: _this.renderItem,
            itemStyle: {
              opacity: 0.8
            },
            dimensions: ['index', '开始时间', '结束时间', '工序工单编码', '任务单编码', '产品编码', '进度'],
            encode: {
              x: ['开始时间', '结束时间'],
              y: 'index',
              tooltip: ['工序工单编码', '任务单编码', '产品编码', '开始时间', '结束时间', "进度"]
            },
            data: _this.data
          }
        ]
      };
    },

    renderItem(params, api) {
      const categoryIndex = api.value(0);
      const start = api.coord([api.value(1), categoryIndex]);
      const end = api.coord([api.value(2), categoryIndex]);
      const height = api.size([0, 1])[1] * 0.6;
      const rectShape = echarts.graphic.clipRectByRect(
          {
            x: start[0],
            y: start[1] - height / 2,
            width: end[0] - start[0],
            height: height
          },
          {
            x: params.coordSys.x,
            y: params.coordSys.y,
            width: params.coordSys.width,
            height: params.coordSys.height
          }
      );
      const rectText = echarts.graphic.clipRectByRect(
          {
            x: start[0],
            y: start[1] - height / 2,
            width: end[0] - start[0],
            height: height
          },
          {
            x: params.coordSys.x,
            y: params.coordSys.y,
            width: params.coordSys.width,
            height: params.coordSys.height
          }
      );
      return {
        type: 'group',
        children: [
          {
            type: 'rect',
            transition: ['shape'],
            shape: rectShape,
            style: api.style()
          },
          {
            type: 'rect',
            shape: rectText,
            style: api.style({
              fill: 'transparent',
              stroke: 'transparent',
              text: '子任务: ' + api.value(3) + '\r\n' + '进度: ' + api.value(6),
              textFill: '#000',
              fontSize: 14,
              fontWeight: 'bold'
            })
          }
        ]
      }
    },
     // 搜索事件
     handleQuery() {
      this.processOrderGanttList = [];
  this.getProcessOrderGantt();
},

// 重置搜索表单
  resetQueryForm() {
  this.resetForm("queryForm");
  this.getProcessOrderGantt();
},

  }
}
</script>
