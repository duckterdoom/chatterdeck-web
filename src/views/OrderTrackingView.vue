<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { useOrders, ORDER_STATUSES, generateTimelineEvents } from '../composables/useOrders'
import { formatCurrency } from '../data/products'

const route = useRoute()
const router = useRouter()
const { user, isLoggedIn } = useAuth()
const { findOrder, getVisibleOrders, updateOrderStatus } = useOrders()

const searchInput = ref('')
const currentOrder = ref(null)
const searchError = ref('')

// Only expose orders relevant to the active auth state (member sees own orders; guest/logged-out sees guest orders only)
const suggestedOrders = computed(() => {
  return getVisibleOrders(user.value).slice(0, 4)
})

const doSearch = (query) => {
  searchError.value = ''
  const term = (query || searchInput.value || '').trim()
  if (!term) {
    searchError.value = 'Vui lòng nhập Mã đơn hàng (ví dụ: CD-529104) hoặc Số điện thoại nhận hàng!'
    return
  }

  const found = findOrder(term)
  if (found) {
    currentOrder.value = found
    searchInput.value = found.orderNumber
  } else {
    currentOrder.value = null
    searchError.value = `Không tìm thấy đơn hàng nào khớp với "${term}". Vui lòng kiểm tra lại mã đơn hoặc số điện thoại!`
  }
}

const loadDefaultForCurrentState = () => {
  const visible = getVisibleOrders(user.value)
  if (isLoggedIn.value && visible.length > 0) {
    currentOrder.value = visible[0]
    searchInput.value = visible[0].orderNumber
  } else {
    currentOrder.value = null
    searchInput.value = ''
  }
}

onMounted(() => {
  const codeFromUrl = route.query.code || route.query.tracking
  if (codeFromUrl) {
    const found = findOrder(codeFromUrl)
    // Prevent stale URL from showing an old logged-in member's order after logout
    if (found && (!found.accountUsername || (isLoggedIn.value && user.value?.username === found.accountUsername))) {
      currentOrder.value = found
      searchInput.value = found.orderNumber
    } else {
      router.replace('/tra-cuu-don-hang')
      loadDefaultForCurrentState()
    }
  } else {
    loadDefaultForCurrentState()
  }
})

// React cleanly whenever user logs out or switches account
watch(user, (newUser, oldUser) => {
  searchError.value = ''
  if (!newUser && oldUser) {
    // User logged out: wipe any trace of the logged-out user's order from tracking screen & URL
    currentOrder.value = null
    searchInput.value = ''
    if (route.query.code || route.query.tracking) {
      router.replace('/tra-cuu-don-hang')
    }
  } else if (newUser) {
    // Logged in or switched account: load only this account's orders
    const visible = getVisibleOrders(newUser)
    if (visible.length > 0) {
      currentOrder.value = visible[0]
      searchInput.value = visible[0].orderNumber
    } else {
      currentOrder.value = null
      searchInput.value = ''
    }
  }
})

const currentStatusMeta = computed(() => {
  if (!currentOrder.value) return ORDER_STATUSES.pending
  return ORDER_STATUSES[currentOrder.value.status] || ORDER_STATUSES.pending
})

const timelineEvents = computed(() => {
  if (!currentOrder.value) return []
  return generateTimelineEvents(
    currentOrder.value.status,
    currentOrder.value.createdAt,
    currentOrder.value.customer?.city
  )
})

const setStatusSim = (newKey) => {
  if (currentOrder.value) {
    updateOrderStatus(currentOrder.value.orderNumber, newKey)
    currentOrder.value = { ...currentOrder.value, status: newKey }
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      
      <!-- Page Header -->
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 bg-purple-100 text-[#7C3AED] text-xs font-black uppercase tracking-wider rounded-full">
          <span>🚚</span> THEO DÕI HÀNH TRÌNH ĐƠN HÀNG
        </div>
        <h1 class="text-2xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
          TRA CỨU TIẾN ĐỘ GIAO HÀNG
        </h1>
        <p class="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto leading-relaxed">
          Khách hàng không cần đăng nhập vẫn có thể tra cứu đơn hàng bất kỳ lúc nào bằng <strong>Mã đơn hàng (CD-xxxxxx)</strong> hoặc <strong>Số điện thoại</strong>.
        </p>
      </div>

      <!-- Search Box Card -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-4">
        <form @submit.prevent="doSearch(searchInput)" class="flex flex-col sm:flex-row gap-3">
          <div class="relative flex-1">
            <span class="absolute left-4 top-3.5 text-neutral-400 text-sm">🔍</span>
            <input
              v-model="searchInput"
              type="text"
              placeholder="Nhập mã đơn (VD: CD-529104) hoặc SĐT đặt hàng..."
              class="w-full pl-10 pr-4 py-3 border-2 border-[#1E1B4B] rounded-2xl text-xs sm:text-sm font-bold placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>
          <button
            type="submit"
            class="px-7 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-2xl shadow-chatter transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            TRA CỨU ĐƠN →
          </button>
        </form>

        <!-- Scoped Quick Lookup Suggestions -->
        <div v-if="suggestedOrders.length > 0" class="flex flex-wrap items-center gap-2 text-xs pt-1">
          <span class="text-neutral-500 font-bold text-[11px] uppercase">
            {{ isLoggedIn ? `Đơn hàng của ${user.shortName}:` : 'Gợi ý đơn vãng lai:' }}
          </span>
          <button
            v-for="sample in suggestedOrders"
            :key="sample.orderNumber"
            @click="doSearch(sample.orderNumber)"
            class="px-2.5 py-1 bg-purple-50 hover:bg-purple-100 text-[#7C3AED] font-mono font-bold rounded-lg border border-purple-200 transition-colors cursor-pointer text-[11px]"
          >
            {{ sample.orderNumber }} ({{ sample.customer.fullName }})
          </button>
        </div>

        <div v-else-if="isLoggedIn" class="text-xs text-neutral-500 italic pt-1">
          Tài khoản <strong>{{ user.fullName }}</strong> hiện chưa có đơn hàng nào. Bạn vẫn có thể nhập mã đơn hàng để tra cứu!
        </div>

        <!-- Search Error Alert -->
        <div v-if="searchError" class="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold">
          {{ searchError }}
        </div>
      </div>

      <!-- Prompt state when no order selected -->
      <div v-if="!currentOrder && !searchError" class="bg-white border-2 border-dashed border-purple-300 rounded-3xl p-8 text-center space-y-3">
        <div class="text-4xl">🔎</div>
        <h2 class="text-lg font-black text-[#1E1B4B]">Nhập mã đơn hàng để xem tiến độ 4 trạng thái</h2>
        <p class="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
          Sau khi đặt hàng (không cần đăng nhập), bạn sẽ nhận được mã riêng dạng <strong class="font-mono text-[#7C3AED]">CD-xxxxxx</strong>. Nhập mã hoặc chọn đơn gợi ý phía trên để theo dõi ngay!
        </p>
      </div>

      <!-- Order Details & Multi-status Stepper -->
      <div v-if="currentOrder" class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-10 shadow-chatter space-y-8">
        
        <!-- Header Row with Order Code & Current Status Badge -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-purple-100">
          <div>
            <div class="text-[11px] font-bold text-neutral-400 uppercase">Mã đơn hàng của bạn:</div>
            <div class="text-2xl sm:text-3xl font-black text-[#7C3AED] font-mono tracking-tight flex flex-wrap items-center gap-2 mt-0.5">
              <span>{{ currentOrder.orderNumber }}</span>
              <span class="text-[11px] font-bold px-3 py-0.5 rounded-full border bg-purple-50 text-purple-700 font-sans">
                {{ currentOrder.customer?.fullName }}
              </span>
            </div>
            <div class="text-xs text-neutral-500 mt-1">
              Thời gian đặt: <strong class="text-[#1E1B4B] tabular-nums">{{ currentOrder.createdAt }}</strong>
            </div>
          </div>

          <!-- Current Status Badge -->
          <div class="sm:text-right space-y-1 shrink-0">
            <div class="text-[11px] font-bold text-neutral-400 uppercase">Trạng thái hiện tại:</div>
            <span
              class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl text-xs sm:text-sm font-black border uppercase tracking-wide whitespace-nowrap"
              :class="currentStatusMeta.badgeClass"
            >
              <span>{{ currentStatusMeta.icon }}</span>
              <span>{{ currentStatusMeta.title }}</span>
            </span>
          </div>
        </div>

        <!-- Multi-step Visual Progress Tracker (4 Bước) -->
        <div class="space-y-5">
          <div class="text-xs font-black uppercase tracking-wider text-[#1E1B4B]">
            TIẾN TRÌNH GIAO HÀNG (4 BƯỚC)
          </div>

          <div class="relative">
            <!-- Background connecting line perfectly centered from Step 1 to Step 4 -->
            <div class="hidden sm:block absolute top-6 left-[12.5%] right-[12.5%] h-1 bg-neutral-200 z-0 rounded-full">
              <div
                class="h-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-emerald-500 transition-all duration-500 rounded-full"
                :style="{ width: `${((currentStatusMeta.step - 1) / 3) * 100}%` }"
              ></div>
            </div>

            <!-- Steps Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-2 relative z-10">
              <div
                v-for="(st, key) in ORDER_STATUSES"
                :key="key"
                class="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2.5"
              >
                <!-- Step Circle -->
                <div
                  class="w-12 h-12 rounded-2xl border-2 flex items-center justify-center font-black text-sm transition-all shadow-sm shrink-0"
                  :class="st.step <= currentStatusMeta.step
                    ? 'bg-[#7C3AED] border-[#1E1B4B] text-white shadow-xs'
                    : 'bg-white border-neutral-300 text-neutral-400'"
                >
                  <span v-if="st.step < currentStatusMeta.step">✓</span>
                  <span v-else>{{ st.icon }}</span>
                </div>

                <!-- Step Info -->
                <div class="text-left sm:text-center px-1">
                  <div
                    class="text-xs font-black uppercase tracking-wide leading-tight"
                    :class="st.step <= currentStatusMeta.step ? 'text-[#1E1B4B]' : 'text-neutral-400'"
                  >
                    {{ st.title }}
                  </div>
                  <div class="text-[11px] text-neutral-500 mt-1 leading-snug">
                    {{ st.subtitle }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive Status Simulator -->
        <div class="p-4 bg-purple-50/70 border border-purple-200 rounded-2xl space-y-3">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-black uppercase text-purple-900">
            <span>🎮 MÔ PHỎNG ĐỔI TRẠNG THÁI (ĐỂ TEST TIẾN TRÌNH):</span>
            <span class="text-[11px] font-semibold normal-case text-purple-700">(chọn trạng thái để xem cập nhật tức thì)</span>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              v-for="(st, key) in ORDER_STATUSES"
              :key="key"
              @click="setStatusSim(key)"
              class="py-2.5 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
              :class="currentOrder.status === key
                ? 'bg-[#7C3AED] text-white border-[#1E1B4B] shadow-sm'
                : 'bg-white text-neutral-700 border-purple-200 hover:bg-purple-100'"
            >
              <span>{{ st.icon }}</span>
              <span>{{ st.title }}</span>
            </button>
          </div>
        </div>

        <!-- Carrier & Logistics Info Box -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-purple-50/40 rounded-2xl border border-purple-100 text-xs">
          <div>
            <span class="text-[10px] uppercase font-bold text-neutral-400 block">Đơn vị vận chuyển:</span>
            <span class="font-black text-[#1E1B4B] text-sm">{{ currentOrder.carrier || 'Giao Hàng Tiết Kiệm (GHTK)' }}</span>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-neutral-400 block">Mã vận đơn bưu tá:</span>
            <span class="font-black text-[#7C3AED] font-mono text-sm">{{ currentOrder.trackingCode || 'GHTK-98218491' }}</span>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-neutral-400 block">Hỗ trợ giao hàng:</span>
            <span class="font-black text-[#1E1B4B]">Hotline 0988.123.456 (24/7)</span>
          </div>
        </div>

        <!-- Detailed Journey Timeline Logs -->
        <div class="space-y-3">
          <h3 class="text-xs font-black uppercase tracking-wider text-[#1E1B4B] pb-2 border-b border-purple-100">
            CHI TIẾT NHẬT KÝ HÀNH TRÌNH
          </h3>
          <div class="space-y-4 pl-2">
            <div
              v-for="(ev, idx) in timelineEvents"
              :key="idx"
              class="flex items-start gap-3.5 relative pb-3"
            >
              <!-- Connecting vertical line -->
              <div
                v-if="idx < timelineEvents.length - 1"
                class="absolute left-2.5 top-5 bottom-0 w-0.5"
                :class="ev.done ? 'bg-[#7C3AED]' : 'bg-neutral-200'"
              ></div>

              <!-- Status dot -->
              <div
                class="w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 z-10"
                :class="ev.done
                  ? 'bg-[#7C3AED] border-[#1E1B4B] text-white'
                  : 'bg-white border-neutral-300 text-neutral-300'"
              >
                {{ ev.done ? '✓' : '•' }}
              </div>

              <div class="flex-1 space-y-0.5 text-xs">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span class="font-bold text-[#1E1B4B]" :class="{ 'text-[#7C3AED]': ev.done }">
                    {{ ev.title }}
                  </span>
                  <span class="tabular-nums font-semibold text-[11px] text-neutral-400 shrink-0">{{ ev.time }}</span>
                </div>
                <p class="text-neutral-600 text-[11px] leading-relaxed">{{ ev.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Order Items & Shipping Address Summary -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t-2 border-purple-100">
          
          <!-- Left: Customer Information -->
          <div class="space-y-2 text-xs">
            <h4 class="font-black uppercase tracking-wider text-[#1E1B4B] pb-1 border-b border-purple-100">
              📍 ĐỊA CHỈ NHẬN HÀNG
            </h4>
            <div class="font-bold text-[#1E1B4B]">{{ currentOrder.customer?.fullName }}</div>
            <div class="text-neutral-600">Số điện thoại: <strong>{{ currentOrder.customer?.phone }}</strong></div>
            <div class="text-neutral-600 leading-relaxed">
              Địa chỉ: {{ currentOrder.customer?.address }}, {{ currentOrder.customer?.city }}
            </div>
            <div v-if="currentOrder.customer?.note" class="text-purple-700 italic pt-1">
              Ghi chú: "{{ currentOrder.customer?.note }}"
            </div>
          </div>

          <!-- Right: Items & Totals -->
          <div class="space-y-3 text-xs">
            <h4 class="font-black uppercase tracking-wider text-[#1E1B4B] pb-1 border-b border-purple-100">
              📦 SẢN PHẨM TRONG ĐƠN ({{ currentOrder.items?.length || 1 }})
            </h4>
            <div class="space-y-2 max-h-48 overflow-y-auto pr-1">
              <div
                v-for="item in currentOrder.items"
                :key="item.id"
                class="flex items-center justify-between gap-2"
              >
                <div class="flex items-center gap-2">
                  <img
                    v-if="item.image"
                    :src="item.image"
                    :alt="item.name"
                    class="w-9 h-9 rounded-lg object-cover border border-purple-200 shrink-0"
                  />
                  <div>
                    <div class="font-bold text-[#1E1B4B] line-clamp-1">{{ item.name }}</div>
                    <div class="text-neutral-400 tabular-nums text-[11px]">SL: {{ item.quantity }} × {{ formatCurrency(item.price) }}</div>
                  </div>
                </div>
                <span class="font-bold tabular-nums text-[#1E1B4B] shrink-0">
                  {{ formatCurrency(item.price * item.quantity) }}
                </span>
              </div>
            </div>

            <div class="pt-2 border-t border-purple-100 space-y-1 tabular-nums text-[11px]">
              <div class="flex justify-between text-neutral-500">
                <span>Tạm tính:</span>
                <span>{{ formatCurrency(currentOrder.subtotal) }}</span>
              </div>
              <div class="flex justify-between text-neutral-500">
                <span>Phí ship:</span>
                <span>{{ currentOrder.shippingFee === 0 ? 'MIỄN PHÍ' : formatCurrency(currentOrder.shippingFee) }}</span>
              </div>
              <div class="flex justify-between text-xs font-black text-[#7C3AED] pt-1 border-t border-purple-100">
                <span>TỔNG THANH TOÁN:</span>
                <span class="text-sm">{{ formatCurrency(currentOrder.total) }}</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Back to shop actions -->
        <div class="pt-4 border-t-2 border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <RouterLink
            to="/shop"
            class="text-[#1E1B4B] hover:text-[#7C3AED] font-black uppercase tracking-wider flex items-center gap-1.5"
          >
            ← Tiếp tục mua sắm
          </RouterLink>

          <a
            href="tel:0988123456"
            class="px-5 py-2.5 bg-purple-50 hover:bg-purple-100 text-[#7C3AED] rounded-xl font-bold border border-purple-200 transition-colors"
          >
            📞 Cần hỗ trợ thay đổi địa chỉ? Gọi 0988.123.456
          </a>
        </div>

      </div>

    </div>
  </div>
</template>
