import { iframeGlobalData } from '@/iframe'

export const tokenKey = iframeGlobalData?.tokenKey ?? 'token-convection-case'

export const loginPath = iframeGlobalData?.loginPath ?? '/login'

export const redirectKey = iframeGlobalData?.redirectKey ?? 'redirect'
