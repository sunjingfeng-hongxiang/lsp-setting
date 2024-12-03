import { getToken, setToken } from '@/common/utils'
import router from './index'
import { loginPath, redirectKey } from '@/views/login/const'
import { iframeGlobalData } from '@/iframe'
import { loginApi } from '@/apis/user'
import { useSystemStore } from '@/stores/system'

router.beforeEach(async to => {
  if (!getToken() && useSystemStore().$state.embedded) {
    try {
      const { data: res } = await loginApi({
        username: 'admin',
        password: 'lnsy2024!@#'
      })
      setToken('Bearer ' + res)
    } catch (error: any) {
      console.error(error)
    }
  }
  if (getToken()) {
    if (to.path === loginPath) {
      return '/'
    } else {
      return true
    }
  } else {
    if (to.path === loginPath) {
      return true
    } else {
      if (iframeGlobalData) {
        const parentRouter = iframeGlobalData.parentRouter
        const parentRoute = parentRouter.currentRoute.value
        parentRouter.push({
          path: loginPath,
          query: parentRoute?.path === '/' ? {} : { [redirectKey]: parentRoute?.path }
        })
        return true
      } else {
        return {
          path: loginPath,
          query: to.path === '/' ? {} : { [redirectKey]: to.path }
        }
      }
    }
  }
})
