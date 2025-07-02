import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '@/components/Layout/Layout.vue'
import { CONFIG } from '@/common/const'
import { loginPath } from '@/views/login/const'

declare module 'vue-router' {
  interface RouteMeta {
    usePathKey1?: boolean
    usePathKey2?: boolean
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: loginPath,
    name: 'login',
    component: () => import('@/views/login/login.vue')
  },
  {
    path: '/',
    name: 'layout',
    component: Layout,
    redirect: '/chart-table1',
    children: [
      // {
      //   path: 'case',
      //   name: 'case',
      //   component: () => import('@/views/case/case.vue')
      // },
      // {
      //   path: 'history',
      //   name: 'history',
      //   component: () => import('@/views/history/history.vue')
      // },
      // {
      //   path: 'monitor',
      //   name: 'monitor',
      //   component: () => import('@/views/monitor/monitor.vue')
      // },
      {
        path: 'chart-table1',
        name: 'chart-table1',
        component: () => import('@/views/chart-table/chart-table.vue'),
        meta: {
          pageName: '短时强降水'
        }
      },
      {
        path: 'chart-table2',
        name: 'chart-table2',
        component: () => import('@/views/chart-table/chart-table.vue'),
        meta: {
          pageName: '冰雹'
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/not-found/not-found.vue')
  }
]

const router = createRouter({
  history: createWebHistory(CONFIG.basePath),
  routes
})

export default router
