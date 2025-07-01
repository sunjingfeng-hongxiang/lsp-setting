import router from '@/router'

export type IPage = 'case' | 'history' | 'monitor' | 'chart-table1' | 'chart-table2'

type INavigation = {
  label: string
  routeName?: IPage
  children?: INavigation
}[]

export const getRoutesList = (): INavigation => [
  // {
  //   label: '个例查询',
  //   routeName: 'case'
  // },
  // {
  //   label: '历史回算',
  //   routeName: 'history'
  // },
  // {
  //   label: '监控日志',
  //   routeName: 'monitor'
  // },
  {
    label: '短时强降水',
    routeName: 'chart-table1'
  },
  {
    label: '冰雹',
    routeName: 'chart-table2'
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
