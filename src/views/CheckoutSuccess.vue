<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { formatCurrency } from '../data/products'

const order = ref(null)

onMounted(() => {
  try {
    const saved = sessionStorage.getItem('chatterdeck_last_order')
    if (saved) {
      order.value = JSON.parse(saved)
    }
  } catch (e) {
    console.error('Failed to load order', e)
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] py-16 px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl mx-auto space-y-8">
      
      <!-- Notice banner -->
      <div class="bg-purple-100 border-2 border-purple-200 rounded-2xl p-4 text-[#7C3AED] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs text-center">
        <span>💬</span>
        <span>CHATTERDECK — RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN!</span>
      </div>

      <!-- Success Card -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 shadow-chatter text-center space-y-6">
        
        <!-- Animated Success Badge -->
        <div class="w-16 h-16 mx-auto bg-gradient-to-tr from-[#7C3AED] to-[#EC4899] text-white flex items-center justify-center text-3xl font-black rounded-2xl shadow-chatter">
          ✓
        </div>

        <div class="space-y-2">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">
            ĐẶT HÀNG THÀNH CÔNG
          </span>
          <h1 class="text-3xl sm:text-4xl font-black tracking-tight text-[#1E1B4B]">
            CẢM ƠN BẠN ĐÃ ĐẶT HÀNG!
          </h1>
          <p class="text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
            Hộp bài ChatterDeck sẽ sớm được gửi đến bạn để sẵn sàng cho những buổi cà phê rôm rả và đáng nhớ cùng bạn bè!
          </p>
        </div>

        <!-- Order Reference Details Box -->
        <div class="bg-purple-50/50 rounded-2xl p-6 text-left border-2 border-purple-100 space-y-3 text-xs font-mono">
          <div class="flex items-center justify-between pb-3 border-b border-purple-100">
            <span class="text-neutral-500 uppercase">Mã đơn hàng:</span>
            <span class="font-black text-[#7C3AED] text-sm">
              {{ order ? order.orderNumber : 'CD-883921' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-neutral-500 uppercase">Người nhận:</span>
            <span class="font-black text-[#1E1B4B]">
              {{ order && order.customer ? order.customer.fullName : 'Khách hàng ChatterDeck' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-neutral-500 uppercase">Số điện thoại:</span>
            <span class="font-black text-[#1E1B4B]">
              {{ order && order.customer ? order.customer.phone : '0912 *** ***' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-neutral-500 uppercase">Phương thức:</span>
            <span class="font-black text-[#1E1B4B]">
              {{ order && order.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 'Thanh toán COD' }}
            </span>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-purple-100">
            <span class="text-[#1E1B4B] font-black uppercase">Tổng thanh toán:</span>
            <span class="font-black text-[#7C3AED] text-base">
              {{ order ? formatCurrency(order.total) : '199.000₫' }}
            </span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <RouterLink
            to="/"
            class="w-full sm:w-auto px-8 py-3.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-colors shadow-chatter text-center"
          >
            QUAY VỀ TRANG CHỦ
          </RouterLink>

          <RouterLink
            to="/shop"
            class="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-purple-50 text-[#1E1B4B] font-black text-xs uppercase tracking-wider rounded-2xl border-2 border-[#1E1B4B] transition-colors text-center"
          >
            TIẾP TỤC KHÁM PHÁ
          </RouterLink>
        </div>

      </div>

    </div>
  </div>
</template>
