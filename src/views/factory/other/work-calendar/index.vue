<template>
    <div class="app-container">
      <el-calendar
          ref="calendar">
        <template #header="{ date }">
          <span>{{ date }}</span>
          <span>工作日历</span>
          <el-button-group>
            <el-button size="small" @click="selectDate('prev-month')">
              上月
            </el-button>
            <el-button size="small" @click="selectDate('today')">今天</el-button>
            <el-button size="small" @click="selectDate('next-month')">
              下月
            </el-button>
          </el-button-group>

          <el-radio-group v-model="calendarChecked">
            <el-radio size="small" label="RJ" border @click="getRJWorkCalendarList">
              绒经日历
            </el-radio>
            <el-radio size="small" label="ZB" border @click="getZBWorkCalendarList">
              织布日历
            </el-radio>
          </el-radio-group>

          <el-button-group>
            <el-button size="small" @click="handleDeleteWorkShift">
              清除班次
            </el-button>
            <el-button size="small" @click="handleSetWorkShift">
              设置班次
            </el-button>
          </el-button-group>
        </template>
        <template #dateCell="{ data }">
          <p>
            {{ data.day.split('-').slice(1).join('-') }}
          </p>
          <p>
            {{'工作时长: ' + getDateContent(data.day) + ' H'}}
          </p>
        </template>
      </el-calendar>
  
      <!-- 设置班次对话框 -->
      <el-dialog title="设置班次" v-model="setWorkShiftDialogOpen" width="500px" append-to-body draggable>
        <el-form ref="setWorkShiftRef" :model="setWorkShiftForm" :rules="setWorkShiftRules" label-width="80px">
          <el-form-item label="开始日期" prop="startDate">
            <el-date-picker
                v-model="setWorkShiftForm.startDate"
                type="date"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                placeholder="请选择开始日期"
                style="width: 90%"
            />
          </el-form-item>
          <el-form-item label="结束日期" prop="endDate">
            <el-date-picker
                v-model="setWorkShiftForm.endDate"
                type="date"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                placeholder="请选择结束日期"
                style="width: 90%"
            />
          </el-form-item>
          <el-form-item label="周一班次" prop="monday">
            <el-select
                v-model="setWorkShiftForm.monday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="周二班次" prop="tuesday">
            <el-select
                v-model="setWorkShiftForm.tuesday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="周三班次" prop="wednesday">
            <el-select
                v-model="setWorkShiftForm.wednesday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="周四班次" prop="thursday">
            <el-select
                v-model="setWorkShiftForm.thursday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="周五班次" prop="friday">
            <el-select
                v-model="setWorkShiftForm.friday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="周六班次" prop="saturday">
            <el-select
                v-model="setWorkShiftForm.saturday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="周日班次" prop="sunday">
            <el-select
                v-model="setWorkShiftForm.sunday"
                placeholder="请选择班次"
                clearable
                multiple
                style="width: 90%"
            >
              <el-option
                  v-for="item in workShiftSelect"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelSetWorkShift">取 消</el-button>
            <el-button type="primary" @click="submitSetWorkShift">确 定</el-button>
          </div>
        </template>
      </el-dialog>
  
      <!-- 清除班次对话框 -->
      <el-dialog title="清除班次" v-model="deleteWorkShiftDialogOpen" width="500px" append-to-body draggable>
        <el-form ref="deleteWorkShiftRef" :model="deleteWorkShiftForm" :rules="deleteWorkShiftRules" label-width="80px">
          <el-form-item label="开始日期" prop="startDate">
            <el-date-picker
                v-model="deleteWorkShiftForm.startDate"
                type="date"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                placeholder="请选择开始日期"
                style="width: 90%"
            />
          </el-form-item>
          <el-form-item label="结束日期" prop="endDate">
            <el-date-picker
                v-model="deleteWorkShiftForm.endDate"
                type="date"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                placeholder="请选择结束日期"
                style="width: 90%"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="cancelDeleteWorkShift">取 消</el-button>
            <el-button type="primary" @click="submitDeleteWorkShift">确 定</el-button>
          </div>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script>

  import {addWorkCalendar, clearWorkCalendar, getWorkCalendarList} from "@/api/factory/other/work-calendar.js";
  import {getWorkShiftSelect} from "@/api/factory/other/work-shift.js";

  export default {
    data() {
      return {
        workCalendarMap: undefined,
        setWorkShiftDialogOpen: false,
        setWorkShiftForm: {
          startDate: undefined,
          endDate: undefined,
          code: undefined,
          sunday: [],
          monday: [],
          tuesday: [],
          wednesday: [],
          thursday: [],
          friday: [],
          saturday: []
        },
        workShiftSelect: [],
        setWorkShiftRules: {
          startDate: [
            {
              required: true,
              message: '开始日期不能为空',
              trigger: 'blur'
            }
          ],
          endDate: [
            {
              required: true,
              message: '结束日期不能为空',
              trigger: 'blur'
            }
          ],
        },
        deleteWorkShiftDialogOpen: false,
        deleteWorkShiftForm: {
          startDate: undefined,
          endDate: undefined,
          code: undefined,
        },
        deleteWorkShiftRules: {
          startDate: [
            {
              required: true,
              message: '开始日期不能为空',
              trigger: 'blur'
            }
          ],
          endDate: [
            {
              required: true,
              message: '结束日期不能为空',
              trigger: 'blur'
            }
          ],
        },
        calendarChecked: 'ZB'
      }
    },
    mounted() {
      this.getWorkCalendarList();
      this.getWorkShiftSelect();
    },
    methods: {
      // 获取工作日历列表
      getWorkCalendarList() {
        getWorkCalendarList(this.calendarChecked).then(response => {
          this.workCalendarMap = response.data;
        })
      },
  
      getZBWorkCalendarList() {
        this.calendarChecked = 'ZB';
        this.getWorkCalendarList();
      },
  
      getRJWorkCalendarList() {
        this.calendarChecked = 'RJ';
        this.getWorkCalendarList();
      },
  
      // 获取班次下拉
      getWorkShiftSelect() {
        getWorkShiftSelect().then(response => {
          this.workShiftSelect = response.data;
        })
      },
  
      // 选择日期
      selectDate(val) {
        if (!this.$refs.calendar) return
        this.$refs.calendar.selectDate(val)
      },
  
      // 获取工作时常
      getDateContent(date) {
        console.log(this.workCalendarMap);
        if (this.workCalendarMap && date in this.workCalendarMap) {
          return this.workCalendarMap[date];
        } else {
          return 0;
        }
      },
  
      // 重置设置班次表单
      resetSetWorkShiftForm() {
        this.setWorkShiftForm = {
          startDate: undefined,
          endDate: undefined,
          code: undefined,
          sunday: [],
          monday: [],
          tuesday: [],
          wednesday: [],
          thursday: [],
          friday: [],
          saturday: []
        };
        this.resetForm("setWorkShiftRef");
      },
  
      // 设置班次按钮
      handleSetWorkShift() {
        this.resetSetWorkShiftForm();
        this.setWorkShiftDialogOpen = true;
      },
  
      // 取消设置班次
      cancelSetWorkShift() {
        this.resetSetWorkShiftForm();
        this.setWorkShiftDialogOpen = false;
      },
  
      // 设置班次
      submitSetWorkShift() {
        this.$modal.loading("正在设置工作日历....");
        this.setWorkShiftForm.code = this.calendarChecked;
        addWorkCalendar(this.setWorkShiftForm).then(response => {
          this.$modal.msgSuccess('设置工作日历成功');
          this.setWorkShiftDialogOpen = false;
          this.getWorkCalendarList();
          this.$modal.closeLoading();
        })
      },
  
      // 清除班次按钮
      handleDeleteWorkShift() {
        this.resetDeleteWorkShiftForm();
        this.deleteWorkShiftDialogOpen = true;
      },
  
      // 重置清除班次表单
      resetDeleteWorkShiftForm() {
        this.deleteWorkShiftForm = {
          startDate: undefined,
          endDate: undefined,
          code: undefined
        };
        this.resetForm("deleteWorkShiftRef");
      },
  
      // 取消清除班次
      cancelDeleteWorkShift() {
        this.resetDeleteWorkShiftForm();
        this.deleteWorkShiftDialogOpen = false;
        this.getWorkCalendarList();
      },
  
      // 清除班次
      submitDeleteWorkShift() {
        this.deleteWorkShiftForm.code = this.calendarChecked;
        clearWorkCalendar(this.deleteWorkShiftForm).then(response => {
          this.$modal.msgSuccess('清除工作日历成功');
          this.deleteWorkShiftDialogOpen = false;
          this.getWorkCalendarList();
        })
      }
    }
  }
  </script>
  