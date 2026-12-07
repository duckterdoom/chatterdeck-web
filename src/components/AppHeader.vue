<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCart } from '../composables/useCart'
import { useAuth } from '../composables/useAuth'

const route = useRoute()
const { itemCount, showToast } = useCart()
const {
  user,
  isLoggedIn,
  notifications,
  unreadCount,
  showLoginModal,
  showMemberModal,
  logout,
  markAllAsRead,
  openProgramDetail
} = useAuth()

const mobileMenuOpen = ref(false)
const policyDropdownOpen = ref(false)
const accountDropdownOpen = ref(false)
const notiFilter = ref('all') // 'all' | 'cskh' | 'game'

const filteredNotifications = computed(() => {
  if (notiFilter.value === 'all') return notifications.value
  if (notiFilter.value === 'cskh') return notifications.value.filter(n => n.category === 'cskh')
  return notifications.value.filter(n => n.category === 'game' || n.category === 'promo')
})

const navLinks = [
  { name: 'CỬA HÀNG', path: '/shop' },
  { name: 'CHỦ ĐỀ', path: '/#chu-de' },
  { name: 'RÚT BÀI', path: '/#rut-bai' },
  { name: 'TRA CỨU ĐƠN', path: '/tra-cuu-don-hang' },
  { name: 'VỀ CHÚNG TÔI', path: '/#cau-chuyen' },
  { name: 'LIÊN HỆ', path: '/#lien-he' }
]

const policyLinks = [
  { name: '📦 Chính sách giao hàng & Freeship', path: '/chinh-sach/giao-hang' },
  { name: '🔄 Chính sách đổi trả 14 ngày (kể cả đổi ý)', path: '/chinh-sach/doi-tra' },
  { name: '🔒 Chính sách bảo mật thông tin', path: '/chinh-sach/bao-mat' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const handleOpenMember = () => {
  accountDropdownOpen.value = false
  showMemberModal.value = true
}

const handleProgramClick = (item) => {
  accountDropdownOpen.value = false
  openProgramDetail(item)
}

const handleLogout = () => {
  accountDropdownOpen.value = false
  logout()
  showToast('Đã đăng xuất tài khoản')
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-purple-100 transition-all">
    <!-- Top Running Marquee Ticker -->
    <div class="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#EC4899] text-white overflow-hidden py-2 text-xs font-black uppercase tracking-wider select-none border-b border-purple-900/20">
      <div class="animate-marquee whitespace-nowrap flex items-center">
        <span class="inline-flex items-center gap-5 pr-5">
          <span class="px-2.5 py-0.5 bg-white/20 rounded-full text-[#FEF08A]">🎓 DỰ ÁN CỦA SINH VIÊN MÔN EBU</span>
          <span class="text-white/60">★</span>
          <span>💜 CHATTERDECK – MỖI LÁ BÀI MỘT CÂU CHUYỆN</span>
          <span class="text-white/60">★</span>
          <span>✨ RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN</span>
          <span class="text-white/60">★</span>
          <span>☕ BIẾN KHOẢNG LẶNG THÀNH CUỘC TRÒ CHUYỆN ĐÁNG NHỚ</span>
          <span class="text-white/60">★</span>
          <span>🃏 BÓC PHỐT • THỬ THÁCH • GÓC THẤU HIỂU</span>
          <span class="text-white/60">★</span>
          <span>🔮 KÍNH LỌC ĐỎ KHÁM PHÁ CÂU HỎI ẨN</span>
          <span class="text-white/60">★</span>
          <span>🚀 MIỄN PHÍ VẬN CHUYỂN ĐƠN TỪ 300.000₫</span>
          <span class="text-white/60">★</span>
        </span>
        <!-- Duplicate for seamless loop -->
        <span class="inline-flex items-center gap-5 pr-5">
          <span class="px-2.5 py-0.5 bg-white/20 rounded-full text-[#FEF08A]">🎓 DỰ ÁN CỦA SINH VIÊN MÔN EBU</span>
          <span class="text-white/60">★</span>
          <span>💜 CHATTERDECK – MỖI LÁ BÀI MỘT CÂU CHUYỆN</span>
          <span class="text-white/60">★</span>
          <span>✨ RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN</span>
          <span class="text-white/60">★</span>
          <span>☕ BIẾN KHOẢNG LẶNG THÀNH CUỘC TRÒ CHUYỆN ĐÁNG NHỚ</span>
          <span class="text-white/60">★</span>
          <span>🃏 BÓC PHỐT • THỬ THÁCH • GÓC THẤU HIỂU</span>
          <span class="text-white/60">★</span>
          <span>🔮 KÍNH LỌC ĐỎ KHÁM PHÁ CÂU HỎI ẨN</span>
          <span class="text-white/60">★</span>
          <span>🚀 MIỄN PHÍ VẬN CHUYỂN ĐƠN TỪ 300.000₫</span>
          <span class="text-white/60">★</span>
        </span>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between gap-4 h-16 sm:h-20">
        
        <!-- Logo -->
        <div class="flex items-center shrink-0">
          <RouterLink to="/" class="flex items-center gap-2.5 group shrink-0" @click="closeMobileMenu">
            <!-- ChatterDeck Image Logo -->
            <img
              src="/logo.jpg"
              alt="ChatterDeck Logo"
              class="w-10 h-10 object-cover rounded-2xl shadow-chatter group-hover:rotate-6 transition-transform duration-200 border border-purple-200 shrink-0"
            />
            <div class="flex flex-col whitespace-nowrap">
              <span class="text-xl xl:text-2xl font-black tracking-tight text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors leading-none">
                Chatter<span class="text-[#7C3AED]">Deck</span>
              </span>
              <span class="text-[10px] font-bold tracking-wide text-purple-600 mt-0.5 hidden xl:block whitespace-nowrap">
                Mỗi lá bài một câu chuyện
              </span>
            </div>
          </RouterLink>
        </div>

        <!-- Desktop Navigation (Single-line centered with crisp spacing) -->
        <nav class="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-6 min-w-0">
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            class="inline-flex items-center text-[11px] xl:text-xs font-extrabold uppercase tracking-normal transition-colors duration-150 relative py-1.5 whitespace-nowrap shrink-0 hover:text-[#7C3AED]"
            :class="route.path === link.path ? 'text-[#7C3AED]' : 'text-neutral-700'"
          >
            {{ link.name }}
            <span
              v-if="route.path === link.path"
              class="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#7C3AED] rounded-full"
            ></span>
          </RouterLink>

          <!-- Policies Dropdown Menu on Desktop -->
          <div
            class="relative shrink-0"
            @mouseenter="policyDropdownOpen = true"
            @mouseleave="policyDropdownOpen = false"
          >
            <button
              class="inline-flex items-center gap-1 text-[11px] xl:text-xs font-extrabold uppercase tracking-normal transition-colors duration-150 py-1.5 hover:text-[#7C3AED] whitespace-nowrap cursor-pointer"
              :class="route.path.startsWith('/chinh-sach') ? 'text-[#7C3AED]' : 'text-neutral-700'"
            >
              <span>CHÍNH SÁCH</span>
              <svg class="w-3.5 h-3.5 transition-transform shrink-0" :class="{ 'rotate-180': policyDropdownOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Flyout -->
            <transition name="fade">
              <div
                v-show="policyDropdownOpen"
                class="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border-2 border-purple-200 p-2 z-50 space-y-1"
              >
                <RouterLink
                  v-for="p in policyLinks"
                  :key="p.path"
                  :to="p.path"
                  class="block px-3 py-2 rounded-xl text-xs font-bold text-neutral-800 hover:bg-purple-50 hover:text-[#7C3AED] transition-colors"
                  :class="{ 'bg-purple-50 text-[#7C3AED]': route.path === p.path }"
                  @click="policyDropdownOpen = false"
                >
                  {{ p.name }}
                </RouterLink>
              </div>
            </transition>
          </div>
        </nav>

        <!-- Right Side: Cart + Account + Mobile Hamburger -->
        <div class="flex items-center gap-2 sm:gap-2.5 relative shrink-0">
          <!-- Cart Button -->
          <RouterLink
            to="/cart"
            class="flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full border-2 border-[#1E1B4B] bg-white hover:bg-purple-50 text-[#1E1B4B] shadow-sm hover:shadow-chatter transition-all duration-200 whitespace-nowrap shrink-0"
            title="Giỏ hàng của bạn"
          >
            <svg class="w-4 h-4 text-[#7C3AED] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span class="hidden sm:inline text-[11px] xl:text-xs font-black uppercase tracking-normal whitespace-nowrap">GIỎ HÀNG</span>
            
            <span
              class="w-5 h-5 rounded-full bg-[#7C3AED] text-white text-[11px] font-black flex items-center justify-center shadow-sm shrink-0"
              :class="{ 'animate-bounce': itemCount > 0 }"
            >
              {{ itemCount }}
            </span>
          </RouterLink>

          <!-- Guest: Login Button -->
          <button
            v-if="!isLoggedIn"
            @click="showLoginModal = true"
            class="flex items-center gap-1.5 px-3 xl:px-4 py-2 rounded-full border-2 border-[#7C3AED] bg-purple-50 hover:bg-[#7C3AED] hover:text-white text-[#7C3AED] text-[11px] xl:text-xs font-black uppercase tracking-normal shadow-sm transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
            title="Đăng nhập thành viên ChatterMember"
          >
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span class="hidden sm:inline whitespace-nowrap">ĐĂNG NHẬP</span>
          </button>

          <!-- Logged In: Account Pill Button + Dropdown (Modeled after Image 2) -->
          <div v-else class="relative shrink-0">
            <button
              @click="accountDropdownOpen = !accountDropdownOpen"
              class="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs shadow-sm transition-all cursor-pointer border-2 border-[#1E1B4B] whitespace-nowrap"
              title="Tài khoản & Chương trình ưu đãi"
            >
              <span class="max-w-[110px] truncate">{{ user.shortName }}</span>
              <div class="relative">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span
                  v-if="unreadCount > 0"
                  class="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-amber-400 text-[#1E1B4B] text-[10px] font-black flex items-center justify-center border border-[#1E1B4B]"
                >
                  {{ unreadCount }}
                </span>
              </div>
            </button>

            <!-- Click-outside backdrop -->
            <div
              v-if="accountDropdownOpen"
              class="fixed inset-0 z-40"
              @click="accountDropdownOpen = false"
            ></div>

            <!-- Account & Notifications Dropdown Panel (Image 2 Layout) -->
            <transition name="fade">
              <div
                v-if="accountDropdownOpen"
                class="absolute right-0 mt-3 w-[340px] sm:w-[390px] bg-white rounded-3xl shadow-2xl border-2 border-[#1E1B4B] z-50 overflow-hidden text-[#1E1B4B]"
              >
                <!-- Top Member Portal Card (like "Truy cập Smember >" in Image 2) -->
                <div class="p-3.5 pb-2">
                  <button
                    @click="handleOpenMember"
                    class="w-full flex items-center justify-between p-3 rounded-2xl border-2 border-[#7C3AED] bg-purple-50/40 hover:bg-purple-50 transition-colors cursor-pointer group"
                  >
                    <div class="flex items-center gap-3">
                      <img src="/logo.jpg" alt="ChatterMember" class="w-9 h-9 rounded-full object-cover border border-purple-300 bg-white" />
                      <div class="text-left">
                        <div class="text-sm font-black text-[#7C3AED] group-hover:underline">Truy cập ChatterMember</div>
                        <div class="text-[11px] text-neutral-500 font-semibold">{{ user.fullName }} • {{ user.points.toLocaleString('vi-VN') }} điểm</div>
                      </div>
                    </div>
                    <span class="text-[#7C3AED] font-black text-lg">›</span>
                  </button>
                </div>

                <!-- Notifications Header Row -->
                <div class="px-4 py-2 flex items-center justify-between">
                  <h3 class="text-base font-black text-[#1E1B4B]">Thông báo</h3>
                  <button
                    @click="markAllAsRead"
                    class="text-xs font-bold text-[#2563EB] hover:underline cursor-pointer"
                  >
                    Đánh dấu đã đọc tất cả
                  </button>
                </div>

                <!-- Filter Pill Tabs ("Tất cả", "CSKH", "Minigame & Ưu đãi") -->
                <div class="px-4 pb-3 flex items-center gap-2 border-b border-neutral-100">
                  <button
                    @click="notiFilter = 'all'"
                    class="px-3.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer"
                    :class="notiFilter === 'all' ? 'border-[#7C3AED] text-[#7C3AED] bg-purple-50' : 'border-neutral-300 text-neutral-600 hover:bg-neutral-50'"
                  >
                    Tất cả
                  </button>
                  <button
                    @click="notiFilter = 'cskh'"
                    class="px-3.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer"
                    :class="notiFilter === 'cskh' ? 'border-[#7C3AED] text-[#7C3AED] bg-purple-50' : 'border-neutral-300 text-neutral-600 hover:bg-neutral-50'"
                  >
                    CSKH
                  </button>
                  <button
                    @click="notiFilter = 'game'"
                    class="px-3.5 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer"
                    :class="notiFilter === 'game' ? 'border-[#7C3AED] text-[#7C3AED] bg-purple-50' : 'border-neutral-300 text-neutral-600 hover:bg-neutral-50'"
                  >
                    Ưu đãi & Game
                  </button>
                </div>

                <!-- Scrollable Programs / Notifications List -->
                <div class="max-h-80 overflow-y-auto divide-y divide-neutral-100">
                  <div
                    v-for="item in filteredNotifications"
                    :key="item.id"
                    @click="handleProgramClick(item)"
                    class="p-4 flex items-start gap-3 transition-colors cursor-pointer hover:bg-purple-50/40"
                    :class="!item.read ? 'bg-[#F0F6FF]' : 'bg-white'"
                  >
                    <!-- Icon with Unread Dot -->
                    <div class="relative shrink-0 mt-0.5 text-neutral-700">
                      <span v-if="item.icon === 'chat'" class="text-xl">💬</span>
                      <span v-else-if="item.icon === 'game'" class="text-xl">🎮</span>
                      <span v-else class="text-xl">🎁</span>
                      <span
                        v-if="!item.read"
                        class="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-rose-500 border border-white"
                      ></span>
                    </div>

                    <!-- Content & Footer Row -->
                    <div class="flex-1 space-y-2 text-xs">
                      <p class="text-neutral-700 leading-snug" v-html="item.htmlTitle"></p>
                      <div class="flex items-center justify-between text-[11px]">
                        <span class="text-neutral-400 font-medium">{{ item.time }}</span>
                        <span class="text-[#2563EB] font-bold hover:underline">Xem chi tiết</span>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Bottom Bar ("Đăng xuất" & "Đóng") -->
                <div class="p-3 bg-white border-t border-neutral-100 flex items-center justify-between px-5">
                  <button
                    @click="handleLogout"
                    class="text-xs font-bold text-rose-500 hover:underline cursor-pointer"
                  >
                    Đăng xuất
                  </button>
                  <button
                    @click="accountDropdownOpen = false"
                    class="text-sm font-bold text-[#2563EB] hover:underline cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            </transition>
          </div>

          <!-- Mobile Hamburger Button -->
          <button
            @click="toggleMobileMenu"
            class="lg:hidden p-2 text-[#1E1B4B] hover:text-[#7C3AED] transition-colors focus:outline-hidden"
            aria-label="Menu"
          >
            <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div
      v-show="mobileMenuOpen"
      class="lg:hidden border-t border-purple-100 bg-white px-5 pt-4 pb-6 space-y-3 shadow-xl"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.name"
        :to="link.path"
        @click="closeMobileMenu"
        class="block py-2 text-sm font-black uppercase tracking-wider border-b border-purple-50 text-neutral-800 hover:text-[#7C3AED]"
      >
        {{ link.name }}
      </RouterLink>

      <!-- Policies Section in Mobile Menu -->
      <div class="pt-1 pb-2 border-b border-purple-50 space-y-1.5">
        <div class="text-[10px] font-black uppercase tracking-wider text-purple-600">
          CHÍNH SÁCH BÁN HÀNG & ĐỔI TRẢ
        </div>
        <RouterLink
          v-for="p in policyLinks"
          :key="p.path"
          :to="p.path"
          @click="closeMobileMenu"
          class="block py-1 pl-2 text-xs font-bold text-neutral-700 hover:text-[#7C3AED]"
        >
          {{ p.name }}
        </RouterLink>
      </div>

      <!-- Quick Contact in Mobile Menu -->
      <div class="py-2 flex items-center justify-between text-xs bg-purple-50 p-3 rounded-xl border border-purple-100">
        <span class="font-bold text-[#1E1B4B]">Hotline tư vấn:</span>
        <a href="tel:0988123456" class="font-black text-[#7C3AED]">0988.123.456</a>
      </div>
      
      <!-- Quick Account / Login in Mobile Menu -->
      <div class="py-1">
        <button
          v-if="!isLoggedIn"
          @click="closeMobileMenu(); showLoginModal = true"
          class="w-full py-2.5 px-4 bg-purple-100 text-[#7C3AED] font-black text-xs uppercase rounded-xl border border-purple-200 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>👤</span>
          <span>ĐĂNG NHẬP THÀNH VIÊN</span>
        </button>
        <button
          v-else
          @click="closeMobileMenu(); showMemberModal = true"
          class="w-full py-2.5 px-4 bg-[#7C3AED] text-white font-black text-xs uppercase rounded-xl flex items-center justify-between cursor-pointer"
        >
          <span>👤 {{ user.fullName }} ({{ user.points.toLocaleString('vi-VN') }}đ)</span>
          <span class="bg-amber-400 text-[#1E1B4B] px-2 py-0.5 rounded-full text-[10px]">{{ unreadCount }} TB mới</span>
        </button>
      </div>

      <div class="pt-1">
        <RouterLink
          to="/product/chatterdeck-standard"
          @click="closeMobileMenu"
          class="block w-full py-3 bg-[#7C3AED] text-white text-center text-xs font-black uppercase tracking-widest rounded-xl shadow-chatter hover:bg-[#6D28D9] transition-colors"
        >
          MUA BỘ BÀI CHATTERDECK (129.000₫)
        </RouterLink>
      </div>
    </div>
  </header>
</template>
