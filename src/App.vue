<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import { useCart } from './composables/useCart'

const { toastMessage } = useCart()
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

    <!-- Global Cart Toast Notification -->
    <transition name="toast">
      <div
        v-if="toastMessage"
        class="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-violet-950 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-violet-700/60 text-sm font-semibold backdrop-blur-md"
      >
        <div class="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
          ✓
        </div>
        <span>{{ toastMessage }}</span>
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

/* Toast Transition */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}
</style>

