import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login.vue'),
      meta: { title: '登录', public: true },
    },
    {
      path: '/',
      redirect: '/dashboard',
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('@/views/dashboard/index.vue'),
      meta: { title: '总览' },
    },
    {
      path: '/kapis/users',
      name: 'kapis-users',
      component: () => import('@/views/kapis/users/index.vue'),
      meta: { title: 'kapis · 用户列表' },
    },
    {
      path: '/kapis/api-catalog',
      name: 'kapis-api-catalog',
      component: () => import('@/views/kapis/api-catalog/index.vue'),
      meta: { title: 'kapis · API 目录' },
    },
    {
      path: '/kapis/providers',
      name: 'kapis-providers',
      component: () => import('@/views/kapis/providers/index.vue'),
      meta: { title: 'kapis · 供应商配置' },
    },
    {
      path: '/kapis/revenue',
      name: 'kapis-revenue',
      component: () => import('@/views/kapis/revenue/index.vue'),
      meta: { title: 'kapis · 收入报表' },
    },
    {
      path: '/kaimier/content',
      name: 'kaimier-content',
      component: () => import('@/views/kaimier/content/index.vue'),
      meta: { title: 'kaimier · 内容管理' },
    },
  ],
})

// auth guard: 无 token 则跳转登录页
router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  if (!to.meta.public && !token) {
    return { name: 'login' }
  }
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Kaimier Admin'
  document.title = title
})
