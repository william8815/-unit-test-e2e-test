import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/posts',
    component: () => import('@/components/Posts.vue')
  },
  {
    path: '/',
    component: () => import('@/components/PostHome.vue')
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes: routes
})

export { routes }

export default router