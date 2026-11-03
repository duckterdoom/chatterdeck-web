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
  <div class="min-h-screen bg-[#FAFAFA] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <!-- Page Header -->
      <div class="flex items-center justify-between border-b-2 border-black pb-4">
        <div>
          <span class="text-[10px] font-black uppercase tracking-widest text-[#C8102E]">
            XÁC NHẬN ĐƠN HÀNG
          </span>
          <h1 class="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">
            THANH TOÁN
          </h1>
        </div>
        <RouterLink to="/cart" class="text-xs font-black uppercase tracking-widest text-black hover:text-[#C8102E]">
          ← QUAY LẠI GIỎ HÀNG
        </RouterLink>
      </div>

      <!-- Test Project Notice Banner (WNRS Warning Style) -->
      <div class="bg-[#C8102E] border-2 border-black rounded-xs p-4 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-wnrs">
        <span>⚠️</span>
        <span>LƯU Ý: ĐÂY LÀ DỰ ÁN HỌC TẬP SINH VIÊN - MỌI ĐƠN HÀNG CHỈ MÔ PHỎNG, KHÔNG PHÁT SINH GIAO DỊCH TIỀN THẬT.</span>
      </div>

      <!-- Checkout Form Layout -->
      <div v-if="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left: Customer Form & Payment Method (Col 7) -->
        <div class="lg:col-span-7 space-y-8">
          
          <!-- Section 1: Customer Information -->
          <div class="bg-white border-2 border-black rounded-lg p-6 sm:p-8 shadow-wnrs space-y-5">
            <h2 class="text-base font-black uppercase tracking-wider text-black flex items-center gap-2 border-b border-black/10 pb-3">
              <span class="w-6 h-6 bg-black text-white text-xs font-bold flex items-center justify-center rounded-xs">1</span>
              <span>THÔNG TIN NHẬN HÀNG</span>
            </h2>

            <div class="space-y-4">
              <div>
                <label class="block text-xs font-black text-black uppercase tracking-wider mb-1.5">
                  Họ và tên người nhận <span class="text-[#C8102E]">*</span>
                </label>
                <input
                  v-model="form.fullName"
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn A"
                  class="w-full px-4 py-3 bg-white border-2 border-black rounded-xs text-xs font-bold uppercase placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C8102E]"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-black text-black uppercase tracking-wider mb-1.5">
                    Số điện thoại <span class="text-[#C8102E]">*</span>
                  </label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    required
                    placeholder="Ví dụ: 0912 345 678"
                    class="w-full px-4 py-3 bg-white border-2 border-black rounded-xs text-xs font-bold uppercase placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C8102E]"
                  />
                </div>

                <div>
                  <label class="block text-xs font-black text-black uppercase tracking-wider mb-1.5">
                    Địa chỉ Email
                  </label>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="name@example.com"
                    class="w-full px-4 py-3 bg-white border-2 border-black rounded-xs text-xs font-bold placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C8102E]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-black text-black uppercase tracking-wider mb-1.5">
                  Địa chỉ giao hàng (Số nhà, tên đường, phường/xã) <span class="text-[#C8102E]">*</span>
                </label>
                <input
                  v-model="form.address"
                  type="text"
                  required
                  placeholder="Ví dụ: 123 Đường Nguyễn Huệ, Quận 1"
                  class="w-full px-4 py-3 bg-white border-2 border-black rounded-xs text-xs font-bold uppercase placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C8102E]"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-black text-black uppercase tracking-wider mb-1.5">
                    Tỉnh / Thành phố
                  </label>
                  <select
                    v-model="form.city"
                    class="w-full px-4 py-3 bg-white border-2 border-black rounded-xs text-xs font-bold uppercase focus:outline-hidden focus:border-[#C8102E] cursor-pointer"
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
                  <label class="block text-xs font-black text-black uppercase tracking-wider mb-1.5">
                    Ghi chú đơn hàng (tuỳ chọn)
                  </label>
                  <input
                    v-model="form.note"
                    type="text"
                    placeholder="Giao giờ hành chính..."
                    class="w-full px-4 py-3 bg-white border-2 border-black rounded-xs text-xs font-bold placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C8102E]"
                  />
                </div>
              </div>

            </div>
          </div>

          <!-- Section 2: Payment Method Selection -->
          <div class="bg-white border-2 border-black rounded-lg p-6 sm:p-8 shadow-wnrs space-y-5">
            <h2 class="text-base font-black uppercase tracking-wider text-black flex items-center gap-2 border-b border-black/10 pb-3">
              <span class="w-6 h-6 bg-black text-white text-xs font-bold flex items-center justify-center rounded-xs">2</span>
              <span>PHƯƠNG THỨC THANH TOÁN</span>
            </h2>

            <div class="space-y-3">
              <!-- Method 1: COD -->
              <label
                class="flex items-start gap-4 p-4 rounded-xs border-2 transition-all cursor-pointer"
                :class="paymentMethod === 'cod' ? 'border-black bg-neutral-100 shadow-wnrs' : 'border-neutral-200 hover:border-black'"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  value="cod"
                  class="mt-1 text-black focus:ring-black accent-black"
                />
                <div class="space-y-1">
                  <div class="text-xs font-black uppercase text-black flex items-center gap-2">
                    <span>💵 Thanh toán khi nhận hàng (COD)</span>
                    <span class="text-[9px] bg-black text-white px-1.5 py-0.5 rounded-xs">PHỔ BIẾN</span>
                  </div>
                  <p class="text-xs text-neutral-600">
                    Thanh toán tiền mặt cho nhân viên giao hàng sau khi kiểm tra kiện hàng.
                  </p>
                </div>
              </label>

              <!-- Method 2: Bank Transfer -->
              <label
                class="flex items-start gap-4 p-4 rounded-xs border-2 transition-all cursor-pointer"
                :class="paymentMethod === 'bank' ? 'border-black bg-neutral-100 shadow-wnrs' : 'border-neutral-200 hover:border-black'"
              >
                <input
                  v-model="paymentMethod"
                  type="radio"
                  value="bank"
                  class="mt-1 text-black focus:ring-black accent-black"
                />
                <div class="space-y-1">
                  <div class="text-xs font-black uppercase text-black flex items-center gap-2">
                    <span>💳 Chuyển khoản ngân hàng (QR Code)</span>
                    <span class="text-[9px] bg-[#C8102E] text-white px-1.5 py-0.5 rounded-xs">24/7</span>
                  </div>
                  <p class="text-xs text-neutral-600">
                    Chuyển khoản qua ứng dụng Mobile Banking của mọi ngân hàng.
                  </p>
                </div>
              </label>

              <!-- Bank Transfer Details (Shown when 'bank' selected) -->
              <div v-if="paymentMethod === 'bank'" class="p-4 bg-neutral-50 rounded-xs border-2 border-black text-xs space-y-2 mt-3 font-mono">
                <div class="font-black text-black uppercase pb-1 border-b border-black/10">
                  THÔNG TIN TÀI KHOẢN NGÂN HÀNG (MÔ PHỎNG):
                </div>
                <div class="grid grid-cols-2 gap-2 text-neutral-700">
                  <div>Ngân hàng:</div>
                  <div class="font-bold text-black">MB Bank (Quân Đội)</div>
                  <div>Số tài khoản:</div>
                  <div class="font-bold text-[#C8102E]">0388 999 888</div>
                  <div>Chủ tài khoản:</div>
                  <div class="font-bold text-black">DU AN CHATTERDECK</div>
                  <div>Nội dung CK:</div>
                  <div class="font-bold text-[#C8102E]">CHATTERDECK + SĐT</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        <!-- Right: Order Summary Preview & Button (Col 5) -->
        <div class="lg:col-span-5 bg-white border-2 border-black rounded-lg p-6 sm:p-8 shadow-wnrs space-y-6 sticky top-28">
          
          <h2 class="text-base font-black uppercase tracking-widest text-black pb-4 border-b-2 border-black">
            ĐƠN HÀNG ({{ cart.length }} BỘ BÀI)
          </h2>

          <!-- Mini item list preview -->
          <div class="max-h-64 overflow-y-auto space-y-3 pr-2 divide-y divide-black/10">
            <div
              v-for="item in cart"
              :key="item.product.id"
              class="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs"
            >
              <div class="flex items-center gap-3">
                <div class="w-8 h-10 rounded-xs border border-black flex items-center justify-center text-white text-[9px] font-bold shadow-xs shrink-0" :class="item.product.gradient">
                  CD
                </div>
                <div>
                  <div class="font-black uppercase text-black line-clamp-1">{{ item.product.name }}</div>
                  <div class="text-neutral-400 font-mono">SL: {{ item.quantity }}</div>
                </div>
              </div>
              <div class="font-black text-black shrink-0 font-mono">
                {{ formatCurrency(item.product.price * item.quantity) }}
              </div>
            </div>
          </div>

          <!-- Price Calculations -->
          <div class="space-y-3 text-xs font-black uppercase tracking-wider pt-4 border-t-2 border-black">
            <div class="flex items-center justify-between text-neutral-600">
              <span>TẠM TÍNH</span>
              <span class="text-black">{{ formatCurrency(subtotal) }}</span>
            </div>

            <div class="flex items-center justify-between text-neutral-600">
              <span>PHÍ VẬN CHUYỂN</span>
              <span v-if="shippingFee === 0" class="text-[#C8102E]">MIỄN PHÍ</span>
              <span v-else class="text-black">{{ formatCurrency(shippingFee) }}</span>
            </div>

            <div class="pt-4 border-t-2 border-black flex items-baseline justify-between">
              <span class="text-sm text-black">TỔNG THANH TOÁN</span>
              <span class="text-2xl text-[#C8102E]">{{ formatCurrency(total) }}</span>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            @click="handlePlaceOrder"
            :disabled="isSubmitting"
            class="w-full py-4 px-6 bg-[#C8102E] hover:bg-black disabled:bg-neutral-400 text-white font-black text-xs uppercase tracking-widest rounded-xs border-2 border-black shadow-wnrs transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span v-if="!isSubmitting">HOÀN TẤT ĐẶT HÀNG →</span>
            <span v-else>ĐANG XỬ LÝ...</span>
          </button>

          <p class="text-[10px] text-center text-neutral-400 font-mono uppercase">
            Bằng việc nhấn đặt hàng, bạn đồng ý với các chính sách của ChatterDeck.
          </p>

        </div>

      </div>

      <!-- If cart is empty redirect -->
      <div v-else class="text-center py-20 bg-white border-2 border-black rounded-lg p-8 space-y-4 max-w-md mx-auto shadow-wnrs">
        <p class="text-xs font-black uppercase text-neutral-500">Không có sản phẩm nào trong giỏ hàng để thanh toán.</p>
        <RouterLink to="/shop" class="inline-block px-6 py-3 bg-black text-white font-black text-xs uppercase tracking-widest rounded-xs shadow-wnrs">
          ĐẾN CỬA HÀNG →
        </RouterLink>
      </div>

    </div>
  </div>
</template>
