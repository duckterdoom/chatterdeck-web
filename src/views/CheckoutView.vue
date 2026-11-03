<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useCart } from '../composables/useCart'
import { formatCurrency } from '../data/products'

const router = useRouter()
const { cart, subtotal, shippingFee, total, clearCart } = useCart()

const paymentMethod = ref('cod') // 'cod' | 'bank'
const isSubmitting = ref(false)

const form = ref({
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: 'TP. Hồ Chí Minh',
  note: ''
})

const handlePlaceOrder = () => {
  if (!form.value.fullName || !form.value.phone || !form.value.address) {
    alert('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ giao hàng!')
    return
  }

  isSubmitting.value = true

  // Generate mock order number
  const orderNumber = 'CD-' + Math.floor(100000 + Math.random() * 900000)
  
  // Save order info to sessionStorage for success page
  const orderDetails = {
    orderNumber,
    customer: { ...form.value },
    paymentMethod: paymentMethod.value,
    items: [...cart.value],
    subtotal: subtotal.value,
    shippingFee: shippingFee.value,
    total: total.value,
    createdAt: new Date().toLocaleString('vi-VN')
  }
  
  sessionStorage.setItem('chatterdeck_last_order', JSON.stringify(orderDetails))

  setTimeout(() => {
    clearCart()
    isSubmitting.value = false
    router.push('/checkout/success')
  }, 600)
}
</script>

<template>
  <div class="min-h-screen bg-[#FAF5FF] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <!-- Page Header -->
      <div class="flex items-center justify-between border-b border-purple-100 pb-4">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-pink-600">
            .Xác nhận & Thanh toán
          </span>
          <h1 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Thanh toán đơn hàng
          </h1>
        </div>
        <RouterLink to="/cart" class="text-xs sm:text-sm font-bold text-violet-700 hover:text-violet-800">
          ← Quay lại giỏ hàng
        </RouterLink>
      </div>

      <!-- Test Project Notice Banner -->
      <div class="bg-gradient-to-r from-violet-600 to-pink-500 rounded-2xl p-4 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md">
        <span>🎓</span>
        <span>LƯU Ý: Đây là website dự án học tập sinh viên - Mọi đơn hàng chỉ mang tính chất minh họa, không có giao dịch tiền thật.</span>
      </div>

      <!-- Checkout Form Layout -->
      <div v-if="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left: Customer Form & Payment Method (Col 7) -->
        <div class="lg:col-span-7 space-y-8">
          
          <!-- Section 1: Customer Information -->
          <div class="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-md space-y-5">
            <h2 class="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-xs font-bold flex items-center justify-center">1</span>
              <span>Thông tin nhận hàng</span>
            </h2>

            <div class="space-y-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Họ và tên người nhận <span class="text-pink-500">*</span>
                </label>
                <input
                  v-model="form.fullName"
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn A"
                  class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Số điện thoại <span class="text-pink-500">*</span>
                  </label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    required
                    placeholder="Ví dụ: 0912 345 678"
                    class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Địa chỉ Email
                  </label>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="name@example.com"
                    class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Địa chỉ chi tiết (Số nhà, tên đường, phường/xã) <span class="text-pink-500">*</span>
                </label>
                <input
                  v-model="form.address"
                  type="text"
                  required
                  placeholder="Ví dụ: 123 Đường Nguyễn Huệ, Phường Bến Nghé"
                  class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Tỉnh / Thành phố
                  </label>
                  <select
                    v-model="form.city"
                    class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all cursor-pointer"
                  >
                    <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                    <option value="Hà Nội">Hà Nội</option>
                    <option value="Đà Nẵng">Đà Nẵng</option>
                    <option value="Cần Thơ">Cần Thơ</option>
                    <option value="Hải Phòng">Hải Phòng</option>
                    <option value="Tỉnh thành khác">Tỉnh thành khác</option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Ghi chú đơn hàng (tuỳ chọn)
                  </label>
                  <input
                    v-model="form.note"
                    type="text"
                    placeholder="Giao ngoài giờ hành chính, gọi trước..."
                    class="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

            </div>
          </div>

          <!-- Section 2: Payment Method Selection -->
          <div class="bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-md space-y-5">
            <h2 class="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-xs font-bold flex items-center justify-center">2</span>
              <span>Phương thức thanh toán</span>
            </h2>

            <div class="space-y-3">
              <!-- Method 1: COD -->
              <label
                class="flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer"
                :class="paymentMethod === 'cod' ? 'border-violet-600 bg-violet-50/50' : 'border-slate-200 hover:border-slate-300'"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  value="cod"
                  class="mt-1 text-violet-600 focus:ring-violet-500"
                />
                <div class="space-y-1">
                  <div class="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span>💵 Thanh toán khi nhận hàng (COD)</span>
                    <span class="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full font-bold">Phổ biến</span>
                  </div>
                  <p class="text-xs text-slate-500">
                    Bạn thanh toán tiền mặt trực tiếp cho nhân viên giao hàng sau khi nhận và kiểm tra kiện hàng.
                  </p>
                </div>
              </label>

              <!-- Method 2: Bank Transfer -->
              <label
                class="flex items-start gap-4 p-4 rounded-2xl border-2 transition-all cursor-pointer"
                :class="paymentMethod === 'bank' ? 'border-violet-600 bg-violet-50/50' : 'border-slate-200 hover:border-slate-300'"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  value="bank"
                  class="mt-1 text-violet-600 focus:ring-violet-500"
                />
                <div class="space-y-1">
                  <div class="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span>💳 Chuyển khoản ngân hàng (QR Code 24/7)</span>
                    <span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">Nhanh chóng</span>
                  </div>
                  <p class="text-xs text-slate-500">
                    Chuyển khoản qua ứng dụng ngân hàng số. Đơn hàng được kích hoạt ngay sau khi hệ thống ghi nhận.
                  </p>
                </div>
              </label>

              <!-- Bank Transfer Details (Shown when 'bank' selected) -->
              <div v-if="paymentMethod === 'bank'" class="p-4 bg-purple-50 rounded-2xl border border-purple-200 text-xs sm:text-sm space-y-2 mt-3 animate-fade-in">
                <div class="font-bold text-violet-900 text-sm pb-1 border-b border-purple-200">
                  Thông tin tài khoản ngân hàng (Thử nghiệm):
                </div>
                <div class="grid grid-cols-2 gap-2 text-slate-700">
                  <div>Ngân hàng:</div>
                  <div class="font-bold text-slate-900">MB Bank (Quân Đội)</div>
                  <div>Số tài khoản:</div>
                  <div class="font-bold text-violet-700 text-sm font-mono">0388 999 888</div>
                  <div>Chủ tài khoản:</div>
                  <div class="font-bold text-slate-900">DU AN CHATTERDECK</div>
                  <div>Nội dung CK:</div>
                  <div class="font-bold text-pink-600 font-mono">CHATTERDECK + SĐT</div>
                </div>
                <div class="text-[11px] text-slate-500 italic pt-1">
                  * Xin nhắc lại: Bạn không cần chuyển tiền thật. Đây là giao diện bài tập mô phỏng.
                </div>
              </div>

            </div>
          </div>

        </div>

        <!-- Right: Order Summary Preview & Button (Col 5) -->
        <div class="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-purple-100 shadow-md space-y-6 sticky top-28">
          
          <h2 class="text-lg font-black text-slate-900 tracking-tight pb-4 border-b border-slate-100">
            Chi tiết đơn hàng ({{ cart.length }} món)
          </h2>

          <!-- Mini item list preview -->
          <div class="max-h-64 overflow-y-auto space-y-3 pr-2 divide-y divide-slate-100">
            <div
              v-for="item in cart"
              :key="item.product.id"
              class="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-12 rounded-lg bg-gradient-to-br flex items-center justify-center text-white text-[10px] font-bold shadow-xs shrink-0" :class="item.product.gradient">
                  🎴
                </div>
                <div>
                  <div class="font-bold text-slate-800 line-clamp-1">{{ item.product.name }}</div>
                  <div class="text-slate-400">SL: {{ item.quantity }}</div>
                </div>
              </div>
              <div class="font-bold text-slate-900 shrink-0">
                {{ formatCurrency(item.product.price * item.quantity) }}
              </div>
            </div>
          </div>

          <!-- Price Calculations -->
          <div class="space-y-3 text-sm pt-4 border-t border-slate-100">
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
              <span class="text-base font-bold text-slate-900">Tổng thanh toán</span>
              <span class="text-2xl font-black text-violet-700">{{ formatCurrency(total) }}</span>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            @click="handlePlaceOrder"
            :disabled="isSubmitting"
            class="w-full py-4 px-6 rounded-full bg-violet-600 hover:bg-violet-700 active:scale-95 disabled:bg-violet-300 text-white font-bold text-base shadow-xl shadow-violet-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span v-if="!isSubmitting">Hoàn tất đặt hàng</span>
            <span v-else class="flex items-center gap-2">
              <svg class="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Đang xử lý đơn...
            </span>
          </button>

          <p class="text-[11px] text-center text-slate-400">
            Bằng việc nhấn đặt hàng, bạn đồng ý với các Điều khoản & Chính sách của ChatterDeck.
          </p>

        </div>

      </div>

      <!-- If cart is empty redirect -->
      <div v-else class="text-center py-20 bg-white rounded-3xl p-8 space-y-4">
        <p class="text-slate-600">Không có sản phẩm nào trong giỏ hàng để thanh toán.</p>
        <RouterLink to="/shop" class="inline-block px-6 py-2.5 rounded-full bg-violet-600 text-white font-bold text-sm">
          Đến cửa hàng
        </RouterLink>
      </div>

    </div>
  </div>
</template>

