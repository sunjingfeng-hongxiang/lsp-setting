import { request } from '@/common/axios'
import { dayjs } from 'element-plus'

type lasttime = {
  area: string
  dataType: string
}

type thunderstorm = {
  checkType: string
  forecastTimeliness: string
  spaceArea: string
  startTime: string
  endTime?: string
}

//获取最新时间
export function getLastTime(params: lasttime) {
  return request<any>({
    url: '/common/getInfo',
    method: 'get',
    params: params
  }).then(res => {
    res.data = {
      time: dayjs(res.data.tddNewtime).format('YYYYMMDDHHmm'),
      flat: res.data.tddFlat,
      tlat: res.data.tddTlat,
      flon: res.data.tddFlon,
      tlon: res.data.tddTlon,
      tdiff: res.data.tddDiff
    }
    return res
  })
}

// 短时强降水
export function getRain(params: thunderstorm) {
  return request({
    url: '/check/getStormListByDate',
    params: params,
    method: 'get'
  }).then(res => res)
}

// 冰雹
export function getThunderstorm(params: thunderstorm) {
  return request({
    url: '/check/getStormListByDate',
    params: params,
    method: 'get'
  }).then(res => res)
}
