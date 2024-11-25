<template>
  <div class="case g-page" v-loading="loading">
    <div class="top">
      <p class="g-decorate">{{ getLabel() }}</p>
      <ul class="filter">
        <li class="left">
          <span>雷达台站：</span>
          <el-tree-select
            v-model="filterData.stationNoList"
            :data="stationNoOptions"
            multiple
            collapse-tags
            collapse-tags-tooltip
            show-checkbox
            clearable
            :default-expanded-keys="['全部']" />
          <span>灾害标签：</span>
          <el-select
            v-model="filterData.disasterTags"
            clearable
            filterable
            multiple
            collapse-tags
            collapse-tags-tooltip>
            <el-option
              v-for="(item, index) in disasterTaglList"
              :key="index"
              :label="item.dataContent"
              :value="item.dataId" />
          </el-select>
          <span>个例开始时间：</span>
          <el-date-picker
            v-model="filterData.startTime"
            type="datetime"
            :format="dateFormat2"
            :value-format="dateFormat1"
            placeholder="请选择" />
          <span>个例结束时间：</span>
          <el-date-picker
            v-model="filterData.endTime"
            type="datetime"
            :format="dateFormat2"
            :value-format="dateFormat1"
            placeholder="请选择" />
        </li>
        <li class="right">
          <el-button type="primary" @click="getDataList">查询</el-button>
          <el-button type="warning" @click="resetFilter">重置</el-button>
        </li>
      </ul>
    </div>
    <el-table :data="dataList" border>
      <el-table-column label="序号" width="60" align="center">
        <template #default="{ row }: { row: ICase }">
          <span>{{
            (pageNum - 1) * pageSize +
            (dataList?.findIndex(item => item.monitorId === row.monitorId) ?? 0) +
            1
          }}</span>
        </template>
      </el-table-column>
      <el-table-column label="个例名称" align="center">
        <template #default="{ row }: { row: ICase }">
          <span>{{
            `${(row.caseStartTime && dayjs(row.caseStartTime).format(dateFormat2)) || ''}--${
              (row.caseEndTime && dayjs(row.caseEndTime).format(dateFormat2)) || ''
            }--${row.disasterTag ?? ''}--${row.stationName ?? ''}`
          }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="monitorId" label="个例ID" align="center" />
      <el-table-column prop="stationName" label="站名" align="center" />
      <el-table-column prop="stationNo" label="站号" align="center" />
      <el-table-column prop="disasterTag" label="灾害标签" align="center" />
      <el-table-column label="个例开始时间" align="center">
        <template #default="{ row }: { row: ICase }">
          <span>{{
            (row.caseStartTime && dayjs(row.caseStartTime).format(dateFormat2)) || ''
          }}</span>
        </template>
      </el-table-column>
      <el-table-column label="个例结束时间" align="center">
        <template #default="{ row }: { row: ICase }">
          <span>{{ (row.caseEndTime && dayjs(row.caseEndTime).format(dateFormat2)) || '' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="100" align="center">
        <template #default="{ row }: { row: ICase }">
          <el-button type="primary" link @click="detail(row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      v-model:current-page="pageNum"
      v-model:page-size="pageSize"
      :page-sizes="[10, 20, 50, 100]"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total" />
  </div>
</template>

<script setup lang="ts">
import type { IPickResponse } from '@/common/axios'
import { dateFormat1, dateFormat2 } from '@/common/date'
import { getLabel } from '@/components/Layout/Navigation/const'
import { dayjs } from 'element-plus'
import type { ICase } from './const'
import { initFilterData } from './const'
import { getStationNoOptionsApi } from '@/apis/station'
import { getDataListApi } from '@/apis/case'
import { getDisasterTaglListApi } from '@/apis/history'
import { iframeGlobalData } from '@/iframe'
import { getElMessage } from '@/common/utils'

// 筛选区
const filterData = ref(initFilterData())
const stationNoOptions = ref<IPickResponse<typeof getStationNoOptionsApi>>()
const disasterTaglList = ref<IPickResponse<typeof getDisasterTaglListApi>>([])
const getRadarAreaList = async () => {
  try {
    const { data: res } = await getStationNoOptionsApi()
    stationNoOptions.value = res
  } catch (error: any) {
    console.error(error)
  }
}
getRadarAreaList()
const getDisasterTaglList = async () => {
  try {
    const { data: res } = await getDisasterTaglListApi()
    disasterTaglList.value = res
  } catch (error: any) {
    console.error(error)
  }
}
getDisasterTaglList()
const resetFilter = () => {
  filterData.value = initFilterData()
  getDataList()
}

// 列表
const total = ref(0)
const pageNum = ref(1)
const pageSize = ref(10)
const dataList = ref<IPickResponse<typeof getDataListApi>['records']>()
const loading = ref(false)
watch([pageNum, pageSize], getDataList, {
  immediate: true,
  deep: true
})
async function getDataList() {
  loading.value = true
  try {
    const { data: res } = await getDataListApi({
      pageNum: pageNum.value,
      pageSize: pageSize.value,
      ...filterData.value
    })
    total.value = res.total
    dataList.value = res.records
  } catch (error: any) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

// 查看
const detail = (data: ICase) => {
  if (iframeGlobalData) {
    iframeGlobalData.parentRouter.push({
      path: 'station',
      query: { his: `${data.stationNo}_${data.caseStartTime}00_${data.caseEndTime}00` }
    })
  } else {
    getElMessage().warning('查看失败，此项目需集成在父项目中！')
  }
}
</script>

<style scoped lang="scss">
.case {
  display: flex;
  flex-direction: column;

  > .top {
    display: flex;
    align-items: center;
    padding: 8px 0;
    font-weight: 700;
    color: var(--g-text-color-2);

    > .filter {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      width: 0;
      margin-left: 12px;

      > .left {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: -8px;

        > span {
          margin: 6px 10px 8px 24px;
        }

        > .el-select {
          width: 200px;
          height: 32px;
          margin-bottom: 8px;
        }
      }

      > .right {
        flex-shrink: 0;
      }
    }
  }

  > .el-table {
    flex: 1;
    height: 0;
    margin: 8px 0;

    .button-icon {
      padding: 4px;
    }
  }

  > .el-pagination {
    position: relative;
    justify-content: flex-end;

    :deep(> .el-pagination__total) {
      position: absolute;
      left: 50%;
      transform: translateX(-100%);
    }

    :deep(> .el-pagination__sizes) {
      position: absolute;
      left: 50%;
    }
  }
}
</style>
