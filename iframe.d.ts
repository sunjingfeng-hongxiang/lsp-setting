/// <reference types="vue-router" />

interface Window {
  globalData?: {
    headerHeight: number
    tokenKey: string
    parentRouter: import('vue-router').Router
    loginPath: string
    redirectKey: string
    attentionKey: string
    ElMessage: import('element-plus/es/utils').SFCInstallWithContext<import('element-plus').Message>
    darkKey: string
  }
}
