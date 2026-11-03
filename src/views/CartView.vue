<script setup>
import { RouterLink } from 'vue-router'
import { useCart } from '../composables/useCart'
import { formatCurrency } from '../data/products'
import CartItem from '../components/CartItem.vue'

const {
  cart,
  removeFromCart,
  updateQuantity,
  clearCart,
  subtotal,
  shippingFee,
  total,
  freeShippingThreshold,
  remainingForFreeShipping
} = useCart()
</script>

<template>
  <div class="min-h-screen bg-[#FAF5FF] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <!-- Page Title -->
      <div>
        <span class="text-xs font-bold uppercase tracking-widest text-pink-600">
          .Mua sắm
        </span>
        <h1 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
          Giỏ hàng của bạn
        </h1>
      </div>

      <!-- Main Cart Layout Grid (Items + Summary) -->
      <div v-if="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Cart Items List (Col 8) -->
        <div class="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-lg space-y-6">
          
          <!-- Free shipping progress bar -->
          <div class="bg-purple-50 p-4 rounded-2xl border border-purple-100">
            <div class="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
              <span v-if="remainingForFreeShipping > 0" class="text-violet-900">
                Mua thêm <strong class="text-pink-600">{{ formatCurrency(remainingForFreeShipping) }}</strong> để được <strong>MIỄN PHÍ VẬN CHUYỂN</strong>
              </span>
              <span v-else class="text-emerald-700 font-bold flex items-center gap-1.5">
                🎉 Đơn hàng của bạn đủ điều kiện Miễn phí vận chuyển toàn quốc!
              </span>
            </div>
            
            <!-- Progress Bar Line -->
            <div class="w-full h-2.5 bg-purple-200/60 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-violet-600 to-pink-500 rounded-full transition-all duration-500"
                :style="{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }"
              ></div>
            </div>
          </div>

          <!-- Items Table -->
          <div class="divide-y divide-purple-100">
            <CartItem
              v-for="item in cart"
              :key="item.product.id"
              :item="item"
              @update-quantity="updateQuantity"
              @remove="removeFromCart"
            />
          </div>

          <!-- Bottom Actions inside Cart Box -->
          <div class="pt-4 flex items-center justify-between">
            <RouterLink
              to="/shop"
              class="text-xs sm:text-sm font-bold text-violet-700 hover:text-violet-800 flex items-center gap-1.5"
            >
              <span>← Tiếp tục mua sắm</span>
            </RouterLink>

            <button
              @click="clearCart"
              class="text-xs text-slate-400 hover:text-red-500 font-medium transition-colors"
            >
              Xóa toàn bộ giỏ hàng
            </button>
          </div>

        </div>

        <!-- Order Summary Sidebar (Col 4) -->
        <div class="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-lg space-y-6 sticky top-28">
          
          <h2 class="text-lg font-black text-slate-900 tracking-tight pb-4 border-b border-slate-100">
            Tóm tắt đơn hàng
          </h2>

          <div class="space-y-3 text-sm">
            <div class="flex items-center justify-between text-slate-600">
              <span>Tạm tính</span>
              <span class="font-bold text-slate-900">{{ formatCurrency(subtotal) }}</span>
            </div>

            <div class="flex items-center justify-between text-slate-600">
              <span>Phí vận chuyển</span>
              <span v-if="shippingFee === 0" class="font-bold text-emerald-600">Miễn phí</span>
              <span v-else class="font-bold text-slate-900">{{ formatCurrency(shippingFee) }}</span>
            </div>

            <div class="pt-4 border-t border-slate-100 flex items-baseline justify-between">
              <span class="text-base font-bold text-slate-900">Tổng cộng</span>
              <div class="text-right">
                <span class="text-2xl font-black text-violet-700">{{ formatCurrency(total) }}</span>
                <div class="text-[10px] text-slate-400">(Đã bao gồm VAT nếu có)</div>
              </div>
            </div>
          </div>

          <!-- Checkout CTA Button -->
          <RouterLink
            to="/checkout"
            class="w-full py-4 px-6 rounded-full bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold text-base shadow-xl shadow-violet-600/25 transition-all flex items-center justify-center gap-2 text-center"
          >
            <span>Tiến hành thanh toán</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </RouterLink>

          <!-- Safe checkout badges -->
          <div class="pt-4 border-t border-slate-100 text-xs text-slate-400 space-y-2">
            <div class="flex items-center gap-2">
              <span class="text-emerald-500 font-bold">✓</span>
              <span>Giao hàng nhanh từ 2 - 4 ngày làm việc</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-emerald-500 font-bold">✓</span>
              <span>Hỗ trợ thanh toán khi nhận hàng (COD)</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-emerald-500 font-bold">✓</span>
              <span>Được kiểm tra hàng trước khi thanh toán</span>
            </div>
          </div>

        </div>

      </div>

      <!-- Empty Cart State -->
      <div v-else class="bg-white rounded-3xl p-12 sm:p-16 text-center border border-purple-100 shadow-md space-y-6 max-w-2xl mx-auto">
        <div class="w-24 h-24 mx-auto rounded-full bg-purple-50 text-purple-400 flex items-center justify-center text-5xl">
          🛒
        </div>
        
        <div class="space-y-2">
          <h2 class="text-2xl font-black text-slate-900 tracking-tight">
            Giỏ hàng của bạn đang trống
          </h2>
          <p class="text-slate-500 text-sm max-w-md mx-auto">
            Hãy khám phá các phiên bản bài kết nối cảm xúc của ChatterDeck để bắt đầu những cuộc trò chuyện thú vị nhé!
          </p>
        </div>

        <div>
          <RouterLink
            to="/shop"
            class="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm shadow-lg shadow-violet-600/25 transition-all hover:scale-105"
          >
            <span>Khám phá cửa hàng ngay</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </RouterLink>
        </div>
      </div>

    </div>
  </div>
</template>

