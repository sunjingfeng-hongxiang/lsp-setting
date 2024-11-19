import router from '@/router'

type INavigation = {
  label: string
  routeName?: string
  children?: INavigation
}[]

export const getRoutesList = (): INavigation => [
  {
    label: '个例查询',
    routeName: 'case'
  },
  {
    label: '历史回算',
    routeName: 'history'
  },
  {
    label: '监控日志',
    routeName: 'monitor'
  }
]

export const getIndex = (navi = getRoutesList(), index = ''): string | undefined => {
  for (let i = 0; i < navi.length; i++) {
    const newIndex = index + `${index.length ? '-' : ''}${i}`
    if (navi[i].routeName === router.currentRoute.value.name) {
      return newIndex
    }
    if (navi[i].children?.length) {
      const result = getIndex(navi[i].children, newIndex)
      if (result) {
        return result
      }
    }
  }
}

export const getLabel = (navi = getRoutesList()): string => {
  for (let i = 0; i < navi.length; i++) {
    if (navi[i].routeName === router.currentRoute.value.name) {
      return navi[i].label
    }
    if (navi[i].children?.length) {
      const result = getLabel(navi[i].children)
      if (result) {
        return result
      }
    }
  }
  return ''
}

export const imgPath = 'components/Layout/Navigation/images'
