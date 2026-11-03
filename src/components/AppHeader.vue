<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCart } from '../composables/useCart'

const route = useRoute()
const { itemCount } = useCart()
const mobileMenuOpen = ref(false)

const navLinks = [
  { name: 'CỬA HÀNG', path: '/shop' },
  { name: '3 CẤP ĐỘ', path: '/#levels' },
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
  <header class="sticky top-0 z-50 w-full bg-white border-b border-black/10 transition-all">
    <!-- Top WNRS Iconic Marquee Ticker -->
    <div class="bg-[#C8102E] text-white overflow-hidden py-2 text-xs font-black uppercase tracking-widest select-none border-b border-black">
      <div class="animate-marquee whitespace-nowrap flex items-center gap-8">
        <span class="inline-flex items-center gap-3">
          <span>WARNING: FEELINGS MAY ARISE</span>
          <span class="text-white/60">★</span>
          <span>WE'RE NOT REALLY STRANGERS</span>
          <span class="text-white/60">★</span>
          <span>HOW ARE YOU, REALLY?</span>
          <span class="text-white/60">★</span>
          <span>CHATTERDECK VIETNAM</span>
          <span class="text-white/60">★</span>
          <span>DỰ ÁN HỌC TẬP SINH VIÊN - KHÔNG THƯƠNG MẠI</span>
          <span class="text-white/60">★</span>
          <span>MIỄN PHÍ VẬN CHUYỂN ĐƠN TỪ 500.000₫</span>
          <span class="text-white/60">★</span>
        </span>
        <!-- Duplicate for seamless loop -->
        <span class="inline-flex items-center gap-3">
          <span>WARNING: FEELINGS MAY ARISE</span>
          <span class="text-white/60">★</span>
          <span>WE'RE NOT REALLY STRANGERS</span>
          <span class="text-white/60">★</span>
          <span>HOW ARE YOU, REALLY?</span>
          <span class="text-white/60">★</span>
          <span>CHATTERDECK VIETNAM</span>
          <span class="text-white/60">★</span>
          <span>DỰ ÁN HỌC TẬP SINH VIÊN - KHÔNG THƯƠNG MẠI</span>
          <span class="text-white/60">★</span>
          <span>MIỄN PHÍ VẬN CHUYỂN ĐƠN TỪ 500.000₫</span>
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
            <div class="w-9 h-9 sm:w-10 sm:h-10 bg-[#C8102E] text-white flex items-center justify-center font-black text-lg rounded-sm shadow-sm group-hover:bg-black transition-colors duration-200">
              CD
            </div>
            <div class="flex flex-col">
              <span class="text-xl sm:text-2xl font-black tracking-tighter text-black group-hover:text-[#C8102E] transition-colors">
                CHATTERDECK<span class="text-[#C8102E]">.</span>
              </span>
              <span class="text-[9px] uppercase font-bold tracking-widest text-neutral-500 -mt-1 hidden sm:block">
                We're Not Really Strangers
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
            class="text-xs font-black uppercase tracking-wider transition-colors duration-150 relative py-1 hover:text-[#C8102E]"
            :class="route.path === link.path ? 'text-[#C8102E]' : 'text-neutral-900'"
          >
            {{ link.name }}
            <span
              v-if="route.path === link.path"
              class="absolute bottom-0 left-0 w-full h-[2px] bg-[#C8102E]"
            ></span>
          </RouterLink>
        </nav>

        <!-- Right Side: Cart + Mobile Hamburger -->
        <div class="flex items-center gap-3 sm:gap-4">
          <!-- Cart Button -->
          <RouterLink
            to="/cart"
            class="flex items-center gap-2 px-3.5 py-2 rounded-full border border-black/20 hover:border-black bg-white hover:bg-neutral-50 text-black transition-all duration-200"
            title="Giỏ hàng của bạn"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span class="hidden sm:inline text-xs font-black uppercase tracking-wider">GIỎ HÀNG</span>
            
            <span
              class="w-5 h-5 rounded-full bg-[#C8102E] text-white text-[11px] font-black flex items-center justify-center -ml-0.5 shadow-sm"
              :class="{ 'animate-bounce': itemCount > 0 }"
            >
              {{ itemCount }}
            </span>
          </RouterLink>

          <!-- Mobile Hamburger Button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 text-black hover:text-[#C8102E] transition-colors focus:outline-hidden"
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
      class="md:hidden border-t border-black/10 bg-white px-5 pt-4 pb-6 space-y-3 shadow-xl"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.name"
        :to="link.path"
        @click="closeMobileMenu"
        class="block py-2.5 text-sm font-black uppercase tracking-wider border-b border-neutral-100 text-black hover:text-[#C8102E]"
      >
        {{ link.name }}
      </RouterLink>
      
      <div class="pt-2">
        <RouterLink
          to="/shop"
          @click="closeMobileMenu"
          class="block w-full py-3 bg-[#C8102E] text-white text-center text-xs font-black uppercase tracking-widest rounded-sm hover:bg-black transition-colors"
        >
          MUA BỘ BÀI GỐC NGAY
        </RouterLink>
      </div>
    </div>
  </header>
</template>
