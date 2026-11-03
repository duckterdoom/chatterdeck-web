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
  <div class="min-h-screen bg-[#FAF5FF] py-16 px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl mx-auto space-y-8">
      
      <!-- Fixed banner reminder -->
      <div class="bg-gradient-to-r from-violet-600 to-pink-500 rounded-2xl p-4 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md text-center">
        <span>🎓</span>
        <span>Dự án học tập sinh viên - Không bán thật (Đơn hàng mô phỏng thành công)</span>
      </div>

      <!-- Success Card -->
      <div class="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-xl text-center space-y-6">
        
        <!-- Animated Success Badge -->
        <div class="w-20 h-20 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-4xl shadow-inner animate-bounce">
          ✓
        </div>

        <div class="space-y-2">
          <span class="text-xs font-bold uppercase tracking-widest text-pink-600">
            .Đặt hàng hoàn tất
          </span>
          <h1 class="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Cảm ơn bạn đã đặt hàng!
          </h1>
          <p class="text-slate-600 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Chúng mình rất hào hứng khi bộ bài ChatterDeck sắp được đồng hành cùng bạn trong những cuộc trò chuyện ý nghĩa sắp tới.
          </p>
        </div>

        <!-- Order Reference Details Box -->
        <div class="bg-purple-50/70 rounded-2xl p-6 text-left border border-purple-100 space-y-4 text-sm">
          <div class="flex items-center justify-between pb-3 border-b border-purple-200/60">
            <span class="text-slate-500">Mã đơn hàng:</span>
            <span class="font-mono font-black text-violet-700 text-base">
              {{ order ? order.orderNumber : 'CD-883921' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Người nhận:</span>
            <span class="font-bold text-slate-800">
              {{ order && order.customer ? order.customer.fullName : 'Khách hàng ChatterDeck' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Số điện thoại:</span>
            <span class="font-bold text-slate-800">
              {{ order && order.customer ? order.customer.phone : '0912 *** ***' }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-slate-500">Hình thức thanh toán:</span>
            <span class="font-bold text-slate-800">
              {{ order && order.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 'Thanh toán khi nhận hàng (COD)' }}
            </span>
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-purple-200/60">
            <span class="text-slate-800 font-bold">Tổng thanh toán:</span>
            <span class="font-black text-violet-700 text-lg">
              {{ order ? formatCurrency(order.total) : '299.000₫' }}
            </span>
          </div>
        </div>

        <!-- Note Reminder -->
        <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs text-left">
          <strong>Lưu ý:</strong> Vì đây là website bài tập môn học / đồ án mẫu, đơn hàng này sẽ không được xuất kho thật và bạn sẽ không phải thanh toán bất kỳ khoản tiền nào. Cảm ơn bạn đã trải nghiệm hệ thống!
        </div>

        <!-- Action Buttons -->
        <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <RouterLink
            to="/"
            class="w-full sm:w-auto px-8 py-3.5 rounded-full bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold text-sm shadow-lg shadow-violet-600/25 transition-all text-center"
          >
            Quay về trang chủ
          </RouterLink>

          <RouterLink
            to="/shop"
            class="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm border border-slate-200 transition-all text-center"
          >
            Tiếp tục xem sản phẩm
          </RouterLink>
        </div>

      </div>

    </div>
  </div>
</template>

