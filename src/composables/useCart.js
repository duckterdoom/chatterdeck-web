import { ref, computed, watch } from 'vue'
import { products } from '../data/products'

const CART_STORAGE_KEY = 'chatterdeck_cart_data_v1'

const loadCart = () => {
  if (typeof window === 'undefined') return []
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    // Sync each cart item with latest product catalog data (price, image, name)
    return parsed.map(item => {
      const fresh = products.find(p => p.id === item.product?.id)
      return fresh ? { ...item, product: fresh } : item
    })
  } catch (e) {
    console.error('Failed to load cart from storage', e)
    return []
  }
}

const cart = ref(loadCart())
const toastMessage = ref('')
let toastTimer = null

// Persist cart to localStorage whenever it changes
if (typeof window !== 'undefined') {
  watch(
    cart,
    (newCart) => {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newCart))
      } catch (e) {
        console.error('Failed to save cart to storage', e)
      }
    },
    { deep: true }
  )
}

export function useCart() {
  const hideToast = () => {
    toastMessage.value = ''
    if (toastTimer) clearTimeout(toastTimer)
  }

  const showToast = (message) => {
    toastMessage.value = message
    if (toastTimer) clearTimeout(toastTimer)
    toastTimer = setTimeout(() => {
      toastMessage.value = ''
    }, 4500)
  }

  const addToCart = (product, quantity = 1) => {
    const qty = Math.max(1, parseInt(quantity) || 1)
    const existingIndex = cart.value.findIndex(item => item.product.id === product.id)
    if (existingIndex > -1) {
      cart.value[existingIndex].quantity += qty
    } else {
      cart.value.push({
        product,
        quantity: qty
      })
    }
    showToast(`Đã thêm "${product.name}" vào giỏ hàng!`)
  }

  const removeFromCart = (productId) => {
    const item = cart.value.find(item => item.product.id === productId)
    if (item) {
      cart.value = cart.value.filter(item => item.product.id !== productId)
      showToast(`Đã xóa sản phẩm khỏi giỏ hàng`)
    }
  }

  const updateQuantity = (productId, quantity) => {
    const item = cart.value.find(item => item.product.id === productId)
    if (item) {
      const parsed = parseInt(quantity)
      if (parsed <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = parsed
      }
    }
  }

  const clearCart = () => {
    cart.value = []
  }

  const itemCount = computed(() => {
    return cart.value.reduce((total, item) => total + item.quantity, 0)
  })

  const subtotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
  })

  // Free shipping for orders 300k and above, else 30k
  const shippingFee = computed(() => {
    if (subtotal.value === 0) return 0
    return subtotal.value >= 300000 ? 0 : 30000
  })

  const total = computed(() => {
    return subtotal.value + shippingFee.value
  })

  const freeShippingThreshold = 300000
  const remainingForFreeShipping = computed(() => {
    const rem = freeShippingThreshold - subtotal.value
    return rem > 0 ? rem : 0
  })

  return {
    cart,
    toastMessage,
    showToast,
    hideToast,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    shippingFee,
    total,
    freeShippingThreshold,
    remainingForFreeShipping
  }
}

