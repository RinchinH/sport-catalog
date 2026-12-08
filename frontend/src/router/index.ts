import { createRouter, createWebHistory } from 'vue-router'
import { restoreSession, user } from '../stores/auth'
import AuthView from '../views/AuthView.vue'
import ProductsView from '../views/ProductsView.vue'
import OrdersView from '../views/OrdersView.vue'
import AdminView from '../views/AdminView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/products' },
    { path: '/login', component: AuthView },
    { path: '/register', component: AuthView },
    { path: '/products', component: ProductsView },
    { path: '/orders', component: OrdersView, meta: { requiresAuth: true } },
    { path: '/admin', component: AdminView, meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/:pathMatch(.*)*', redirect: '/products' }
  ]
})

router.beforeEach(async (to) => {
  await restoreSession()
  if (to.meta.requiresAuth && !user.value) return '/login'
  if (to.meta.requiresAdmin && user.value?.role !== 'admin') return '/products'
  if (user.value && (to.path === '/login' || to.path === '/register')) return '/products'
})
export default router
