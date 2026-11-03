<script setup>
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useCart } from '../composables/useCart'

const route = useRoute()
const { itemCount } = useCart()
const mobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Trang chủ', path: '/' },
  { name: 'Cửa hàng', path: '/shop' },
  { name: 'Về chúng tôi', path: '/#ve-chung-toi' },
  { name: 'Chính sách', path: '/chinh-sach/giao-hang' }
]

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-purple-100 shadow-xs transition-all">
    <!-- Top banner -->
    <div class="bg-gradient-to-r from-violet-600 to-pink-500 text-white text-xs sm:text-sm font-medium py-2 px-4 text-center tracking-wide flex items-center justify-center gap-2">
      <span class="inline-block animate-pulse">🎓</span>
      <span>Dự án học tập sinh viên - Không bán thật</span>
    </div>

    <!-- Main Navigation Bar -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 sm:h-20">
        
        <!-- Logo -->
        <div class="flex items-center gap-3">
          <RouterLink to="/" class="flex items-center gap-2.5 group" @click="closeMobileMenu">
            <img
              src="/logo.jpg"
              alt="ChatterDeck Logo"
              class="w-10 h-10 rounded-xl object-cover shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform duration-200 border border-purple-200/60"
            />
            <div class="flex flex-col">
              <span class="text-xl sm:text-2xl font-black tracking-tight text-[#1E1B4B] group-hover:text-violet-600 transition-colors">
                ChatterDeck<span class="text-pink-500">.</span>
              </span>
              <span class="text-[10px] uppercase font-bold tracking-widest text-violet-600/70 -mt-1 hidden sm:block">
                Card Game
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
            class="text-sm font-semibold transition-colors duration-200 relative py-1 hover:text-violet-600"
            :class="route.path === link.path ? 'text-violet-600 font-bold' : 'text-slate-600'"
          >
            {{ link.name }}
            <span
              v-if="route.path === link.path"
              class="absolute bottom-0 left-0 w-full h-0.5 bg-violet-600 rounded-full"
            ></span>
          </RouterLink>
        </nav>

        <!-- Right Side: Cart + Mobile Hamburger -->
        <div class="flex items-center gap-3 sm:gap-4">
          <!-- Cart Button -->
          <RouterLink
            to="/cart"
            class="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-violet-50 hover:bg-violet-100 text-violet-700 transition-colors duration-200 border border-violet-200/60"
            title="Giỏ hàng của bạn"
          >
            <!-- Cart Icon -->
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span class="hidden sm:inline text-xs font-bold uppercase tracking-wider">Giỏ hàng</span>
            
            <span
              class="w-5 h-5 rounded-full bg-pink-500 text-white text-xs font-bold flex items-center justify-center -ml-0.5 shadow-xs"
              :class="{ 'animate-bounce': itemCount > 0 }"
            >
              {{ itemCount }}
            </span>
          </RouterLink>

          <!-- Mobile Hamburger Menu Button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 rounded-lg text-slate-700 hover:text-violet-600 hover:bg-violet-50 transition-colors focus:outline-hidden"
            aria-label="Menu"
          >
            <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div
      v-show="mobileMenuOpen"
      class="md:hidden border-t border-purple-100 bg-white/95 px-4 pt-3 pb-6 space-y-2 backdrop-blur-md transition-all shadow-lg"
    >
      <RouterLink
        v-for="link in navLinks"
        :key="link.name"
        :to="link.path"
        @click="closeMobileMenu"
        class="block px-3 py-2.5 rounded-lg text-base font-medium transition-colors"
        :class="route.path === link.path ? 'bg-violet-50 text-violet-700 font-bold' : 'text-slate-700 hover:bg-slate-50'"
      >
        {{ link.name }}
      </RouterLink>
      
      <div class="pt-2 border-t border-slate-100 flex flex-col gap-2">
        <RouterLink
          to="/shop"
          @click="closeMobileMenu"
          class="w-full text-center py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm shadow-md transition-all"
        >
          Mua ngay các bộ bài
        </RouterLink>
      </div>
    </div>
  </header>
</template>

