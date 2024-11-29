<template>
  <div class="layout">
    <div class="header">
      <div class="title">{{ CONFIG.appName }}</div>
      <Navigation />
      <!-- <div class="bottom" @click="toggleDark">
        <img :src="getImgSrc(imgPath, systemStore.dark ? 'apperance-dark' : 'apperance')" />
        <span>{{ systemStore.dark ? '浅色' : '深色' }}模式</span>
      </div> -->
    </div>
    <div class="main">
      <router-view v-slot="{ Component, route }">
        <keep-alive :include="['home']">
          <component
            :is="route.matched.find(item => item.name === 'layout') ? Component : undefined"
            :key="route.meta.usePathKey2 ? route.path : undefined" />
        </keep-alive>
      </router-view>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CONFIG } from '@/common/const'
import { RouterView } from 'vue-router'
import Navigation from './Navigation/Navigation.vue'
import { useSystemStore } from '@/stores/system'
import { toggleDark } from '@/common/dark'
import { getImgSrc } from '@/common/utils'
import { imgPath } from './const'
import { iframeGlobalData } from '@/iframe'

const route = useRoute()

// 页面标题空白
// 应该在首页把embedded存到状态管理里，以后用状态管理里的数据来判断
const headerHeight = route.query.embedded ? '0px' : `${iframeGlobalData?.headerHeight ?? 60}px`
</script>

<style scoped lang="scss">
/* stylelint-disable value-keyword-case */
.layout {
  display: flex;
  height: 100%;
  padding-top: v-bind(headerHeight);

  > .header {
    display: flex;
    flex-direction: column;
    width: 230px;
    background-color: var(--g-bg-2);

    > .title {
      height: 90px;
      font-size: 24px;
      font-weight: 600;
      line-height: 90px;
      color: var(--title-color);
      text-align: center;
    }

    > .bottom {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px 0;
      font-size: 18px;
      font-weight: 700;
      color: var(--title-color);
      letter-spacing: 8px;
      cursor: pointer;

      > img {
        margin-right: 8px;
      }
    }
  }

  > .main {
    flex: 1;
    width: 0;
  }
}

:root .layout {
  --title-color: #006aff;
}

:root.dark .layout {
  --title-color: #eceff8;
}
</style>
