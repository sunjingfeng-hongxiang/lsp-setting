const locale = {
  months: [
    '一月',
    '二月',
    '三月',
    '四月',
    '五月',
    '六月',
    '七月',
    '八月',
    '九月',
    '十月',
    '十一月',
    '十二月'
  ],
  monthsShort: [
    '1月',
    '2月',
    '3月',
    '4月',
    '5月',
    '6月',
    '7月',
    '8月',
    '9月',
    '10月',
    '11月',
    '12月'
  ],
  weekdays: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
  weekdaysShort: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'],
  weekdaysMin: ['日', '一', '二', '三', '四', '五', '六'],
  firstDayOfWeek: 1,
  firstWeekContainsDate: 4,
  meridiemParse: /上午|下午/,
  meridiem: function meridiem(hour: number) {
    if (hour < 12) {
      return '上午'
    }

    return '下午'
  },
  isPM: function isPM(input: string) {
    return input === '下午'
  }
}
export const langObj = {
  formatLocale: locale,
  yearFormat: 'YYYY年',
  monthFormat: 'MMM',
  monthBeforeYear: false
}

export const dateFormat1 = 'YYYYMMDDHHmm' // 分钟参数

export const dateFormat2 = 'YYYY-MM-DD HH:mm' // 分钟展示

export const dateFormat3 = 'YYYYMMDDHHmmss' // 秒参数

export const dateFormat4 = 'YYYY-MM-DD HH:mm:ss' // 秒展示

export const dateFormat5 = 'YYYYMMDDHH' // 小时参数

export const dateFormat6 = 'YYYY-MM-DD HH' // 小时展示

export const dateFormat7 = 'YYYYMMDD' // 日参数

export const dateFormat8 = 'YYYY-MM-DD' // 日展示

export const dateFormat9 = 'YYYYMM' // 月参数

export const dateFormat10 = 'YYYY-MM' // 月展示
