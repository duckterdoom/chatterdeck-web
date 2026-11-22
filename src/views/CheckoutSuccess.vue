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
  <div class="min-h-screen bg-[#FDFCFE] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-3xl mx-auto space-y-6">
      
      <!-- Top Notice Banner -->
      <div class="bg-purple-100 border-2 border-purple-200 rounded-2xl p-4 text-[#7C3AED] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs text-center">
        <span>💬</span>
        <span>CHATTERDECK — RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN!</span>
      </div>

      <!-- Success Card -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-10 shadow-chatter space-y-8">
        
        <!-- Header & Success Icon -->
        <div class="text-center space-y-3">
          <div class="w-16 h-16 mx-auto bg-gradient-to-tr from-[#7C3AED] to-[#EC4899] text-white flex items-center justify-center text-3xl font-black rounded-2xl shadow-chatter animate-bounce-short">
            ✓
          </div>
          <span class="inline-block text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            ĐẶT HÀNG THÀNH CÔNG
          </span>
          <h1 class="text-2xl sm:text-4xl font-black tracking-tight text-[#1E1B4B]">
            CẢM ƠN BẠN ĐÃ ĐẶT HÀNG!
          </h1>
          <p class="text-neutral-600 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
            Đơn hàng của bạn đã được ghi nhận vào hệ thống. ChatterDeck sẽ sớm đóng gói cẩn thận và chuyển phát đến tay bạn!
          </p>
        </div>

        <!-- 1. Key Order Header & Estimated Delivery Info (Khắc phục phản ánh thiếu thông tin) -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-purple-50/70 rounded-2xl border-2 border-purple-200 text-xs">
          <div>
            <span class="text-neutral-500 font-bold block uppercase text-[10px]">Mã đơn hàng:</span>
            <span class="font-black text-[#7C3AED] text-base font-mono">
              {{ order ? order.orderNumber : 'CD-883921' }}
            </span>
          </div>
          <div>
            <span class="text-neutral-500 font-bold block uppercase text-[10px]">Dự kiến giao hàng:</span>
            <span class="font-black text-[#1E1B4B] text-sm">
              {{ order && order.estimatedDelivery ? order.estimatedDelivery : '2 – 3 ngày làm việc' }}
            </span>
          </div>
          <div>
            <span class="text-neutral-500 font-bold block uppercase text-[10px]">Trạng thái:</span>
            <span class="inline-flex items-center gap-1 font-black text-emerald-700">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Đang chuẩn bị hàng
            </span>
          </div>
        </div>

        <!-- Confirmation Email Alert -->
        <div class="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl flex items-center gap-3 text-xs text-blue-900">
          <span class="text-lg">📧</span>
          <div>
            <strong>Email xác nhận:</strong> Thông tin chi tiết đơn hàng đã được gửi đến
            <span class="font-black underline">{{ (order && order.customer && order.customer.email) ? order.customer.email : 'email của bạn' }}</span>.
            Vui lòng kiểm tra hộp thư đến (hoặc hòm thư Spam/Quảng cáo).
          </div>
        </div>

        <!-- 2. Ordered Products List (Danh sách sản phẩm đã đặt) -->
        <div class="space-y-3">
          <h2 class="text-xs font-black uppercase tracking-wider text-[#1E1B4B] flex items-center justify-between border-b-2 border-purple-100 pb-2">
            <span>DANH SÁCH SẢN PHẨM ĐÃ ĐẶT</span>
            <span class="text-neutral-400 font-mono text-[11px]">{{ order && order.items ? order.items.length : 1 }} bộ bài</span>
          </h2>

          <div class="divide-y divide-purple-100 border border-purple-100 rounded-2xl p-4 bg-white space-y-3">
            <template v-if="order && order.items && order.items.length > 0">
              <div
                v-for="item in order.items"
                :key="item.id"
                class="pt-3 first:pt-0 flex items-center justify-between gap-4 text-xs"
              >
                <div class="flex items-center gap-3">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.name"
                    class="w-12 h-12 object-cover rounded-xl border border-purple-200 shrink-0"
                  />
                  <div v-else class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center font-bold text-[#7C3AED] shrink-0">
                    CD
                  </div>
                  <div>
                    <h3 class="font-black text-[#1E1B4B] line-clamp-1">{{ item.name }}</h3>
                    <div class="text-neutral-500 text-[11px] font-mono">
                      SL: <strong>{{ item.quantity }}</strong> × {{ formatCurrency(item.price) }}
                    </div>
                  </div>
                </div>
                <div class="font-black text-[#1E1B4B] font-mono text-sm shrink-0">
                  {{ formatCurrency(item.price * item.quantity) }}
                </div>
              </div>
            </template>
            <template v-else>
              <div class="flex items-center justify-between gap-4 text-xs">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center font-bold text-[#7C3AED] shrink-0">
                    CD
                  </div>
                  <div>
                    <h3 class="font-black text-[#1E1B4B]">Bộ bài ChatterDeck Tiêu Chuẩn</h3>
                    <div class="text-neutral-500 text-[11px]">SL: 1 × 129.000₫</div>
                  </div>
                </div>
                <div class="font-black text-[#1E1B4B] font-mono text-sm">129.000₫</div>
              </div>
            </template>
          </div>
        </div>

        <!-- 3. Customer & Shipping Address Info -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Shipping Address -->
          <div class="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-2 text-xs">
            <h3 class="font-black text-[#1E1B4B] uppercase tracking-wider border-b border-purple-200 pb-1.5 flex items-center gap-1.5">
              <span>📍</span> ĐỊA CHỈ NHẬN HÀNG
            </h3>
            <p class="font-black text-[#1E1B4B]">
              {{ order && order.customer ? order.customer.fullName : 'Khách hàng ChatterDeck' }}
            </p>
            <p class="text-neutral-600">
              Số điện thoại: <strong>{{ order && order.customer ? order.customer.phone : '0912 345 678' }}</strong>
            </p>
            <p class="text-neutral-700 leading-relaxed">
              Địa chỉ: {{ order && order.customer ? order.customer.address : '123 Đường Nguyễn Trãi, Phường 2' }},
              {{ order && order.customer ? order.customer.city : 'Hà Nội' }}
            </p>
            <p v-if="order && order.customer && order.customer.note" class="text-purple-700 italic pt-1 border-t border-purple-100">
              Ghi chú: "{{ order.customer.note }}"
            </p>
          </div>

          <!-- Payment Summary -->
          <div class="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 space-y-2 text-xs">
            <h3 class="font-black text-[#1E1B4B] uppercase tracking-wider border-b border-purple-200 pb-1.5 flex items-center gap-1.5">
              <span>💳</span> HÌNH THỨC & THANH TOÁN
            </h3>
            <div class="flex items-center justify-between text-neutral-600">
              <span>Phương thức:</span>
              <span class="font-bold text-[#1E1B4B]">
                {{ order && order.paymentMethod === 'bank' ? 'Chuyển khoản (QR)' : 'Thanh toán COD khi nhận' }}
              </span>
            </div>
            <div class="flex items-center justify-between text-neutral-600">
              <span>Tạm tính tiền hàng:</span>
              <span class="font-mono">{{ order ? formatCurrency(order.subtotal) : '129.000₫' }}</span>
            </div>
            <div class="flex items-center justify-between text-neutral-600">
              <span>Phí vận chuyển:</span>
              <span v-if="order && order.shippingFee === 0" class="text-emerald-600 font-bold">MIỄN PHÍ</span>
              <span v-else class="font-mono">{{ order ? formatCurrency(order.shippingFee) : '30.000₫' }}</span>
            </div>
            <div class="pt-2 border-t border-purple-200 flex items-center justify-between font-black text-sm text-[#1E1B4B]">
              <span>TỔNG THANH TOÁN:</span>
              <span class="text-[#7C3AED] font-mono text-lg">{{ order ? formatCurrency(order.total) : '159.000₫' }}</span>
            </div>
          </div>
        </div>

        <!-- 4. Support Hotline & Policy Assurance -->
        <div class="p-4 bg-purple-100/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div class="flex items-center gap-2.5">
            <span class="text-xl">📞</span>
            <div>
              <div class="font-black text-[#1E1B4B]">Cần thay đổi thông tin nhận hàng hoặc địa chỉ?</div>
              <div class="text-neutral-600">Liên hệ ngay Hotline: <strong>0988.123.456</strong> (8:30 - 21:30) để được hỗ trợ kịp thời.</div>
            </div>
          </div>
          <RouterLink
            to="/chinh-sach/doi-tra"
            class="text-[#7C3AED] font-black uppercase text-[11px] hover:underline shrink-0"
          >
            Chính sách đổi trả 14 ngày →
          </RouterLink>
        </div>

        <!-- Live Order Tracking Direct Action Card (Theo dõi đơn hàng qua nhiều trạng thái) -->
        <div class="p-5 bg-gradient-to-r from-purple-50 via-white to-purple-50 rounded-2xl border-2 border-[#7C3AED] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#7C3AED] text-white text-[10px] font-black uppercase">
              <span>🚚</span> THEO DÕI HÀNH TRÌNH
            </div>
            <div class="text-sm font-black text-[#1E1B4B]">
              Mã theo dõi: <span class="font-mono text-[#7C3AED] text-base">{{ order ? order.orderNumber : 'CD-883921' }}</span>
            </div>
            <p class="text-xs text-neutral-600">
              Bạn có thể theo dõi tiến độ đơn hàng qua 4 trạng thái bất cứ lúc nào (kể cả không đăng nhập).
            </p>
          </div>
          
          <RouterLink
            :to="'/tra-cuu-don-hang?code=' + (order ? order.orderNumber : 'CD-883921')"
            class="px-6 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-chatter transition-all shrink-0"
          >
            THEO DÕI ĐƠN HÀNG NÀY →
          </RouterLink>
        </div>

        <!-- Action Buttons -->
        <div class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <RouterLink
            to="/tra-cuu-don-hang"
            class="w-full sm:w-auto px-7 py-3 bg-purple-50 hover:bg-purple-100 text-[#7C3AED] font-black text-xs uppercase tracking-wider rounded-2xl border-2 border-purple-200 transition-colors text-center"
          >
            TRA CỨU CÁC ĐƠN KHÁC
          </RouterLink>

          <RouterLink
            to="/"
            class="w-full sm:w-auto px-7 py-3 bg-[#1E1B4B] hover:bg-purple-900 text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-colors shadow-chatter text-center"
          >
            QUAY VỀ TRANG CHỦ
          </RouterLink>

          <RouterLink
            to="/shop"
            class="w-full sm:w-auto px-7 py-3 bg-white hover:bg-purple-50 text-[#1E1B4B] font-black text-xs uppercase tracking-wider rounded-2xl border-2 border-[#1E1B4B] transition-colors text-center"
          >
            TIẾP TỤC KHÁM PHÁ CỬA HÀNG →
          </RouterLink>
        </div>

      </div>

    </div>
  </div>
</template>
