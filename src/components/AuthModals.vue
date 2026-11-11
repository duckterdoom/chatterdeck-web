<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import { useCart } from '../composables/useCart'

const router = useRouter()
const {
  user,
  showLoginModal,
  showMemberModal,
  selectedProgram,
  notifications,
  login,
  logout
} = useAuth()
const { showToast } = useCart()

const loginForm = ref({
  name: 'Nguyễn Minh Việt',
  phone: '0988 123 456',
  email: 'minhviet@chatterdeck.vn',
  password: '••••••'
})

const handleLoginSubmit = () => {
  login(loginForm.value)
  showToast(`Chào mừng ${user.value.fullName} đã đăng nhập ChatterMember!`)
}

const handleQuickDemoLogin = () => {
  login({
    name: 'Nguyễn Minh Việt',
    phone: '0988 123 456',
    email: 'minhviet@chatterdeck.vn'
  })
  showToast('Đăng nhập thành công với tài khoản mẫu: Minh Việt!')
}

const copyVoucher = (code) => {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    navigator.clipboard.writeText(code).catch(() => {})
  }
  showToast(`Đã sao chép mã ưu đãi: ${code}`)
}

const goToAction = (path) => {
  selectedProgram.value = null
  showMemberModal.value = false
  router.push(path)
}
</script>

<template>
  <!-- 1. Mock Login Modal -->
  <transition name="fade">
    <div
      v-if="showLoginModal"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1E1B4B]/60 backdrop-blur-sm"
      @click.self="showLoginModal = false"
    >
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-chatter space-y-5 relative">
        <button
          @click="showLoginModal = false"
          class="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-50 hover:bg-purple-100 text-[#1E1B4B] font-black text-sm flex items-center justify-center cursor-pointer"
          title="Đóng"
        >
          ✕
        </button>

        <div class="text-center space-y-2">
          <div class="w-12 h-12 mx-auto rounded-2xl overflow-hidden border-2 border-[#1E1B4B] shadow-xs">
            <img src="/logo.jpg" alt="ChatterDeck" class="w-full h-full object-cover" />
          </div>
          <span class="inline-block px-3 py-0.5 bg-purple-100 text-[#7C3AED] text-[10px] font-black uppercase tracking-wider rounded-full">
            CHATTERMEMBER (ĐĂNG NHẬP MÔ PHỎNG)
          </span>
          <h2 class="text-2xl font-black text-[#1E1B4B]">ĐĂNG NHẬP TÀI KHOẢN</h2>
          <p class="text-xs text-neutral-500">
            Đăng nhập để mở khóa thông báo ưu đãi, voucher & minigame. <br />
            <strong class="text-purple-700">(Khách hàng không cần đăng nhập vẫn mua sắm bình thường!)</strong>
          </p>
        </div>

        <form @submit.prevent="handleLoginSubmit" class="space-y-3.5 text-xs">
          <div>
            <label class="block font-black uppercase tracking-wider text-[#1E1B4B] mb-1">
              Tên hiển thị / Họ tên
            </label>
            <input
              v-model="loginForm.name"
              type="text"
              required
              placeholder="Ví dụ: Nguyễn Minh Việt"
              class="w-full px-3.5 py-2.5 border-2 border-[#1E1B4B] rounded-xl font-bold focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>

          <div>
            <label class="block font-black uppercase tracking-wider text-[#1E1B4B] mb-1">
              Số điện thoại hoặc Email
            </label>
            <input
              v-model="loginForm.phone"
              type="text"
              placeholder="0988 123 456"
              class="w-full px-3.5 py-2.5 border-2 border-[#1E1B4B] rounded-xl font-bold focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>

          <div>
            <label class="block font-black uppercase tracking-wider text-[#1E1B4B] mb-1">
              Mật khẩu (Nhập bất kỳ để thử)
            </label>
            <input
              v-model="loginForm.password"
              type="password"
              placeholder="••••••••"
              class="w-full px-3.5 py-2.5 border-2 border-[#1E1B4B] rounded-xl font-bold focus:outline-hidden focus:border-[#7C3AED]"
            />
          </div>

          <button
            type="submit"
            class="w-full py-3.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black uppercase tracking-wider rounded-2xl shadow-chatter transition-all cursor-pointer mt-2"
          >
            ĐĂNG NHẬP NGAY →
          </button>
        </form>

        <div class="relative flex py-1 items-center">
          <div class="flex-grow border-t border-purple-100"></div>
          <span class="flex-shrink mx-3 text-[10px] font-bold uppercase text-neutral-400">Hoặc dùng thử nhanh</span>
          <div class="flex-grow border-t border-purple-100"></div>
        </div>

        <button
          @click="handleQuickDemoLogin"
          type="button"
          class="w-full py-3 bg-purple-50 hover:bg-purple-100 text-[#7C3AED] border-2 border-purple-200 font-black text-xs uppercase tracking-wider rounded-2xl transition-colors cursor-pointer"
        >
          ⚡ Đăng nhập nhanh 1-Click: Minh Việt
        </button>
      </div>
    </div>
  </transition>

  <!-- 2. ChatterMember Portal Modal ("Truy cập ChatterMember") -->
  <transition name="fade">
    <div
      v-if="showMemberModal && user"
      class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#1E1B4B]/60 backdrop-blur-sm"
      @click.self="showMemberModal = false"
    >
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-chatter space-y-5 relative max-h-[90vh] overflow-y-auto">
        <button
          @click="showMemberModal = false"
          class="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-50 hover:bg-purple-100 text-[#1E1B4B] font-black text-sm flex items-center justify-center cursor-pointer"
        >
          ✕
        </button>

        <!-- Member Header Card -->
        <div class="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#EC4899] text-white rounded-2xl p-5 space-y-3 shadow-md">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <img src="/logo.jpg" alt="Member" class="w-11 h-11 rounded-full border-2 border-white bg-white object-cover" />
              <div>
                <div class="text-xs font-bold text-purple-100 uppercase">{{ user.tier }}</div>
                <div class="text-lg font-black">{{ user.fullName }}</div>
              </div>
            </div>
            <div class="text-right">
              <div class="text-[10px] uppercase text-purple-100 font-bold">Điểm tích lũy</div>
              <div class="text-xl font-black text-[#FEF08A]">{{ user.points.toLocaleString('vi-VN') }} đ</div>
            </div>
          </div>
          <div class="text-[11px] bg-white/15 px-3 py-1.5 rounded-xl backdrop-blur-xs">
            ✨ Thành viên được ưu tiên tham gia Minigame rút bài & nhận mã giảm giá hàng tháng!
          </div>
        </div>

        <!-- Active Member Vouchers / Programs -->
        <div class="space-y-3">
          <h3 class="text-xs font-black uppercase tracking-wider text-[#1E1B4B]">
            CHƯƠNG TRÌNH & VOUCHER DÀNH CHO BẠN
          </h3>

          <div
            v-for="item in notifications"
            :key="item.id"
            class="p-3.5 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2 text-xs"
          >
            <div class="font-bold text-[#1E1B4B]">{{ item.detailTitle }}</div>
            <p class="text-neutral-600 text-[11px] leading-relaxed">{{ item.detailBody }}</p>
            <div class="flex items-center justify-between pt-1">
              <button
                v-if="item.voucherCode"
                @click="copyVoucher(item.voucherCode)"
                class="px-3 py-1 bg-white border border-[#7C3AED] text-[#7C3AED] rounded-lg font-mono font-black text-[11px] hover:bg-purple-50 cursor-pointer"
              >
                📋 Copy mã: {{ item.voucherCode }}
              </button>
              <span v-else class="text-[11px] text-emerald-600 font-bold">● Đang áp dụng</span>
              <button
                @click="goToAction(item.ctaPath)"
                class="text-[#7C3AED] font-black text-[11px] hover:underline cursor-pointer"
              >
                {{ item.ctaText }} →
              </button>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-purple-100">
          <button
            @click="logout(); showToast('Đã đăng xuất tài khoản')"
            class="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
          >
            Đăng xuất tài khoản
          </button>
          <button
            @click="showMemberModal = false"
            class="px-6 py-2.5 bg-[#1E1B4B] text-white text-xs font-black uppercase rounded-xl cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  </transition>

  <!-- 3. Single Program / Notification Detail Modal -->
  <transition name="fade">
    <div
      v-if="selectedProgram"
      class="fixed inset-0 z-[105] flex items-center justify-center p-4 bg-[#1E1B4B]/60 backdrop-blur-sm"
      @click.self="selectedProgram = null"
    >
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl max-w-md w-full p-6 shadow-chatter space-y-4 relative">
        <button
          @click="selectedProgram = null"
          class="absolute top-4 right-4 w-8 h-8 rounded-full bg-purple-50 hover:bg-purple-100 text-[#1E1B4B] font-black text-sm flex items-center justify-center cursor-pointer"
        >
          ✕
        </button>

        <div class="space-y-1 pr-8">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">
            CHI TIẾT CHƯƠNG TRÌNH • {{ selectedProgram.time }}
          </span>
          <h3 class="text-lg font-black text-[#1E1B4B]">
            {{ selectedProgram.detailTitle }}
          </h3>
        </div>

        <p class="text-xs sm:text-sm text-neutral-700 leading-relaxed bg-purple-50/60 p-4 rounded-2xl border border-purple-100">
          {{ selectedProgram.detailBody }}
        </p>

        <div
          v-if="selectedProgram.voucherCode"
          class="flex items-center justify-between p-3 bg-amber-50 border-2 border-dashed border-amber-400 rounded-xl"
        >
          <div>
            <div class="text-[10px] font-bold uppercase text-amber-800">Mã ưu đãi của bạn</div>
            <div class="font-mono font-black text-base text-[#1E1B4B]">{{ selectedProgram.voucherCode }}</div>
          </div>
          <button
            @click="copyVoucher(selectedProgram.voucherCode)"
            class="px-3.5 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-black rounded-xl cursor-pointer"
          >
            Sao chép
          </button>
        </div>

        <div class="flex gap-3 pt-2">
          <button
            @click="selectedProgram = null"
            class="flex-1 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-black uppercase rounded-xl cursor-pointer"
          >
            Đóng
          </button>
          <button
            @click="goToAction(selectedProgram.ctaPath)"
            class="flex-1 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-black uppercase rounded-xl shadow-sm cursor-pointer"
          >
            {{ selectedProgram.ctaText }} →
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>
