/* eslint-disable arrow-body-style */
import { request } from '@/common/axios'
import { dateFormat1, dateFormat2 } from '@/common/date'
import type { ICase } from '@/views/query/const'
import { dayjs } from 'element-plus'

// export const mockApi = () => {
//   return request<string>({
//     url: '/login',
//     method: 'get',
//     data: {
//       username: 'admin',
//       password: 123456
//     }
//   }).then(res => {
//     // 数据处理
//     return res
//   })
// }

// 获取数据列表
export const getDataListApi = (params: {
  stationNoList: string[]
  disasterTags: string[]
  startTime: string
  endTime: string
  pageNum: number
  pageSize: number
}) => {
  return request<{
    total: number
    records: ICase[]
  }>({
    url: '/stationHistory/selectPage',
    method: 'post',
    params: {
      stationNo: params.stationNoList.join(),
      disaster_tag_ids: params.disasterTags.join(),
      beginDate: (params.startTime && dayjs(params.startTime).format(dateFormat2)) || '',
      endDate: (params.endTime && dayjs(params.endTime).format(dateFormat2)) || '',
      pageNum: params.pageNum,
      pageSize: params.pageSize
    }
  }).then(res => {
    res.data.records =
      res.data.records?.map((item: any, index) => ({
        monitorId: String(item.id ?? index),
        disasterTag: item.disaster_tag,
        stationName: item.station_name,
        stationNo: item.station_no,
        caseStartTime:
          (item.back_begin_time &&
            dayjs(item.back_begin_time).add(8, 'hour').format(dateFormat1)) ||
          '',
        caseEndTime:
          (item.back_end_time && dayjs(item.back_end_time).add(8, 'hour').format(dateFormat1)) || ''
      })) ?? []
    return res
  })
}
