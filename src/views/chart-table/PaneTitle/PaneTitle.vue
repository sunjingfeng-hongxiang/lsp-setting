<template>
  <div class="pane-title">
    <div class="main">
      <img src="./title-icon.png" alt="" />
      <slot v-if="slots.title" name="title" />
      <span v-else>{{ title }}</span>
    </div>
    <div>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
}>()
const slots = useSlots()
</script>

<style scoped lang="scss">
.pane-title {
  display: flex;
  align-items: center;
  justify-content: space-between;

  // box-shadow: 0px 0px 8px 4px rgba(0, 0, 0, 0.04);
  height: 48px;
  padding: 0 16px;
  background: var(--hyy-paneTitle-bg);
  border-bottom: var(--hyy-paneTitle-border);

  .main {
    display: flex;
    gap: 8px;
    align-items: center;

    img {
      width: 4px;
      height: 18px;
    }

    span {
      font-family: 'Source Han Sans CN';
      font-size: 16px;
      font-weight: 600;
      color: var(--color-paneTitle-txt);
    }
  }
}
</style>
