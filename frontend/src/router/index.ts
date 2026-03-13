import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: { title: 'nav.dashboard' },
  },
  {
    path: '/regional',
    name: 'regional',
    component: () => import('@/views/RegionalView.vue'),
    meta: { title: 'nav.regional' },
  },
  {
    path: '/industry',
    name: 'industry',
    component: () => import('@/views/IndustryView.vue'),
    meta: { title: 'nav.industry' },
  },
  {
    path: '/jobs',
    name: 'jobs',
    component: () => import('@/views/JobsView.vue'),
    meta: { title: 'nav.jobs' },
  },
  {
    path: '/skills',
    name: 'skills',
    component: () => import('@/views/SkillsView.vue'),
    meta: { title: 'nav.skills' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
