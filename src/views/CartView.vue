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
  <div class="min-h-screen bg-[#FAFAFA] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <!-- Page Title -->
      <div>
        <div class="inline-block px-3 py-1 bg-[#C8102E] text-white text-[10px] font-black uppercase tracking-widest rounded-xs mb-2">
          GIỎ HÀNG
        </div>
        <h1 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
          DANH SÁCH BỘ BÀI ĐÃ CHỌN
        </h1>
      </div>

      <!-- Main Cart Layout Grid (Items + Summary) -->
      <div v-if="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Cart Items List (Col 8) -->
        <div class="lg:col-span-8 bg-white border-2 border-black rounded-lg p-6 sm:p-8 shadow-wnrs space-y-6">
          
          <!-- Free shipping progress bar -->
          <div class="bg-neutral-50 p-4 border border-black/10 rounded-xs">
            <div class="flex items-center justify-between text-xs font-black uppercase tracking-wider mb-2">
              <span v-if="remainingForFreeShipping > 0" class="text-black">
                MUA THÊM <strong class="text-[#C8102E]">{{ formatCurrency(remainingForFreeShipping) }}</strong> ĐỂ ĐƯỢC <strong>MIỄN PHÍ VẬN CHUYỂN</strong>
              </span>
              <span v-else class="text-[#C8102E] font-black flex items-center gap-1.5">
                🎉 BẠN ĐÃ ĐỦ ĐIỀU KIỆN MIỄN PHÍ VẬN CHUYỂN TOÀN QUỐC!
              </span>
            </div>
            
            <!-- Progress Bar Line -->
            <div class="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
              <div
                class="h-full bg-[#C8102E] transition-all duration-500"
                :style="{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }"
              ></div>
            </div>
          </div>

          <!-- Items Table -->
          <div class="divide-y divide-black/10">
            <CartItem
              v-for="item in cart"
              :key="item.product.id"
              :item="item"
              @update-quantity="updateQuantity"
              @remove="removeFromCart"
            />
          </div>

          <!-- Bottom Actions inside Cart Box -->
          <div class="pt-4 flex items-center justify-between border-t border-black/10">
            <RouterLink
              to="/shop"
              class="text-xs font-black uppercase tracking-widest text-black hover:text-[#C8102E] flex items-center gap-1.5"
            >
              <span>← TIẾP TỤC MUA SẮM</span>
            </RouterLink>

            <button
              @click="clearCart"
              class="text-xs font-black uppercase tracking-wider text-neutral-400 hover:text-[#C8102E] transition-colors cursor-pointer"
            >
              XÓA TOÀN BỘ GIỎ HÀNG
            </button>
          </div>

        </div>

        <!-- Order Summary Sidebar (Col 4) -->
        <div class="lg:col-span-4 bg-white border-2 border-black rounded-lg p-6 sm:p-8 shadow-wnrs space-y-6 sticky top-28">
          
          <h2 class="text-base font-black uppercase tracking-widest text-black pb-4 border-b-2 border-black">
            TÓM TẮT ĐƠN HÀNG
          </h2>

          <div class="space-y-3 text-xs uppercase font-bold tracking-wider">
            <div class="flex items-center justify-between text-neutral-600">
              <span>TẠM TÍNH</span>
              <span class="font-black text-black">{{ formatCurrency(subtotal) }}</span>
            </div>

            <div class="flex items-center justify-between text-neutral-600">
              <span>PHÍ VẬN CHUYỂN</span>
              <span v-if="shippingFee === 0" class="font-black text-[#C8102E]">MIỄN PHÍ</span>
              <span v-else class="font-black text-black">{{ formatCurrency(shippingFee) }}</span>
            </div>

            <div class="pt-4 border-t-2 border-black flex items-baseline justify-between">
              <span class="text-sm font-black text-black">TỔNG CỘNG</span>
              <div class="text-right">
                <span class="text-2xl font-black text-[#C8102E]">{{ formatCurrency(total) }}</span>
                <div class="text-[9px] text-neutral-400 font-mono">(ĐÃ BAO GỒM VAT)</div>
              </div>
            </div>
          </div>

          <!-- Checkout CTA Button -->
          <RouterLink
            to="/checkout"
            class="w-full py-4 bg-[#C8102E] hover:bg-black text-white text-xs font-black uppercase tracking-widest rounded-xs border-2 border-black shadow-wnrs transition-colors flex items-center justify-center gap-2 text-center block"
          >
            <span>TIẾN HÀNH THANH TOÁN →</span>
          </RouterLink>

          <!-- Security Badges -->
          <div class="pt-2 text-center space-y-2 border-t border-black/10">
            <div class="flex items-center justify-center gap-4 text-[10px] font-black uppercase text-neutral-500">
              <span>🔒 BẢO MẬT 100%</span>
              <span>⚡ GIAO NHANH 2-3 NGÀY</span>
            </div>
            <p class="text-[10px] text-neutral-400 font-mono">
              Hỗ trợ thanh toán khi nhận hàng (COD) hoặc Chuyển khoản ngân hàng.
            </p>
          </div>

        </div>

      </div>

      <!-- Empty Cart State -->
      <div v-else class="text-center py-20 bg-white border-2 border-black rounded-lg p-8 space-y-6 shadow-wnrs max-w-xl mx-auto">
        <div class="w-16 h-16 mx-auto bg-neutral-100 border-2 border-black flex items-center justify-center text-2xl font-bold">
          🎴
        </div>
        <div class="space-y-2">
          <h2 class="text-2xl font-black uppercase tracking-tight text-black">
            GIỎ HÀNG CỦA BẠN ĐANG TRỐNG
          </h2>
          <p class="text-xs text-neutral-500 uppercase tracking-wider">
            Bạn chưa chọn bộ bài nào. Hãy khám phá ngay để bắt đầu những cuộc trò chuyện đáng nhớ!
          </p>
        </div>
        <RouterLink
          to="/shop"
          class="inline-block px-8 py-3.5 bg-black hover:bg-[#C8102E] text-white text-xs font-black uppercase tracking-widest rounded-xs border-2 border-black transition-colors shadow-wnrs"
        >
          KHÁM PHÁ CỬA HÀNG →
        </RouterLink>
      </div>

    </div>
  </div>
</template>
