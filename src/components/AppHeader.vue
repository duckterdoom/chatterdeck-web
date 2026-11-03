<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCart } from '../composables/useCart'

const route = useRoute()
const { itemCount } = useCart()
const mobileMenuOpen = ref(false)

const navLinks = [
  { name: 'CỬA HÀNG', path: '/shop' },
  { name: 'CHỦ ĐỀ THẺ', path: '/#chu-de' },
  { name: 'RÚT BÀI ONLINE', path: '/#rut-bai' },
  { name: 'VỀ CHÚNG TÔI', path: '/#cau-chuyen' },
  { name: 'CHÍNH SÁCH', path: '/chinh-sach/giao-hang' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-purple-100 transition-all">
    <!-- Top Running Marquee Ticker -->
    <div class="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#EC4899] text-white overflow-hidden py-2 text-xs font-black uppercase tracking-widest select-none border-b border-purple-900/20">
      <div class="animate-marquee whitespace-nowrap flex items-center gap-8">
        <span class="inline-flex items-center gap-4">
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
          <span>💧 CHẤT LIỆU CHỐNG NƯỚC NHẸ AN TOÀN TRÊN BÀN CÀ PHÊ</span>
          <span class="text-white/60">★</span>
          <span>🚀 MIỄN PHÍ VẬN CHUYỂN ĐƠN TỪ 300.000₫</span>
          <span class="text-white/60">★</span>
        </span>
        <!-- Duplicate for loop -->
        <span class="inline-flex items-center gap-4">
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
          <span>💧 CHẤT LIỆU CHỐNG NƯỚC NHẸ AN TOÀN TRÊN BÀN CÀ PHÊ</span>
          <span class="text-white/60">★</span>
          <span>🚀 MIỄN PHÍ VẬN CHUYỂN ĐƠN TỪ 300.000₫</span>
          <span class="text-white/60">★</span>
        </span>
      </div>
    </div>

    <!-- Main Navigation Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <RouterLink to="/" class="flex items-center gap-2.5 group" @click="closeMobileMenu">
            <!-- ChatterDeck Image Logo -->
            <img
              src="/logo.jpg"
              alt="ChatterDeck Logo"
              class="w-10 h-10 sm:w-11 sm:h-11 object-cover rounded-2xl shadow-chatter group-hover:rotate-6 transition-transform duration-200 border border-purple-200"
            />
            <div class="flex flex-col">
              <span class="text-xl sm:text-2xl font-black tracking-tight text-[#1E1B4B] group-hover:text-[#7C3AED] transition-colors">
                Chatter<span class="text-[#7C3AED]">Deck</span>
              </span>
              <span class="text-[10px] font-bold tracking-wider text-purple-600 -mt-1 hidden sm:block">
                Mỗi lá bài một câu chuyện
              </span>
            </div>
          </RouterLink>
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <RouterLink
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            class="text-xs font-black uppercase tracking-wider transition-colors duration-150 relative py-1 hover:text-[#7C3AED]"
            :class="route.path === link.path ? 'text-[#7C3AED]' : 'text-neutral-700'"
          >
            {{ link.name }}
            <span
              v-if="route.path === link.path"
              class="absolute bottom-0 left-0 w-full h-[3px] bg-[#7C3AED] rounded-full"
            ></span>
          </RouterLink>
        </nav>

        <!-- Right Side: Cart + Mobile Hamburger -->
        <div class="flex items-center gap-3 sm:gap-4">
          <!-- Cart Button -->
          <RouterLink
            to="/cart"
            class="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#1E1B4B] bg-white hover:bg-purple-50 text-[#1E1B4B] shadow-sm hover:shadow-chatter transition-all duration-200"
            title="Giỏ hàng của bạn"
          >
            <svg class="w-4 h-4 text-[#7C3AED]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span class="hidden sm:inline text-xs font-black uppercase tracking-wider">GIỎ HÀNG</span>
            
            <span
              class="w-5 h-5 rounded-full bg-[#7C3AED] text-white text-[11px] font-black flex items-center justify-center -ml-0.5 shadow-sm"
              :class="{ 'animate-bounce': itemCount > 0 }"
            >
              {{ itemCount }}
            </span>
          </RouterLink>

          <!-- Mobile Hamburger Button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 text-[#1E1B4B] hover:text-[#7C3AED] transition-colors focus:outline-hidden"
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
      class="md:hidden border-t border-purple-100 bg-white px-5 pt-4 pb-6 space-y-3 shadow-xl"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.name"
        :to="link.path"
        @click="closeMobileMenu"
        class="block py-2.5 text-sm font-black uppercase tracking-wider border-b border-purple-50 text-neutral-800 hover:text-[#7C3AED]"
      >
        {{ link.name }}
      </RouterLink>
      
      <div class="pt-2">
        <RouterLink
          to="/product/chatterdeck-standard"
          @click="closeMobileMenu"
          class="block w-full py-3 bg-[#7C3AED] text-white text-center text-xs font-black uppercase tracking-widest rounded-xl shadow-chatter hover:bg-[#6D28D9] transition-colors"
        >
          MUA BỘ BÀI CHATTERDECK (199.000₫)
        </RouterLink>
      </div>
    </div>
  </header>
</template>
