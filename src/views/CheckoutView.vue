<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useCart } from '../composables/useCart'
import { useAuth } from '../composables/useAuth'
import { useOrders } from '../composables/useOrders'
import { formatCurrency } from '../data/products'

const router = useRouter()
const { cart, subtotal, shippingFee, total, clearCart, showToast } = useCart()
const { user, isLoggedIn } = useAuth()
const { saveOrder } = useOrders()

const paymentMethod = ref('cod') // 'cod' | 'bank'
const isSubmitting = ref(false)
const mockQrConfirmed = ref(false)

const form = ref({
  fullName: '',
  phone: '',
  email: '',
  address: '',
  city: 'TP. Hồ Chí Minh',
  note: ''
})

const applyUserToForm = (u) => {
  if (!u) return
  if (!form.value.fullName) form.value.fullName = u.fullName
  if (!form.value.phone) form.value.phone = u.phone
  if (!form.value.email) form.value.email = u.email
}

onMounted(() => {
  if (isLoggedIn.value && user.value) {
    applyUserToForm(user.value)
  }
})

// Clear prefilled member info immediately if user logs out on /checkout, or update on login
watch(user, (newUser, oldUser) => {
  if (!newUser && oldUser) {
    form.value.fullName = ''
    form.value.phone = ''
    form.value.email = ''
    form.value.address = ''
    form.value.note = ''
    mockQrConfirmed.value = false
  } else if (newUser) {
    form.value.fullName = newUser.fullName
    form.value.phone = newUser.phone
    form.value.email = newUser.email
  }
})

// Deterministic realistic 21x21 QR matrix for mock VietQR payment code
const qrCells = (() => {
  const size = 21
  const cells = []
  const isFinder = (r, c, top, left) => {
    const dr = r - top
    const dc = c - left
    if (dr < 0 || dr > 6 || dc < 0 || dc > 6) return null
    if (dr === 0 || dr === 6 || dc === 0 || dc === 6) return true
    if (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4) return true
    return false
  }
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      // Leave 5x5 center space for brand icon
      if (r >= 8 && r <= 12 && c >= 8 && c <= 12) continue
      const f1 = isFinder(r, c, 0, 0)
      const f2 = isFinder(r, c, 0, 14)
      const f3 = isFinder(r, c, 14, 0)
      if (f1 !== null) { if (f1) cells.push({ r, c }); continue }
      if (f2 !== null) { if (f2) cells.push({ r, c }); continue }
      if (f3 !== null) { if (f3) cells.push({ r, c }); continue }
      // Separator blank ring around finders
      if ((r <= 7 && c <= 7) || (r <= 7 && c >= 13) || (r >= 13 && c <= 7)) continue
      // Timing patterns
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) cells.push({ r, c })
        continue
      }
      // Pseudo-random data modules
      if (((r * 17 + c * 31 + r * c) % 5) < 2 || ((r * 7 + c * 13) % 3 === 0)) {
        cells.push({ r, c })
      }
    }
  }
  return cells
})()

const copyBankText = (text, label) => {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(text).catch(() => {})
  }
  showToast(`Đã sao chép ${label}: ${text}`)
}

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

  // Save order info to persistent order store and sessionStorage
  const orderDetails = {
    orderNumber,
    accountUsername: isLoggedIn.value && user.value ? user.value.username : null,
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
    status: 'pending',
    estimatedDelivery,
    createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' - ' + new Date().toLocaleDateString('vi-VN')
  }

  // Save to persistent orders list for live tracking
  saveOrder(orderDetails)
  
  // Save for immediate display on success page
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

      <!-- Guest Checkout & Order Tracking Code Banner (Khẳng định không cần login vẫn đặt được) -->
      <div
        v-if="!isLoggedIn"
        class="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 text-xs space-y-1 shadow-xs"
      >
        <div class="flex items-center gap-2 font-black text-emerald-900 uppercase">
          <span class="text-base">🟢</span>
          <span>ĐẶT HÀNG NHANH KHÔNG CẦN ĐĂNG NHẬP (GUEST CHECKOUT)</span>
        </div>
        <p class="text-emerald-800 leading-relaxed pl-6">
          Bạn có thể đặt hàng ngay mà <strong>không cần tạo tài khoản hay đăng nhập</strong>. Khi hoàn tất, hệ thống sẽ cấp cho bạn một <strong>Mã đơn hàng riêng (CD-xxxxxx)</strong> để bạn có thể tự tra cứu hành trình giao hàng nhiều trạng thái bất cứ lúc nào!
        </p>
      </div>

      <!-- Logged-in Member Checkout Banner -->
      <div
        v-else
        class="bg-purple-100 border-2 border-purple-300 rounded-2xl p-4 text-xs flex items-center justify-between gap-3 shadow-xs"
      >
        <div class="flex items-center gap-2.5">
          <span class="text-base">👤</span>
          <div>
            <div class="font-black text-[#1E1B4B] uppercase">Đang đặt hàng với tài khoản: {{ user.fullName }}</div>
            <div class="text-purple-700">Đơn hàng sẽ được tự động đồng bộ vào tài khoản thành viên của bạn.</div>
          </div>
        </div>
        <span class="text-[11px] font-bold bg-white text-[#7C3AED] px-3 py-1 rounded-full border border-purple-200">
          ChatterMember
        </span>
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

              <!-- Bank Transfer Details with Mock VietQR Code -->
              <div v-if="paymentMethod === 'bank'" class="p-4 sm:p-5 bg-purple-50/70 rounded-2xl border-2 border-purple-200 text-xs space-y-4 mt-3">
                <div class="flex items-center justify-between border-b border-purple-200 pb-2">
                  <span class="font-black text-[#1E1B4B] uppercase">
                    QUÉT MÃ QR CHUYỂN KHOẢN (MÔ PHỎNG)
                  </span>
                  <span class="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-300">
                    Demo VietQR
                  </span>
                </div>

                <div class="flex flex-col sm:flex-row items-center gap-5">
                  <!-- Mock VietQR Frame -->
                  <div class="bg-white p-3.5 rounded-2xl border-2 border-[#1E1B4B] shadow-sm text-center space-y-2 shrink-0 w-48">
                    <div class="flex items-center justify-between text-[10px] font-black pb-1 border-b border-purple-100">
                      <span class="text-rose-600">Viet<span class="text-blue-700">QR</span></span>
                      <span class="text-[#1E1B4B]">MB Bank</span>
                    </div>

                    <!-- SVG QR Matrix -->
                    <div class="relative w-36 h-36 mx-auto bg-white p-1">
                      <svg viewBox="0 0 21 21" class="w-full h-full" shape-rendering="crispEdges">
                        <rect width="21" height="21" fill="#ffffff" />
                        <rect
                          v-for="(cell, idx) in qrCells"
                          :key="idx"
                          :x="cell.c"
                          :y="cell.r"
                          width="1"
                          height="1"
                          fill="#1E1B4B"
                        />
                      </svg>
                      <!-- Center ChatterDeck Badge -->
                      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div class="w-8 h-8 rounded-lg bg-white p-0.5 border border-[#7C3AED] shadow-xs flex items-center justify-center">
                          <img src="/logo.jpg" alt="CD" class="w-full h-full object-cover rounded-md" />
                        </div>
                      </div>
                    </div>

                    <div class="text-[10px] text-neutral-500 font-semibold leading-tight">
                      Mở App Ngân hàng / MoMo để quét mã mô phỏng
                    </div>
                  </div>

                  <!-- Bank Info + Copy Buttons -->
                  <div class="flex-1 w-full space-y-2.5 text-xs">
                    <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-purple-100">
                      <span class="text-neutral-500">Ngân hàng:</span>
                      <span class="font-bold text-[#1E1B4B]">MB Bank (Quân Đội)</span>
                    </div>

                    <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-purple-100">
                      <span class="text-neutral-500">Số TK:</span>
                      <div class="flex items-center gap-2">
                        <span class="font-black text-[#7C3AED]">0388 999 888</span>
                        <button
                          type="button"
                          @click="copyBankText('0388999888', 'Số tài khoản')"
                          class="text-[10px] px-2 py-0.5 bg-purple-100 hover:bg-purple-200 text-[#7C3AED] rounded-md font-sans font-bold cursor-pointer"
                        >
                          Copy
                        </button>
                      </div>
                    </div>

                    <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-purple-100">
                      <span class="text-neutral-500">Chủ TK:</span>
                      <span class="font-bold text-[#1E1B4B]">CHATTERDECK VIETNAM</span>
                    </div>

                    <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-purple-100">
                      <span class="text-neutral-500">Số tiền:</span>
                      <span class="font-black text-rose-600 text-sm">{{ formatCurrency(total) }}</span>
                    </div>

                    <div class="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-purple-100">
                      <span class="text-neutral-500">Nội dung:</span>
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-[#7C3AED]">CHATTERDECK {{ form.phone || 'SDT' }}</span>
                        <button
                          type="button"
                          @click="copyBankText(`CHATTERDECK ${form.phone || 'SDT'}`, 'Nội dung CK')"
                          class="text-[10px] px-2 py-0.5 bg-purple-100 hover:bg-purple-200 text-[#7C3AED] rounded-md font-sans font-bold cursor-pointer"
                        >
                          Copy
                        </button>
                      </div>
                    </div>

                    <label class="flex items-center gap-2 pt-1 font-sans text-xs font-bold text-[#1E1B4B] cursor-pointer">
                      <input type="checkbox" v-model="mockQrConfirmed" class="accent-[#7C3AED] w-4 h-4" />
                      <span>Tôi đã quét mã / Xác nhận chuyển khoản mô phỏng</span>
                    </label>
                  </div>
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
                  <div class="text-neutral-400 tabular-nums text-[11px]">SL: {{ item.quantity }} × {{ formatCurrency(item.product.price) }}</div>
                </div>
              </div>
              <div class="font-black text-[#1E1B4B] shrink-0 tabular-nums">
                {{ formatCurrency(item.product.price * item.quantity) }}
              </div>
            </div>
          </div>

          <!-- Price Calculations (Rõ ràng phí ship trước khi thanh toán) -->
          <div class="space-y-3 text-xs font-black uppercase tracking-wider pt-4 border-t-2 border-purple-100">
            <div class="flex items-center justify-between text-neutral-600">
              <span>TẠM TÍNH</span>
              <span class="text-[#1E1B4B] tabular-nums text-sm">{{ formatCurrency(subtotal) }}</span>
            </div>

            <div class="flex items-center justify-between text-neutral-600">
              <div class="flex flex-col">
                <span>PHÍ VẬN CHUYỂN TOÀN QUỐC</span>
                <span class="text-[10px] text-purple-600 font-normal normal-case">(miễn phí với đơn từ 300.000₫)</span>
              </div>
              <span v-if="shippingFee === 0" class="text-emerald-600 font-black">MIỄN PHÍ (FREESHIP)</span>
              <span v-else class="text-[#1E1B4B] tabular-nums text-sm">{{ formatCurrency(shippingFee) }}</span>
            </div>

            <div class="pt-4 border-t-2 border-purple-100 flex items-baseline justify-between bg-purple-50/60 p-3 rounded-2xl">
              <div>
                <span class="text-xs text-[#1E1B4B] font-black block">TỔNG THANH TOÁN</span>
                <span class="text-[10px] text-neutral-500 font-medium normal-case">(đã bao gồm phí ship)</span>
              </div>
              <span class="text-2xl text-[#7C3AED] tabular-nums font-black">{{ formatCurrency(total) }}</span>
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

          <p class="text-[11px] text-center text-neutral-400 font-medium">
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
