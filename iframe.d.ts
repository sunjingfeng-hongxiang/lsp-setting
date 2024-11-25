/// <reference types="vue-router" />

interface Window {
  globalData?: {
    headerHeight: number
    tokenKey: string
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    parentRouter: import('vue-router').Router
    getPageSrc: (page: IPage, index: number) => string
    loginPath: string
    redirectKey: string
    attentionKey: string
    // eslint-disable-next-line @typescript-eslint/consistent-type-imports
    ElMessage: import('element-plus/es/utils').SFCInstallWithContext<import('element-plus').Message>
  }
}
