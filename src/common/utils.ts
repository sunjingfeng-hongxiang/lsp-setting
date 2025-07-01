import { tokenKey } from '@/views/login/const'
import { dayjs, ElMessage } from 'element-plus'
import copy from 'copy-to-clipboard'
import type { Directive } from 'vue'
import { iframeGlobalData } from '@/iframe'

export function setStorage(key: string, value: any, type: 'local' | 'session' = 'local') {
  const method = type === 'local' ? window.localStorage : window.sessionStorage
  try {
    value = JSON.stringify(value)
  } catch (error) {}
  method.setItem(key, value)
}

export function getStorage<T = any>(key: string, type: 'local' | 'session' = 'local'): T {
  const method = type === 'local' ? window.localStorage : window.sessionStorage
  let value: any = method.getItem(key)
  try {
    if (value) {
      value = JSON.parse(value)
    }
  } catch (error) {}
  return value
}

export function removeStorage(key: string, type: 'local' | 'session' = 'local') {
  const method = type === 'local' ? window.localStorage : window.sessionStorage
  method.removeItem(key)
}

export function clearStorage(type: 'local' | 'session' = 'local') {
  const method = type === 'local' ? window.localStorage : window.sessionStorage
  method.clear()
}

export function getToken() {
  return getStorage(tokenKey)
}

export function setToken(token: string) {
  setStorage(tokenKey, token)
}

export function removeToken() {
  removeStorage(tokenKey)
}

export const getImgSrc = (imgPath: string, imgName: string, imgType = 'png') =>
  new URL(`../${imgPath}/${imgName}.${imgType}`, import.meta.url).href

export const formatNum = (value: string, config?: { positive?: boolean; integer?: boolean }) => {
  let regular: RegExp | undefined
  if (config?.integer) {
    if (config.positive) {
      regular = /[^0-9]/g
    } else {
      regular = /[^0-9-]/g
    }
  } else {
    if (config?.positive) {
      regular = /[^0-9.]/g
    } else {
      regular = /[^0-9-.]/g
    }
  }
  value = value.replace(regular, '')
  if (!config?.integer) {
    value = value.replace('.', '#')
    value = value.replaceAll('.', '')
    value = value.replace('#', '.')
  }
  if (!config?.positive) {
    value = value.replace(/^-/, '#')
    value = value.replaceAll('-', '')
    value = value.replace('#', '-')
  }
  return value
}

export const onCopy = (text: string) => {
  if (copy(text)) {
    ElMessage.success('复制成功！')
  } else {
    ElMessage.warning('复制失败！')
  }
}

export const vDrag: Directive<HTMLElement, (HTMLElement | undefined)[] | undefined> = {
  mounted: (container, { value: noDragElList }) => {
    container.style.position = 'absolute'
    container.style.cursor = 'grab'
    container.onmousedown = event => {
      const disX = event.clientX - container.offsetLeft
      const disY = event.clientY - container.offsetTop
      document.onmousemove = event2 => {
        event2.preventDefault()
        const left = event2.clientX - disX
        const top = event2.clientY - disY
        container.style.margin = '0'
        container.style.left = left + 'px'
        container.style.top = top + 'px'
      }
      document.onmouseup = () => {
        document.onmousemove = null
        document.onmouseup = null
      }
    }
    noDrag(noDragElList)
  },
  updated: (container, { value: noDragElList }) => {
    noDrag(noDragElList)
  }
}
const noDrag = (elementList?: (HTMLElement | undefined)[]) => {
  elementList &&
    elementList.forEach(el => {
      if (el) {
        el.style.cursor = 'initial'
        el.onmousedown = event => {
          event.stopPropagation()
        }
      }
    })
}

export const getElMessage = () => iframeGlobalData?.ElMessage ?? ElMessage

//将时间加任意小时  format格式输出，为数字时从中截取n位 format2为输入时间格式
export const addhour = (
  time: string,
  num: number,
  format: string | number = 'YYYYMMDDHHmm',
  format2: string = 'YYYYMMDDHHmm',
  unit: dayjs.ManipulateType = 'hours'
) => {
  if (typeof format == 'number') {
    return dayjs(time, format2).add(num, unit).format(format2.substring(0, format))
  } else {
    return dayjs(time, format2).add(num, unit).format(format)
  }
}

//返回格式化的结果 保留num位小数
export function formateVal(value: any, num?: number, nul: string = '--') {
  if (isUndefind(value)) {
    return nul
  } else {
    if (isNaN(value)) {
      return value
    }
    return getFixed(Number(value), isUndefind(num) ? 5 : num)
  }
}

//将时间减任意小时  format格式输出，为数字时从中截取n位 format2为输入时间格式
export const subhour = (
  time: string,
  num: number,
  format: string | number = 'YYYYMMDDHHmm',
  format2: string = 'YYYYMMDDHHmm',
  unit: dayjs.ManipulateType = 'hours'
) => {
  if (typeof format == 'number') {
    return dayjs(time, format2).subtract(num, unit).format(format2.substring(0, format))
  } else {
    return dayjs(time, format2).subtract(num, unit).format(format)
  }
}

//将时间格式输出
export const timeFormat = (
  time: string,
  format: string = 'YYYY-MM-DD HH:mm',
  format2: string = 'YYYYMMDDHHmm'
) => dayjs(time, format2).format(format)

//用于判断数据是否为undefind null 999999
export function isUndefind(val: any) {
  if (val != 0 && (typeof val == 'undefined' || val > 999990 || !val || val < -9999)) {
    return true
  } else {
    return false
  }
}

//取小数位，不补0
export function getFixed(val: number, num: any) {
  if (isNumber(val)) {
    return parseFloat(val.toFixed(isUndefind(num) ? 2 : num))
  } else {
    return val
  }
}

//验证是否为数字
export function isNumber(value: any) {
  const patrn = /^(-)?\d+(\.\d+)?$/
  if (patrn.exec(value) == null || value == '') {
    return false
  } else {
    return true
  }
}
