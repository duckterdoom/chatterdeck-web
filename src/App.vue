<script setup>
import { RouterView, RouterLink } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import AuthModals from './components/AuthModals.vue'
import { useCart } from './composables/useCart'

const { toastMessage, hideToast } = useCart()
</script>

<template>
  <div class="min-h-screen flex flex-col font-sans bg-[#FAF5FF] text-[#1E1B4B]">
    <!-- Global Header with Sticky Banner & Navigation -->
    <AppHeader />

    <!-- Main View Content Area -->
    <main class="flex-1">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Global Footer -->
    <AppFooter />

    <!-- Global Auth & Member Program Modals -->
    <AuthModals />

    <!-- Global Cart Toast Notification (Positioned at TOP to prevent Netlify badge overlap & ensure instant visibility) -->
    <transition name="toast-top">
      <div
        v-if="toastMessage"
        class="fixed top-20 right-4 sm:right-6 z-[9999] flex items-center gap-3 bg-[#1E1B4B] text-white px-5 py-3.5 rounded-2xl shadow-2xl border-2 border-[#A78BFA] text-xs font-semibold backdrop-blur-md max-w-[92vw] sm:max-w-md animate-bounce-short"
      >
        <div class="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">
          ✓
        </div>
        <div class="flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
          <span class="font-bold text-white">{{ toastMessage }}</span>
          <RouterLink
            to="/cart"
            @click="hideToast"
            class="text-[#FDE047] hover:underline font-black uppercase text-[11px] shrink-0"
          >
            Xem giỏ hàng →
          </RouterLink>
        </div>
        <button
          @click="hideToast"
          class="text-neutral-400 hover:text-white text-base leading-none p-1 cursor-pointer"
          title="Đóng thông báo"
        >
          ✕
        </button>
      </div>
    </transition>
  </div>
</template>

<style>
/* Smooth Route Fade Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* Toast Top Transition */
.toast-top-enter-active,
.toast-top-leave-active {
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-top-enter-from,
.toast-top-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}
</style>

