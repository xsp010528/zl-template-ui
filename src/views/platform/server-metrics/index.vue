<template>
  <div class="app-container">
    <el-row :gutter="12">
      <el-col :span="8" class="card-box">
        <el-card>
          <template #header>
            <Cpu style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> CPU</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;">
              <thead>
              <tr>
                <th class="el-table__cell is-leaf">
                  <div class="cell">属性</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">值</div>
                </th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">核心数</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">{{ serverMetrics.cpu.cpuNum }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">总使用率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">{{ serverMetrics.cpu.usage }}%</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">系统使用率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">{{ serverMetrics.cpu.sysUsage }}%</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">用户使用率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">{{ serverMetrics.cpu.userUsage }}%</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">等待率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">{{ serverMetrics.cpu.waitUsage }}%</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">空闲率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">{{ serverMetrics.cpu.freeUsage }}%</div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="8" class="card-box">
        <el-card>
          <template #header>
            <Tickets style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> 内存</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;">
              <thead>
              <tr>
                <th class="el-table__cell is-leaf">
                  <div class="cell">属性</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">值</div>
                </th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">物理内存</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.memory">{{ serverMetrics.memory.total }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">已使用</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.memory">{{ serverMetrics.memory.used }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">剩余可用</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.memory">{{ serverMetrics.memory.avail }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">使用率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.memory"
                       :class="{'text-danger': serverMetrics.memory.usage > 80}">
                    {{ serverMetrics.memory.usage }}%
                  </div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">交换内存</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.memory">{{ serverMetrics.memory.swap }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">使用率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.memory"
                       :class="{'text-danger': serverMetrics.memory.swapUsage > 80}">
                    {{ serverMetrics.memory.swapUsage }}%
                  </div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="8" class="card-box">
        <el-card>
          <template #header>
            <CoffeeCup style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> 应用内存</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;">
              <thead>
              <tr>
                <th class="el-table__cell is-leaf">
                  <div class="cell">属性</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">值</div>
                </th>
              </tr>
              </thead>
              <tbody>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">最大内存</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.jvmMax }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">已分配</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.jvmTotal }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">已使用</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.jvmUsed }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">剩余可用</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.jvmFree }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">最大可用</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.jvmAvail }}</div>
                </td>
              </tr>
              <tr>
                <td class="el-table__cell is-leaf">
                  <div class="cell">使用率</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app" :class="{'text-danger': serverMetrics.app.jvmUsage > 80}">
                    {{ serverMetrics.app.jvmUsage }}%
                  </div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="24" class="card-box">
        <el-card>
          <template #header>
            <Monitor style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> 服务器</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;">
              <tbody>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">CPU型号</div>
                </td>
                <td colspan="8" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.cpu">
                    <pre>{{ serverMetrics.cpu.cpuModel }}</pre>
                  </div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">主机名</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.host">{{ serverMetrics.host.hostname }}</div>
                </td>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">主机地址</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.host">{{ serverMetrics.host.address }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">操作系统</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.os">{{ serverMetrics.os.osName }} {{
                      serverMetrics.os.osVersion
                    }}
                  </div>
                </td>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">平台架构</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.os">{{ serverMetrics.os.osArch }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">用户名</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.user">{{ serverMetrics.user.name }}</div>
                </td>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">用户目录</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.user">{{ serverMetrics.user.home }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">语言</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.user">{{ serverMetrics.user.language }}</div>
                </td>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">地区</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.user">{{ serverMetrics.user.country }}</div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="24" class="card-box">
        <el-card>
          <template #header>
            <CoffeeCup style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> 平台</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;table-layout:fixed;">
              <tbody>
              <tr>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JDK</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jdkVersion }}</div>
                </td>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JDK厂商</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jdkVendor }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JRE</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jreName }} <br/>
                    {{ serverMetrics.platform.jreVersion }}
                  </div>
                </td>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JRE目录</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jreHome }}</div>
                </td>
              </tr>
              <tr>
                <td content="1" colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JVM</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jvmName }}</div>
                </td>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JVM版本</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jvmVersion }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JVM厂商</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jvmVendor }}</div>
                </td>
                <td colspan="1" class="el-table__cell is-leaf">
                  <div class="cell">JVM运行模式</div>
                </td>
                <td colspan="4" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.platform">{{ serverMetrics.platform.jvmMode }}</div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="24" class="card-box">
        <el-card>
          <template #header>
            <CoffeeCup style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> 应用程序</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;table-layout:fixed;">
              <tbody>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">启动时间</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.startTime }}</div>
                </td>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">运行时长</div>
                </td>
                <td colspan="3" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.runTime }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">系统目录</div>
                </td>
                <td colspan="8" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.dir }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">缓存目录</div>
                </td>
                <td colspan="8" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.javaIoTmpdir }}</div>
                </td>
              </tr>
              <tr>
                <td colspan="2" class="el-table__cell is-leaf">
                  <div class="cell">运行参数</div>
                </td>
                <td colspan="8" class="el-table__cell is-leaf">
                  <div class="cell" v-if="serverMetrics.app">{{ serverMetrics.app.runArgs }}</div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>

      <el-col :span="24" class="card-box">
        <el-card>
          <template #header>
            <MessageBox style="width: 1em; height: 1em; vertical-align: middle;"/>
            <span style="vertical-align: middle;"> 磁盘</span></template>
          <div class="el-table el-table--enable-row-hover el-table--medium">
            <table cellspacing="0" style="width: 100%;">
              <thead>
              <tr>
                <th class="el-table__cell is-leaf">
                  <div class="cell">挂载路径</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">磁盘名称</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">磁盘类型</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">总大小</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">已使用</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">剩余可用</div>
                </th>
                <th class="el-table__cell is-leaf">
                  <div class="cell">使用率</div>
                </th>
              </tr>
              </thead>
              <tbody v-if="serverMetrics.disks">
              <tr v-for="(disk, index) in serverMetrics.disks" :key="index">
                <td class="el-table__cell is-leaf">
                  <div class="cell">{{ disk.mount }}</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell">{{ disk.name }}</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell">{{ disk.type }}</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell">{{ disk.total }}</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell">{{ disk.avail }}</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell">{{ disk.used }}</div>
                </td>
                <td class="el-table__cell is-leaf">
                  <div class="cell" :class="{'text-danger': disk.usage > 80}">{{ disk.usage }}%</div>
                </td>
              </tr>
              </tbody>
            </table>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import {getServerMetrics} from '@/api/platform/server.js'

export default {
  data() {
    return {
      serverMetrics: {
        os: {
          osName: undefined,
          osVersion: undefined,
          osArch: undefined
        },
        host: {
          hostname: undefined,
          address: undefined
        },
        user: {
          name: undefined,
          home: undefined,
          language: undefined,
          country: undefined
        },
        cpu: {
          cpuNum: undefined,
          usage: undefined,
          sysUsage: undefined,
          userUsage: undefined,
          waitUsage: undefined,
          freeUsage: undefined,
          cpuModel: undefined
        },
        memory: {
          total: undefined,
          avail: undefined,
          used: undefined,
          usage: undefined,
          swap: undefined,
          swapUsage: undefined
        },
        disks: [],
        platform: {
          jdkVersion: undefined,
          jdkVendor: undefined,
          jreName: undefined,
          jreVersion: undefined,
          jreHome: undefined,
          jvmName: undefined,
          jvmVersion: undefined,
          jvmVendor: undefined,
          jvmMode: undefined
        },
        app: {
          dir: undefined,
          javaIoTmpdir: undefined,
          startTime: undefined,
          runTime: undefined,
          runArgs: undefined,
          jvmMax: undefined,
          jvmTotal: undefined,
          jvmFree: undefined,
          jvmAvail: undefined,
          jvmUsed: undefined,
          jvmUsage: undefined
        }
      }
    }
  },
  mounted() {
    this.getServerMetricsInit();
    setInterval(() => {
      this.refreshServerMetrics();
    }, 10000)
  },
  methods: {
    getServerMetricsInit() {
      this.$modal.loading("正在加载服务监控数据，请稍候！");
      getServerMetrics().then(response => {
        this.serverMetrics = response.data;
        this.$modal.closeLoading();
      });
    },

    refreshServerMetrics() {
      getServerMetrics().then(response => {
        this.serverMetrics = response.data;
      });
    }
  }
}
</script>
