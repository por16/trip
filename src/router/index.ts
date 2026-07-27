import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/components/Greeting.vue'),
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: () => import('@/components/Calendar.vue'),
  },
  {
    path: '/activities',
    name: 'activities',
    component: () => import('@/components/Activities.vue'),
  },
  {
    path: '/food',
    name: 'food',
    component: () => import('@/components/Food.vue'),
  },
  {
    path: '/places',
    name: 'places',
    component: () => import('@/components/Places.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
