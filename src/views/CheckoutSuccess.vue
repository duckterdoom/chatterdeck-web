<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { formatCurrency } from '../data/products'

const order = ref(null)

onMounted(() => {
  const saved = sessionStorage.getItem('chatterdeck_last_order')
  if (saved) {
    try {
      order.value = JSON.parse(saved)
    } catch (e) {
      console.error(e)
    }
  }
})
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA] py-16 px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl mx-auto space-y-8">
      
      <!-- Warning reminder banner -->
      <div class="bg-[#C8102E] border-2 border-black rounded-xs p-4 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-wnrs text-center">
        <span>⚠️</span>
        <span>DỰ ÁN HỌC TẬP SINH VIÊN - ĐƠN HÀNG MÔ PHỎNG THÀNH CÔNG (KHÔNG THU TIỀN THẬT)</span>
      </div>

      <!-- Success Card -->
      <div class="bg-white border-2 border-black rounded-lg p-8 sm:p-12 shadow-wnrs text-center space-y-6">
        
        <!-- Animated Success Badge -->
        <div class="w-16 h-16 mx-auto bg-black text-white border-2 border-black flex items-center justify-center text-3xl font-black rounded-xs shadow-wnrs">
          ✓
        </div>

        <div class="space-y-2">
          <span class="text-[10px] font-black uppercase tracking-widest text-[#C8102E]">
            ĐẶT HÀNG THÀNH CÔNG
          </span>
          <h1 class="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">
            CẢM ƠN BẠN ĐÃ MỞ LÒNG!
          </h1>
          <p class="text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
            Bộ bài ChatterDeck sẽ là chiếc cớ hoàn hảo cho những cuộc gặp gỡ tiếp theo của bạn. We're Not Really Strangers.
          </p>
        </div>

        <!-- Order Reference Details Box -->
        <div class="bg-neutral-50 rounded-xs p-6 text-left border-2 border-black space-y-3 text-xs font-mono">
          <div class="flex items-center justify-between pb-3 border-b border-black/10">
            <span class="text-neutral-500 uppercase">Mã đơn hàng:</span>
            <span class="font-black text-[#C8102E] text-sm">
              {{ order ? order.orderNumber : 'CD-883921' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-neutral-500 uppercase">Người nhận:</span>
            <span class="font-black text-black">
              {{ order && order.customer ? order.customer.fullName : 'Khách hàng ChatterDeck' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-neutral-500 uppercase">Số điện thoại:</span>
            <span class="font-black text-black">
              {{ order && order.customer ? order.customer.phone : '0912 *** ***' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-neutral-500 uppercase">Phương thức:</span>
            <span class="font-black text-black">
              {{ order && order.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 'Thanh toán COD' }}
            </span>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-black/10">
            <span class="text-black font-black uppercase">Tổng thanh toán:</span>
            <span class="font-black text-[#C8102E] text-base">
              {{ order ? formatCurrency(order.total) : '299.000₫' }}
            </span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <RouterLink
            to="/"
            class="w-full sm:w-auto px-8 py-3.5 bg-black hover:bg-[#C8102E] text-white font-black text-xs uppercase tracking-widest rounded-xs border-2 border-black transition-colors shadow-wnrs text-center"
          >
            QUAY VỀ TRANG CHỦ
          </RouterLink>

          <RouterLink
            to="/shop"
            class="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-neutral-100 text-black font-black text-xs uppercase tracking-widest rounded-xs border-2 border-black transition-colors text-center"
          >
            XEM BỘ SƯU TẬP KHÁC
          </RouterLink>
        </div>

      </div>

    </div>
  </div>
</template>
