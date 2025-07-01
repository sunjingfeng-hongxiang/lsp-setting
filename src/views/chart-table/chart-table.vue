<template>
  <div class="chart-table">
    <!-- 上方操作栏 -->
    <div class="top-operation">
      <div class="operating-box">
        <div>
          空间范围：
          <el-radio-group v-model="space" @change="genal()" size="small">
            <el-radio value="鄂州">鄂州</el-radio>
            <el-radio value="机场单点">机场单点</el-radio>
          </el-radio-group>
        </div>
        <div class="time">
          {{ CheckType == '多时次' ? '时间范围：' : '起报时间：' }}
          <date-picker
            v-if="CheckType == '多时次'"
            class="com-pane-datepick1"
            :lang="langObj"
            type="datetime"
            range
            v-model:value="rangeTime"
            format="YYYY-MM-DD HH:mm"
            value-type="YYYYMMDDHHmm"
            placeholder="请选择时间范围"
            :clearable="false"
            confirm="true"
            :minute-step="mstep"
            @confirm="genal()"
            confirm-text="确定"
            separator="  至  "
            :disabled-date="disableDate"
            :disabled-time="disabledTime" />

          <date-picker
            v-else
            class="com-pane-datepick1"
            :lang="langObj"
            type="datetime"
            v-model:value="t"
            format="YYYY-MM-DD HH:mm"
            value-type="YYYYMMDDHHmm"
            placeholder="请选择时间"
            :minute-step="mstep"
            :clearable="false"
            confirm="true"
            @confirm="genal()"
            confirm-text="确定"
            :disabled-date="disableDate"
            :disabled-time="disabledTime" />

          <el-tooltip effect="light" content="最新时次" placement="top">
            <span @click="getLast" class="fresh">
              <el-icon>
                <RefreshRight />
              </el-icon>
            </span>
          </el-tooltip>
        </div>
      </div>
      <div class="operating-box">
        <div>
          预报时效：
          <el-radio-group v-model="interval" @change="genal()">
            <el-radio
              v-for="item in timeOptionsInnner"
              :value="item.key"
              :key="item.key"
              size="small"
              >{{ item.name }}</el-radio
            >
          </el-radio-group>
        </div>
        <div>
          检验指标：
          <el-radio-group v-model="indicator" @change="Switchingchart">
            <el-radio
              v-for="item in indicatorOptions"
              :value="item.key"
              :key="item.key"
              size="small"
              >{{ item.name }}</el-radio
            >
          </el-radio-group>
        </div>
      </div>
      <div class="operating-box">
        <div class="time">
          <el-popover
            placement="bottom-start"
            trigger="hover"
            width="max-content"
            :show-arrow="false">
            <template #reference>
              <img src="./images/tooltip.png" class="tooltips" />
            </template>
            <template #default>
              <div class="popover">
                <span class="title">检验类型</span>
                <span>
                  单时次是针对所选单个起报时次对应的检验结果；<br />
                  多时次是针对所选时间范围内所有起报时次对应的每个预报时次平均值；
                </span>
              </div>
            </template>
          </el-popover>
          检验类型：
          <el-radio-group v-model="CheckType" @change="getTime()">
            <el-radio value="多时次" size="small">多时次</el-radio>
            <el-radio value="单时次" size="small">单时次</el-radio>
          </el-radio-group>
        </div>
        <div v-if="thresholdList.indexOf(titName) != -1">
          {{ titName }}阈值：
          <el-radio-group v-model="threshold" @change="Switchingchart">
            <el-radio
              v-for="item in thresholdOptions"
              :key="item.key"
              :value="item.key"
              size="small"
              >{{ item.name }}</el-radio
            >
          </el-radio-group>
        </div>
      </div>
    </div>
    <div class="bottom-graph">
      <div class="histogram">
        <PaneTitle class="pane-title" :title="titName + '评分图形显示'" />
        <!-- 标题 -->
        <div class="title">
          {{ getTitleTxt('chart') }}
        </div>
        <!-- 柱状图 -->
        <div id="chart" class="box" v-loading="loading" />
      </div>
      <div class="form">
        <PaneTitle class="pane-title" :title="titName + '评分表格显示'" />
        <!-- 标题 -->
        <div class="title">
          {{ getTitleTxt('table') }}
        </div>
        <!-- 表格 -->
        <el-table
          v-if="titName == '雷暴'"
          empty-text="暂无数据"
          :data="tableData"
          class="com-stripe-table"
          v-loading="loading">
          <!-- <el-table-column prop="stime" label="起报时间" /> -->
          <el-table-column prop="time" :label="'预报时效'" />
          <el-table-column prop="acc" label="准确率(ACC)" />
          <el-table-column prop="po" label="漏报率(PO)" />
          <el-table-column prop="far" label="空报率(FAR)" />
          <el-table-column prop="pod" label="命中率(POD)" />
          <el-table-column prop="ts" label="TS评分(TS)" />
        </el-table>
        <el-table
          v-if="isThreshold"
          empty-text="暂无数据"
          :data="thresholdtableData"
          class="com-stripe-table"
          v-loading="loading">
          <el-table-column prop="time" width="130" :label="'预报时效'" />
          <el-table-column
            v-for="item in indicatorOptions"
            :key="item.key"
            prop=""
            :label="item.name + item.label"
            show-overflow-tooltip>
            <el-table-column
              v-for="level in thresholdOptions"
              :key="level.key"
              :prop="item.key + level.key"
              width="130"
              :label="level.name"
              show-overflow-tooltip />
          </el-table-column>
        </el-table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { useRouter, useRoute } from 'vue-router'
import { addhour, formateVal, subhour, timeFormat } from '@/common/utils'
import { RefreshRight } from '@element-plus/icons-vue'
import { indicatorOptions, eleOptions } from './const'
import { langObj } from '@/common/date'
import PaneTitle from './PaneTitle/PaneTitle.vue'
import { dayjs } from 'element-plus'
import { getLastTime, getThunderstorm, getRain } from '@/apis/chart-table'
import DatePicker from 'vue-datepicker-next'
import 'vue-datepicker-next/index.css'

let route = useRoute()
const router = useRouter()

// 时间配置
const timeType = 'YYYYMMDDHHmm'
const rangeTime = ref<any>([])
const t = ref<any>()
const lastTime = ref<string>()

const timeOptionsInnner = ref(eleOptions['雷暴'].timeOption)
const thresholdOptions = ref(eleOptions['降水'].thrOption)

//限制用户选择时间
function disabledTime(time: Date) {
  let curTime = dayjs(time).format('YYYYMMDDHHmm')
  let rightTime = lastTime.value!
  return curTime > rightTime || Number(curTime) < 202504130000
}
function disableDate(date: Date) {
  let curDate = dayjs(date).format('YYYYMMDD')
  let rightDate = lastTime.value!
  return curDate > rightDate || Number(curDate) < 20250413
}

// 操作栏
const space = ref('鄂州')
const interval = ref(timeOptionsInnner.value[0].key)
const indicator = ref('acc')
const CheckType = ref('多时次')
const threshold = ref(thresholdOptions.value[0].key)
const thresholdList = ['降水']
const isThreshold = computed(() => thresholdList.indexOf(titName.value) != -1)

// 判断路由
let titName = ref('雷暴')
function resetData(newValue: any) {
  titName.value = newValue.meta.pageName
  const info = eleOptions[titName.value as keyof typeof eleOptions]
  //切换预报时效列表
  timeOptionsInnner.value = info.timeOption
  interval.value = timeOptionsInnner.value[0].key
  //切换阈值列表
  thresholdOptions.value = info.thrOption
  threshold.value = info.thrOption.length ? thresholdOptions.value[0].key : ''
  getTime()
}

function getLast() {
  getTime()
}

// 表格数据
const tableData = ref<any[]>([])
const thresholdtableData = ref<any[]>([])

// 树状图
let myChart: any
function GuidelinesChart(id: string) {
  // 获取echarts容器
  if (myChart != null && myChart != '' && myChart != undefined) {
    myChart.dispose() //销毁
  }

  myChart = echarts.init(document.getElementById(id))

  // 绘制图表
  myChart.setOption({
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: [],
      name: '时间',
      nameTextStyle: {
        // x轴name的样式调整
        color: '#152C5B',
        fontSize: 16
      },
      axisTick: {
        alignWithLabel: true,
        show: false
      },
      axisLine: {
        lineStyle: {
          type: 'dashed',
          color: '#e0e6f1'
        }
      },
      axisLabel: {
        color: '#1f1f1f' // 设置字体颜色
      }
    },
    grid: {
      left: 45,
      top: 35,
      bottom: 40,
      right: 50
    },
    color: ['#168cff'],
    yAxis: {
      name: 'ME评分',
      // nameGap: -40,  // x轴name与横坐标轴线的间距
      nameTextStyle: {
        // x轴name的样式调整
        color: '#152C5B',
        fontSize: 16
      },
      type: 'value',
      // interval: 1,
      // min: 0,
      // max: 6,
      axisLabel: {
        // formatter: '{value}级',
        color: '#1f1f1f' // 设置字体颜色
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed'
        }
      }
    },
    series: [
      {
        data: [],
        type: 'bar',
        barWidth: 25,
        itemStyle: {
          normal: {
            color: '#f0ae76',
            //   //这里设置柱形图圆角 [左上角，右上角，右下角，左下角]
            barBorderRadius: [5, 5, 0, 0]
          }
        }
        // tooltip: { valueFormatter: value => (value == null ? '-' : value + '级') }
      }
    ]
  })

  window.onresize = function () {
    myChart.resize()
    //myChart1.resize();    //若有多个图表变动，可多写
  }
}
const loading = ref(false)
// 获取最新时间
function getTime() {
  let param = {
    area: 'sfairport',
    dataType: getDataType(titName.value, interval.value)
  }
  getLastTime(param).then(res => {
    const etime = addhour(res.data.time, 8)
    const stime = subhour(etime, 24)
    lastTime.value = etime
    rangeTime.value = [stime, etime]
    t.value = etime
    if (titName.value == '雷暴') {
      getStormData()
    } else if (isThreshold.value) {
      getThresholdData()
    }
  })
}

function genal() {
  isThreshold.value ? getThresholdData() : getStormData()
}

//标题文字
const getTitleTxt = (type: string) => {
  let time = ''
  if (CheckType.value == '多时次') {
    time = `起报时次${timeFormat(rangeTime.value[0], 'YYYY-MM-DD HH:mm')} 至 ${timeFormat(
      rangeTime.value[1],
      'YYYY-MM-DD HH:mm'
    )}`
  } else {
    time = `起报时次${timeFormat(t.value, 'YYYY-MM-DD HH:mm')}`
  }
  const thr = thresholdOptions.value.find(item => item.key == threshold.value)
  const prefix = `${time} ${titName.value}`
  if (type == 'chart') {
    const info = indicatorOptions.find(item => item.key == indicator.value)
    return `${prefix} ${isThreshold.value ? thr?.name : ''} ${info?.name} 检验`
  } else {
    return `${prefix} 检验`
  }
}

// 获取雷暴数据
function getStormData() {
  tableData.value = []
  loading.value = true
  let param = {
    checkType: CheckType.value,
    forecastTimeliness: getForecastTimeliness(titName.value, interval.value),
    spaceArea: space.value,
    startTime: subhour(CheckType.value == '多时次' ? rangeTime.value[0] : t.value, 8),
    endTime: CheckType.value == '多时次' ? subhour(rangeTime.value[1], 8) : ''
  }
  getThunderstorm(param)
    .then((res: any) => {
      const list: any[] = []
      const flag = interval.value == '03h'
      res.data.forEach((item: any) => {
        const diff = dayjs(item.ftime, timeType).diff(
          dayjs(item.stime, timeType),
          flag ? 'minutes' : 'hours'
        )
        item['xAxis'] = diff
        item['time'] = diff + (flag ? '分钟' : '小时')

        indicatorOptions.forEach(ele => {
          const a = ele.key
          if (item[a] >= 999 || item[a] == '999' || item[a] == null || item[a] == undefined) {
            item[a] = '--'
          } else if (!isNaN(item[a])) {
            item[a] = formateVal(item[a], 2, '--')
          }
        })
        list.push(item)
      })
      const compare = function (x: number, y: number) {
        return x - y
      }
      list.sort(compare)
      tableData.value = list
      getCropData()
    })
    .finally(() => {
      loading.value = false
    })
}

// 获取有阈值的数据-降水
async function getThresholdData() {
  thresholdtableData.value = []
  loading.value = true
  let param = {
    checkType: CheckType.value,
    forecastTimeliness: getForecastTimeliness(titName.value, interval.value),
    spaceArea: space.value,
    startTime: subhour(CheckType.value == '多时次' ? rangeTime.value[0] : t.value, 8),
    endTime: CheckType.value == '多时次' ? subhour(rangeTime.value[1], 8) : ''
  }
  const info = {
    降水: {
      time: 'hours',
      name: '小时'
    }
  }
  const list: any[] = []
  try {
    const res = await getRain(param)
    res.data.forEach((item: any) => {
      const diff = dayjs(item.ftime, timeType).diff(
        dayjs(item.stime, timeType),
        info[titName.value as keyof typeof info].time as any
      )
      item['xAxis'] = diff
      item['time'] = diff + info[titName.value as keyof typeof info].name
      indicatorOptions.forEach(ele => {
        thresholdOptions.value.forEach(level => {
          const a = ele.key + level.key
          if (item[a] >= 999 || item[a] == '999' || item[a] == null || item[a] == undefined) {
            item[a] = '--'
          } else if (!isNaN(item[a])) {
            item[a] = formateVal(item[a], 2, '--')
          }
        })
      })
      list.push(item)
    })
  } catch (error) {}
  thresholdtableData.value = list
  getCropData()
  loading.value = false
}

// 切换柱状图
function Switchingchart() {
  getCropData()
}

// 柱状图获取数据
function getCropData() {
  let name: any = []
  let dddd: any = []

  if (!isThreshold.value) {
    tableData.value.forEach(item => {
      name.push(item['time'])
      dddd.push(item[indicator.value])
    })
  } else {
    thresholdtableData.value.forEach(item => {
      name.push(item['time'])
      dddd.push(item[indicator.value + threshold.value])
    })
  }
  const info = indicatorOptions.find(item => item.key == indicator.value)

  myChart.setOption({
    xAxis: {
      data: name
    },
    yAxis: {
      name: info?.name,
      max: info?.unit == '%' ? 1 : null
    },
    series: [
      {
        data: dddd
      }
    ]
  })
}

const mstep = computed(() => {
  if (titName.value == '雷暴' && interval.value == '03h') {
    return 6
  } else {
    return 60
  }
})

watch(
  () => route.path,
  () => {
    // 获取当前路由信息 切换页面获取最新时间 获取数据
    resetData(router.currentRoute.value)
  },
  { immediate: true }
)

onMounted(() => {
  // 获取当前页面路由
  resetData(router.currentRoute.value)
  // 初始化柱状图
  GuidelinesChart('chart')
})

// 分辨tdd
function getDataType(type: string, aging: string) {
  let data_type = ''
  if (type == '雷暴') {
    data_type = `c_storm${aging}_fcst`
  } else if (type == '降水') {
    data_type = `c_rada_qpf${aging}_fcst`
  }
  return data_type
}
// 分辨接口传参forecastTimeliness
function getForecastTimeliness(type: string, aging: string) {
  let ftype = ''
  aging = aging.replace('h', 'H')
  if (type == '雷暴') {
    ftype = `C_STORM_${aging}`
  } else if (type == '降水') {
    ftype = `C_RADA_QPF${aging}`
  }
  return ftype
}
</script>

<style scoped lang="scss">
.popover {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: max-content;
  font-family: 'PingFang SC', sans-serif;
  font-size: 14px;
  color: #152c5b;
  background: #fff;

  .title {
    font-weight: 600;
  }
}

.chart-table {
  width: calc(100% - 24px);
  height: calc(100% - 24px);
  margin: 12px;
  background-color: #fff;
  border: 1px solid #fff;
  border-radius: 8px;
  box-shadow: 4px 4px 14px 0 rgb(0 0 0 / 12%);

  .top-operation {
    display: flex;
    gap: 20px;
    width: 100%;
    height: 96px;
    padding: 14px 20px;

    .operating-box {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      margin-right: 24px;
      font-family: 'PingFang SC', sans-serif;
      font-size: 13px;
      font-style: normal;
      font-weight: 600;
      line-height: normal;
      color: #191a1e;

      .el-radio.el-radio--small {
        margin-right: 8px;
      }

      :deep(.el-radio-group) {
        .el-radio__input.is-checked + .el-radio__label {
          color: #5368fd !important;
        }

        .el-radio__input.is-checked .el-radio__inner {
          background: #5368fd !important;
          border-color: #5368fd !important;
        }
      }
    }

    .tooltips {
      width: 20px;
      height: 20px;
      margin-right: 5px;
      cursor: pointer;
    }

    .time {
      display: flex;
      align-items: center;
    }

    .fresh {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      margin-left: 10px;
      font-size: 20px;
      color: #889fc3;
      cursor: pointer;
      background: #fff;
      border: 1px solid rgb(136 159 195 / 50%);
      border-radius: 2px;
    }
  }

  .bottom-graph {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: calc(100% - 97px);
    border-top: 1px solid #eef0fd;

    > div {
      height: 50%;
    }

    .histogram {
      .title {
        margin-bottom: 10px;
        font-size: 13.5px;
        font-weight: 600;
        color: #36394a;
        text-align: center;
      }

      :deep(.pane-title) {
        border-bottom: 0;
      }

      #chart {
        width: 100%;
        height: calc(100% - 70px);
      }

      .box {
        padding: 0 24px;
      }
    }

    .form {
      :deep(.pane-title) {
        border-bottom: 0;
      }

      .title {
        margin-bottom: 10px;
        font-size: 13.5px;
        font-weight: 600;
        color: #36394a;
        text-align: center;
      }

      .el-table {
        width: calc(100% - 40px);
        height: calc(100% - 78px);
        margin: 0 20px;
      }
    }
  }
}
</style>
