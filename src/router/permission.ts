import { getToken, setToken } from '@/common/utils'
import router from './index'
import { loginPath, redirectKey } from '@/views/login/const'
import { iframeGlobalData } from '@/iframe'
import { loginApi } from '@/apis/user'

router.beforeEach(async to => {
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
        // 应该在首页把embedded存到状态管理里，以后用状态管理里的数据来判断
        if (router.currentRoute.value.query.embedded) {
          try {
            const { data: res } = await loginApi({
              username: 'admin',
              password: 'lnsy2024!@#'
            })
            setToken('Bearer ' + res)
          } catch (error: any) {
            console.error(error)
          }
          return true
        } else {
          return {
            path: loginPath,
            query: to.path === '/' ? {} : { [redirectKey]: to.path }
          }
        }
      }
    }
  }
})
