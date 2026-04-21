import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: () => import('../pages/LoginPage.vue')
  },
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: 'restaurant', name: 'RestaurantSetup', component: () => import('../pages/RestaurantSetupPage.vue') },
      { path: 'items', name: 'Items', component: () => import('../pages/ItemsPage.vue') },
      { path: 'orders', name: 'Orders', component: () => import('../pages/OrderPage.vue') },
      { path: 'invoice', name: 'Invoice', component: () => import('../pages/InvoicePage.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if (to.name !== 'Login' && !userStore.currentUser) {
    next({ name: 'Login' })
  } else if (to.name === 'Login' && userStore.currentUser) {
    next({ name: 'RestaurantSetup' })
  } else {
    next()
  }
})

export default router
