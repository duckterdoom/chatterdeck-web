<script setup>
import { RouterLink } from 'vue-router'
import { useCart } from '../composables/useCart'
import { formatCurrency } from '../data/products'
import CartItem from '../components/CartItem.vue'

const {
  cart,
  subtotal,
  shippingFee,
  total,
  freeShippingThreshold,
  remainingForFreeShipping,
  updateQuantity,
  removeFromCart,
  clearCart
} = useCart()
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] py-12 pb-28 lg:pb-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <!-- Page Title -->
      <div>
        <div class="inline-block px-3 py-1 bg-purple-100 text-[#7C3AED] text-[10px] font-black uppercase tracking-wider rounded-full mb-2">
          GIỎ HÀNG
        </div>
        <h1 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B]">
          DANH SÁCH BỘ BÀI ĐÃ CHỌN
        </h1>
      </div>

      <!-- Main Cart Layout Grid (Items + Summary) -->
      <div v-if="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Cart Items List (Col 8) -->
        <div class="lg:col-span-8 bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-6">
          
          <!-- Free shipping progress bar -->
          <div class="bg-purple-50/50 p-4 border border-purple-100 rounded-2xl">
            <div class="flex items-center justify-between text-xs font-black uppercase tracking-wider mb-2">
              <span v-if="remainingForFreeShipping > 0" class="text-[#1E1B4B]">
                MUA THÊM <strong class="text-[#7C3AED]">{{ formatCurrency(remainingForFreeShipping) }}</strong> ĐỂ ĐƯỢC <strong>MIỄN PHÍ VẬN CHUYỂN</strong>
              </span>
              <span v-else class="text-[#7C3AED] font-black flex items-center gap-1.5">
                🎉 BẠN ĐÃ ĐỦ ĐIỀU KIỆN MIỄN PHÍ GIAO HÀNG TOÀN QUỐC!
              </span>
            </div>
            
            <!-- Progress Bar Line -->
            <div class="w-full h-2.5 bg-neutral-200 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-[#7C3AED] to-[#EC4899] transition-all duration-500 rounded-full"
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
          <div class="pt-4 flex items-center justify-between border-t border-purple-100">
            <RouterLink
              to="/shop"
              class="text-xs font-black uppercase tracking-wider text-[#1E1B4B] hover:text-[#7C3AED] flex items-center gap-1.5"
            >
              <span>← TIẾP TỤC MUA SẮM</span>
            </RouterLink>

            <button
              @click="clearCart"
              class="text-xs font-black uppercase tracking-wider text-neutral-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              XÓA TOÀN BỘ GIỎ HÀNG
            </button>
          </div>

        </div>

        <!-- Order Summary Sidebar (Col 4) -->
        <div class="lg:col-span-4 bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-6 sticky top-28">
          
          <h2 class="text-base font-black uppercase tracking-wider text-[#1E1B4B] pb-4 border-b-2 border-purple-100">
            TÓM TẮT ĐƠN HÀNG
          </h2>

          <div class="space-y-3 text-xs uppercase font-bold tracking-wider">
            <div class="flex items-center justify-between text-neutral-600">
              <span>TẠM TÍNH TIỀN HÀNG</span>
              <span class="font-black text-[#1E1B4B] tabular-nums text-sm">{{ formatCurrency(subtotal) }}</span>
            </div>

            <!-- Clear Delivery Fee Breakdown (Khắc phục lỗi không thấy phí giao hàng) -->
            <div class="flex items-center justify-between text-neutral-600">
              <div class="flex flex-col">
                <span>PHÍ GIAO HÀNG TOÀN QUỐC</span>
                <span class="text-[10px] text-purple-600 font-normal lowercase">(freeship từ 300.000₫)</span>
              </div>
              <span v-if="shippingFee === 0" class="font-black text-emerald-600">MIỄN PHÍ</span>
              <span v-else class="font-black text-[#1E1B4B] tabular-nums text-sm">{{ formatCurrency(shippingFee) }}</span>
            </div>

            <div class="pt-4 border-t-2 border-purple-100 flex items-baseline justify-between bg-purple-50/70 p-3 rounded-2xl">
              <div>
                <span class="text-xs font-black text-[#1E1B4B] block">TỔNG CỘNG</span>
                <span class="text-[10px] text-neutral-500 font-medium normal-case">(đã bao gồm phí ship)</span>
              </div>
              <div class="text-right">
                <span class="text-2xl font-black text-[#7C3AED] tabular-nums">{{ formatCurrency(total) }}</span>
              </div>
            </div>
          </div>

          <!-- Checkout CTA Button -->
          <RouterLink
            to="/checkout"
            class="w-full py-4 px-4 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-black uppercase tracking-wide rounded-2xl shadow-chatter transition-all flex items-center justify-center gap-2 text-center cursor-pointer whitespace-nowrap"
          >
            <span>TIẾN HÀNH THANH TOÁN ({{ formatCurrency(total) }}) →</span>
          </RouterLink>

          <!-- Security Badges -->
          <div class="pt-2 text-center space-y-2 border-t border-purple-100">
            <div class="flex items-center justify-center gap-4 text-[10px] font-black uppercase text-neutral-500">
              <span>🔒 BẢO MẬT 100%</span>
              <span>⚡ GIAO NHANH 2-3 NGÀY</span>
            </div>
            <p class="text-[10px] text-purple-700">
              Chơi vui hơn – Hiểu nhau hơn cùng ChatterDeck
            </p>
          </div>

        </div>

      </div>

      <!-- Empty Cart State -->
      <div v-else class="text-center py-20 bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 shadow-chatter space-y-6 max-w-2xl mx-auto">
        <div class="text-5xl">💬</div>
        <h2 class="text-2xl sm:text-3xl font-black text-[#1E1B4B]">
          GIỎ HÀNG CỦA BẠN ĐANG TRỐNG
        </h2>
        <p class="text-sm text-neutral-600 max-w-md mx-auto">
          Hãy chọn cho mình một bộ bài ChatterDeck để biến những buổi cà phê cùng bạn bè thành kỷ niệm đáng nhớ!
        </p>
        <RouterLink
          to="/shop"
          class="inline-block px-8 py-3.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-black uppercase tracking-wider rounded-2xl shadow-chatter transition-all"
        >
          KHÁM PHÁ CÁC BỘ BÀI NGAY →
        </RouterLink>
      </div>

    </div>

    <!-- Sticky Bottom Checkout Bar for Mobile (Khắc phục lỗi nút thanh toán bị ẩn trên điện thoại) -->
    <div
      v-if="cart.length > 0"
      class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-[#1E1B4B] p-3 px-4 shadow-[0_-8px_20px_rgba(0,0,0,0.1)] flex items-center justify-between gap-3"
    >
      <div>
        <div class="text-[10px] uppercase font-bold text-neutral-500">
          Tổng cộng <span class="font-normal text-purple-600">({{ shippingFee === 0 ? 'Freeship' : 'Ship 30k' }})</span>:
        </div>
        <div class="text-lg font-black text-[#7C3AED] tabular-nums leading-tight">
          {{ formatCurrency(total) }}
        </div>
      </div>

      <RouterLink
        to="/checkout"
        class="py-3 px-5 bg-[#7C3AED] active:bg-[#6D28D9] text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-chatter shrink-0 flex items-center gap-1.5"
      >
        <span>THANH TOÁN →</span>
      </RouterLink>
    </div>
  </div>
</template>
