<template>
  <div class="content2">
    <ConfirmDatePicker
      ref="confirmDatePicker1"
      :modelValue="startTime"
      @update:modelValue="changeStartTime"
      placeholder="请选择开始时间" />
    <ConfirmDatePicker
      ref="confirmDatePicker2"
      :modelValue="endTime"
      @update:modelValue="changeEndTime"
      placeholder="请选择结束时间" />
  </div>
</template>

<script setup lang="ts">
import { dateFormat1 } from '@/common/date'
import { dayjs } from 'element-plus'
import ConfirmDatePicker from './ConfirmDatePicker/ConfirmDatePicker.vue'
import { getElMessage } from '@/common/utils'

const startTime = ref('')
const endTime = ref('')
const confirmDatePicker1 = ref<InstanceType<typeof ConfirmDatePicker>>()
const confirmDatePicker2 = ref<InstanceType<typeof ConfirmDatePicker>>()
const changeStartTime = (value: string) => {
  if (dayjs(value).add(5, 'day').isBefore(dayjs(endTime.value))) {
    getElMessage().warning('最多支持5天范围内的历史回算！')
    confirmDatePicker1.value?.reset()
    return
  }
  if (dayjs(value).isAfter(dayjs(endTime.value))) {
    getElMessage().warning('开始时间不得晚于结束时间！')
    confirmDatePicker1.value?.reset()
    return
  }
  if (dayjs(value).isSame(dayjs(endTime.value))) {
    getElMessage().warning('开始时间不得与结束时间相同！')
    confirmDatePicker1.value?.reset()
    return
  }
  startTime.value = value
  if (value && !endTime.value) {
    endTime.value = dayjs(startTime.value).add(2, 'hour').format(dateFormat1)
  }
}
const changeEndTime = (value: string) => {
  if (dayjs(value).subtract(5, 'day').isAfter(dayjs(startTime.value))) {
    getElMessage().warning('最多支持5天范围内的历史回算！')
    confirmDatePicker2.value?.reset()
    return
  }
  if (dayjs(value).isBefore(dayjs(startTime.value))) {
    getElMessage().warning('结束时间不得早于开始时间！')
    confirmDatePicker2.value?.reset()
    return
  }
  if (dayjs(value).isSame(dayjs(startTime.value))) {
    getElMessage().warning('结束时间不得与开始时间相同！')
    confirmDatePicker2.value?.reset()
    return
  }
  endTime.value = value
  if (value && !startTime.value) {
    startTime.value = dayjs(endTime.value).subtract(2, 'hour').format(dateFormat1)
  }
}

defineExpose({
  dateTimeRange: computed(() => [startTime.value, endTime.value] as [string, string])
})
</script>

<style scoped lang="scss">
.content2 {
  padding: 18px 0;

  :deep(> .el-date-editor + .el-date-editor) {
    margin-left: 8px;
  }
}
</style>
