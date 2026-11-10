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
  
  // Calculate estimated delivery: 2 - 3 business days from today
  const now = new Date()
  const dStart = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000)
  const dEnd = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000)
  const formatDate = (d) => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`
  const estimatedDelivery = `${formatDate(dStart)} – ${formatDate(dEnd)}`

  // Save order info to sessionStorage for success page
  const orderDetails = {
    orderNumber,
    customer: { ...form.value },
    paymentMethod: paymentMethod.value,
    items: cart.value.map(item => ({
      id: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.image,
      badge: item.product.badge
    })),
    subtotal: subtotal.value,
    shippingFee: shippingFee.value,
    total: total.value,
    estimatedDelivery,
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
  <div class="min-h-screen bg-[#FDFCFE] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-8">
      
      <!-- Page Header -->
      <div class="flex items-center justify-between border-b-2 border-purple-100 pb-4">
        <div>
          <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">
            XÁC NHẬN ĐƠN HÀNG
          </span>
          <h1 class="text-3xl sm:text-4xl font-black tracking-tight text-[#1E1B4B]">
            THANH TOÁN
          </h1>
        </div>
        <RouterLink to="/cart" class="text-xs font-black uppercase tracking-wider text-[#7C3AED] hover:underline">
          ← QUAY LẠI GIỎ HÀNG
        </RouterLink>
      </div>

      <!-- Test Project Notice Banner -->
      <div class="bg-purple-100 border-2 border-purple-200 rounded-2xl p-4 text-[#7C3AED] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs">
        <span>💬</span>
        <span>CHATTERDECK — MỖI LÁ BÀI MỘT CÂU CHUYỆN • ĐƠN HÀNG MÔ PHỎNG HỌC TẬP</span>
      </div>

      <!-- Checkout Form Layout -->
      <div v-if="cart.length > 0" class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <!-- Left: Customer Form & Payment Method (Col 7) -->
        <div class="lg:col-span-7 space-y-8">
          
          <!-- Section 1: Customer Information -->
          <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-5">
            <h2 class="text-base font-black uppercase tracking-wider text-[#1E1B4B] flex items-center gap-2 border-b border-purple-100 pb-3">
              <span class="w-6 h-6 bg-[#7C3AED] text-white text-xs font-bold flex items-center justify-center rounded-full">1</span>
              <span>THÔNG TIN NHẬN HÀNG</span>
            </h2>

            <div class="space-y-4">
              <div>
                <label class="block text-xs font-black text-[#1E1B4B] uppercase tracking-wider mb-1.5">
                  Họ và tên người nhận <span class="text-rose-500">*</span>
                </label>
                <input
                  v-model="form.fullName"
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn A"
                  class="w-full px-4 py-3 bg-white border-2 border-[#1E1B4B] rounded-xl text-xs font-bold placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-black text-[#1E1B4B] uppercase tracking-wider mb-1.5">
                    Số điện thoại <span class="text-rose-500">*</span>
                  </label>
                  <input
                    v-model="form.phone"
                    type="tel"
                    required
                    placeholder="Ví dụ: 0912 345 678"
                    class="w-full px-4 py-3 bg-white border-2 border-[#1E1B4B] rounded-xl text-xs font-bold placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
                  />
                </div>

                <div>
                  <label class="block text-xs font-black text-[#1E1B4B] uppercase tracking-wider mb-1.5">
                    Email nhận mã vận đơn
                  </label>
                  <input
                    v-model="form.email"
                    type="email"
                    placeholder="example@gmail.com"
                    class="w-full px-4 py-3 bg-white border-2 border-[#1E1B4B] rounded-xl text-xs font-bold placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-black text-[#1E1B4B] uppercase tracking-wider mb-1.5">
                  Địa chỉ nhận hàng (Số nhà, đường, phường/xã) <span class="text-rose-500">*</span>
                </label>
                <input
                  v-model="form.address"
                  type="text"
                  required
                  placeholder="Ví dụ: 123 Nguyễn Văn Cừ, Phường 4, Quận 5"
                  class="w-full px-4 py-3 bg-white border-2 border-[#1E1B4B] rounded-xl text-xs font-bold placeholder:normal-case placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label class="block text-xs font-black text-[#1E1B4B] uppercase tracking-wider mb-1.5">
                  Tỉnh / Thành phố
                </label>
                <select
                  v-model="form.city"
                  class="w-full px-4 py-3 bg-white border-2 border-[#1E1B4B] rounded-xl text-xs font-bold uppercase focus:outline-hidden focus:border-[#7C3AED] cursor-pointer"
                >
                  <option value="TP. Hồ Chí Minh">TP. HỒ CHÍ MINH</option>
                  <option value="Hà Nội">HÀ NỘI</option>
                  <option value="Đà Nẵng">ĐÀ NẴNG</option>
                  <option value="Cần Thơ">CẦN THƠ</option>
                  <option value="Hải Phòng">HẢI PHÒNG</option>
                  <option value="Tỉnh thành khác">TỈNH THÀNH KHÁC</option>
                </select>
              </div>

              <div>
                <label class="block text-xs font-black text-[#1E1B4B] uppercase tracking-wider mb-1.5">
                  Ghi chú cho shipper (Tùy chọn)
                </label>
                <textarea
                  v-model="form.note"
                  rows="2"
                  placeholder="Giao hàng giờ hành chính, gọi trước khi giao..."
                  class="w-full px-4 py-3 bg-white border-2 border-[#1E1B4B] rounded-xl text-xs font-bold placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
                ></textarea>
              </div>

            </div>
          </div>

          <!-- Section 2: Payment Method Selection -->
          <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-4">
            <h2 class="text-base font-black uppercase tracking-wider text-[#1E1B4B] flex items-center gap-2 border-b border-purple-100 pb-3">
              <span class="w-6 h-6 bg-[#7C3AED] text-white text-xs font-bold flex items-center justify-center rounded-full">2</span>
              <span>PHƯƠNG THỨC THANH TOÁN</span>
            </h2>

            <div class="space-y-3">
              
              <!-- Option 1: COD -->
              <label 
                class="flex items-start gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all"
                :class="paymentMethod === 'cod' ? 'border-[#7C3AED] bg-purple-50/50' : 'border-purple-100 hover:border-purple-300'"
              >
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="cod"
                  class="mt-1 text-[#7C3AED] focus:ring-[#7C3AED] accent-[#7C3AED]"
                />
                <div class="space-y-1">
                  <div class="text-xs font-black uppercase text-[#1E1B4B]">
                    💵 Thanh toán khi nhận hàng (COD)
                  </div>
                  <p class="text-xs text-neutral-600">
                    Bạn chỉ phải thanh toán tiền mặt khi bưu tá giao hộp bài đến tận tay.
                  </p>
                </div>
              </label>

              <!-- Option 2: Bank Transfer -->
              <label 
                class="flex items-start gap-3 p-4 border-2 rounded-2xl cursor-pointer transition-all"
                :class="paymentMethod === 'bank' ? 'border-[#7C3AED] bg-purple-50/50' : 'border-purple-100 hover:border-purple-300'"
              >
                <input
                  type="radio"
                  v-model="paymentMethod"
                  value="bank"
                  class="mt-1 text-[#7C3AED] focus:ring-[#7C3AED] accent-[#7C3AED]"
                />
                <div class="space-y-1">
                  <div class="text-xs font-black uppercase text-[#1E1B4B] flex items-center gap-2">
                    <span>💳 Chuyển khoản ngân hàng (QR Code)</span>
                    <span class="text-[9px] bg-[#7C3AED] text-white px-2 py-0.5 rounded-full">24/7</span>
                  </div>
                  <p class="text-xs text-neutral-600">
                    Chuyển khoản qua ứng dụng Mobile Banking của mọi ngân hàng.
                  </p>
                </div>
              </label>

              <!-- Bank Transfer Details -->
              <div v-if="paymentMethod === 'bank'" class="p-4 bg-purple-50/70 rounded-2xl border-2 border-purple-200 text-xs space-y-2 mt-3 font-mono">
                <div class="font-black text-[#1E1B4B] uppercase pb-1 border-b border-purple-200">
                  THÔNG TIN TÀI KHOẢN NGÂN HÀNG (MÔ PHỎNG):
                </div>
                <div class="grid grid-cols-2 gap-2 text-neutral-700">
                  <div>Ngân hàng:</div>
                  <div class="font-bold text-[#1E1B4B]">MB Bank (Quân Đội)</div>
                  <div>Số tài khoản:</div>
                  <div class="font-bold text-[#7C3AED]">0388 999 888</div>
                  <div>Chủ tài khoản:</div>
                  <div class="font-bold text-[#1E1B4B]">CHATTERDECK VIETNAM</div>
                  <div>Nội dung CK:</div>
                  <div class="font-bold text-[#7C3AED]">CHATTERDECK + SĐT</div>
                </div>
              </div>

            </div>
          </div>

        </div>

        <!-- Right: Order Summary Preview & Button (Col 5) -->
        <div class="lg:col-span-5 bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-6 sticky top-28">
          
          <h2 class="text-base font-black uppercase tracking-wider text-[#1E1B4B] pb-4 border-b-2 border-purple-100">
            ĐƠN HÀNG ({{ cart.length }} BỘ BÀI)
          </h2>

          <!-- Mini item list preview -->
          <div class="max-h-64 overflow-y-auto space-y-3 pr-2 divide-y divide-purple-100">
            <div
              v-for="item in cart"
              :key="item.product.id"
              class="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs"
            >
              <div class="flex items-center gap-3">
                <img
                  v-if="item.product.image"
                  :src="item.product.image"
                  :alt="item.product.name"
                  class="w-10 h-10 object-cover rounded-xl border border-purple-200 shrink-0"
                />
                <div v-else class="w-10 h-10 rounded-xl border border-[#1E1B4B] flex items-center justify-center text-white text-[9px] font-bold shadow-xs shrink-0" :class="item.product.gradient">
                  CD
                </div>
                <div>
                  <div class="font-black text-[#1E1B4B] line-clamp-1">{{ item.product.name }}</div>
                  <div class="text-neutral-400 font-mono text-[11px]">SL: {{ item.quantity }} × {{ formatCurrency(item.product.price) }}</div>
                </div>
              </div>
              <div class="font-black text-[#1E1B4B] shrink-0 font-mono">
                {{ formatCurrency(item.product.price * item.quantity) }}
              </div>
            </div>
          </div>

          <!-- Price Calculations (Rõ ràng phí ship trước khi thanh toán) -->
          <div class="space-y-3 text-xs font-black uppercase tracking-wider pt-4 border-t-2 border-purple-100">
            <div class="flex items-center justify-between text-neutral-600">
              <span>TẠM TÍNH</span>
              <span class="text-[#1E1B4B] font-mono text-sm">{{ formatCurrency(subtotal) }}</span>
            </div>

            <div class="flex items-center justify-between text-neutral-600">
              <div class="flex flex-col">
                <span>PHÍ VẬN CHUYỂN TOÀN QUỐC</span>
                <span class="text-[10px] text-purple-600 font-normal lowercase">(miễn phí với đơn từ 300.000₫)</span>
              </div>
              <span v-if="shippingFee === 0" class="text-emerald-600 font-black">MIỄN PHÍ (FREESHIP)</span>
              <span v-else class="text-[#1E1B4B] font-mono text-sm">{{ formatCurrency(shippingFee) }}</span>
            </div>

            <div class="pt-4 border-t-2 border-purple-100 flex items-baseline justify-between bg-purple-50/60 p-3 rounded-2xl">
              <div>
                <span class="text-xs text-[#1E1B4B] font-black block">TỔNG THANH TOÁN</span>
                <span class="text-[10px] text-neutral-500 font-mono lowercase">(đã bao gồm phí ship)</span>
              </div>
              <span class="text-2xl text-[#7C3AED] font-mono font-black">{{ formatCurrency(total) }}</span>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            @click="handlePlaceOrder"
            :disabled="isSubmitting"
            class="w-full py-4 px-6 bg-[#7C3AED] hover:bg-[#6D28D9] disabled:bg-neutral-400 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-chatter transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span v-if="!isSubmitting">XÁC NHẬN ĐẶT HÀNG ({{ formatCurrency(total) }}) →</span>
            <span v-else>ĐANG XỬ LÝ...</span>
          </button>

          <p class="text-[10px] text-center text-neutral-400 font-mono">
            Rút một lá, mở ngàn câu chuyện • ChatterDeck
          </p>

        </div>

      </div>

      <!-- If cart is empty redirect -->
      <div v-else class="text-center py-20 bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 space-y-4 max-w-md mx-auto shadow-chatter">
        <p class="text-xs font-black uppercase text-neutral-500">Không có sản phẩm nào trong giỏ hàng để thanh toán.</p>
        <RouterLink to="/shop" class="inline-block px-6 py-3 bg-[#7C3AED] text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-chatter">
          ĐẾN CỬA HÀNG →
        </RouterLink>
      </div>

    </div>
  </div>
</template>
