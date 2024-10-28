<template>
  <el-date-picker
    class="confirm-date-picker"
    :modelValue="innerValue"
    @update:modelValue="innerValue = $event ?? ''"
    type="datetime"
    :format="dateFormat2"
    :value-format="dateFormat1"
    :placeholder="props.placeholder"
    :prefix-icon="Calendar"
    @change="onChange" />
</template>

<script setup lang="ts">
import { dateFormat1, dateFormat2 } from '@/common/date'
import { Calendar } from '@element-plus/icons-vue'

type IProps = {
  modelValue: string
  placeholder?: string
}

const props = withDefaults(defineProps<IProps>(), {})
const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const innerValue = ref(props.modelValue)
watch(
  () => props.modelValue,
  () => {
    innerValue.value = props.modelValue
  }
)
const onChange = () => {
  emit('update:modelValue', innerValue.value)
}
const reset = () => {
  innerValue.value = props.modelValue
}

defineExpose({
  reset
})
</script>

<style scoped lang="scss">
.confirm-date-picker {
  // 样式
}
</style>
