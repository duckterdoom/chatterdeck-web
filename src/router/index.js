import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: 'ChatterDeck - Biến khoảng lặng thành kết nối' }
  },
  {
    path: '/shop',
    name: 'Shop',
    component: () => import('../views/ShopView.vue'),
    meta: { title: 'Cửa hàng - ChatterDeck' }
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductView.vue'),
    meta: { title: 'Chi tiết sản phẩm - ChatterDeck' }
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('../views/CartView.vue'),
    meta: { title: 'Giỏ hàng - ChatterDeck' }
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('../views/CheckoutView.vue'),
    meta: { title: 'Thanh toán - ChatterDeck' }
  },
  {
    path: '/checkout/success',
    name: 'CheckoutSuccess',
    component: () => import('../views/CheckoutSuccess.vue'),
    meta: { title: 'Đặt hàng thành công - ChatterDeck' }
  },
  {
    path: '/tra-cuu-don-hang',
    name: 'OrderTracking',
    component: () => import('../views/OrderTrackingView.vue'),
    meta: { title: 'Tra cứu & Theo dõi đơn hàng - ChatterDeck' }
  },
  {
    path: '/theo-doi-don-hang',
    redirect: '/tra-cuu-don-hang'
  },
  {
    path: '/chinh-sach/giao-hang',
    name: 'ShippingPolicy',
    component: () => import('../views/ShippingPolicy.vue'),
    meta: { title: 'Chính sách giao hàng - ChatterDeck' }
  },
  {
    path: '/chinh-sach/doi-tra',
    name: 'ReturnPolicy',
    component: () => import('../views/ReturnPolicy.vue'),
    meta: { title: 'Chính sách đổi trả - ChatterDeck' }
  },
  {
    path: '/chinh-sach/bao-mat',
    name: 'PrivacyPolicy',
    component: () => import('../views/PrivacyPolicy.vue'),
    meta: { title: 'Chính sách bảo mật - ChatterDeck' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

router.afterEach((to) => {
  if (to.meta && to.meta.title) {
    document.title = to.meta.title
  }
})

export default router

