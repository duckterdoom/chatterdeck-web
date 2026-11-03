<script setup>
import { ref } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const isFlipped = ref(false)

const toggleFlip = () => {
  isFlipped.value = !isFlipped.value
}
</script>

<template>
  <div 
    class="w-full h-80 sm:h-96 perspective-1000 cursor-pointer select-none group"
    @click="toggleFlip"
  >
    <div
      class="relative w-full h-full duration-500 transform-style-3d transition-transform rounded-3xl shadow-xl"
      :class="{ 'rotate-y-180': isFlipped, 'group-hover:scale-102': true }"
    >
      
      <!-- Front of the Card -->
      <div 
        class="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden bg-gradient-to-br border-2 border-white/20 text-white shadow-lg overflow-hidden"
        :class="item.color || 'from-violet-600 to-pink-500'"
      >
        <!-- Decorative subtle pattern -->
        <div class="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none"></div>

        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-widest px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm">
            .{{ item.tag }}
          </span>
          <span class="text-xs font-mono opacity-80">CHATTERDECK</span>
        </div>

        <div class="text-center my-auto px-2">
          <div class="w-12 h-12 mx-auto mb-4 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl">
            ✨
          </div>
          <h3 class="text-lg sm:text-xl font-bold tracking-tight">
            {{ item.tag }} - Chạm đến cảm xúc
          </h3>
          <p class="text-xs sm:text-sm text-purple-100 mt-2 font-medium">
            Rê chuột hoặc chạm vào thẻ bài để lật mở câu hỏi
          </p>
        </div>

        <div class="flex items-center justify-between pt-4 border-t border-white/20 text-xs font-medium">
          <span>Chạm để lật</span>
          <svg class="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </div>
      </div>

      <!-- Back of the Card (Revealed on hover/flip) -->
      <div 
        class="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden rotate-y-180 bg-white text-slate-800 border-2 border-violet-100 shadow-xl"
      >
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <span class="text-xs font-bold text-pink-600 uppercase tracking-wider">
            .Câu hỏi dành cho bạn
          </span>
          <span class="w-2.5 h-2.5 rounded-full bg-violet-600"></span>
        </div>

        <div class="my-auto py-2">
          <p class="text-xl sm:text-2xl font-black text-slate-900 leading-snug tracking-tight">
            "{{ item.question }}"
          </p>
          <p class="text-xs sm:text-sm text-slate-500 mt-4 leading-relaxed italic bg-purple-50/80 p-3 rounded-xl border border-purple-100/50">
            💡 {{ item.backHint }}
          </p>
        </div>

        <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>ChatterDeck Card</span>
          <span class="text-violet-600 font-bold">Chạm để lật lại ↺</span>
        </div>
      </div>

    </div>
  </div>
</template>

