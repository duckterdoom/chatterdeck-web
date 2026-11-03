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
    class="w-full h-84 sm:h-96 perspective-1000 cursor-pointer select-none group"
    @click="toggleFlip"
  >
    <div
      class="relative w-full h-full duration-500 transform-style-3d transition-transform rounded-xl border-2 border-black"
      :class="{ 'rotate-y-180': isFlipped, 'hover:shadow-wnrs': !isFlipped }"
    >
      
      <!-- Front of the Card (Authentic WNRS Card Face) -->
      <div 
        class="absolute inset-0 w-full h-full rounded-xl p-6 sm:p-8 flex flex-col justify-between backface-hidden bg-white text-black shadow-lg"
      >
        <!-- Top Bar -->
        <div class="flex items-center justify-between border-b border-black/10 pb-3">
          <span class="text-[11px] font-black uppercase tracking-widest text-[#C8102E] bg-red-50 px-2.5 py-1 rounded-xs border border-red-200">
            {{ item.tag }}
          </span>
          <span class="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
            CHATTERDECK
          </span>
        </div>

        <!-- Center Question Prompt -->
        <div class="my-auto py-2">
          <span class="text-3xl font-serif text-[#C8102E] leading-none block mb-1">“</span>
          <p class="text-xl sm:text-2xl font-black text-black leading-snug tracking-tight uppercase">
            {{ item.question }}
          </p>
        </div>

        <!-- Bottom Card Hint Bar -->
        <div class="flex items-center justify-between pt-3 border-t border-black/10 text-[11px] font-black uppercase tracking-wider text-neutral-400 group-hover:text-black transition-colors">
          <span>CHẠM ĐỂ XEM GỢI Ý</span>
          <span class="text-[#C8102E]">↺ LẬT THẺ</span>
        </div>
      </div>

      <!-- Back of the Card (Deep Reflection / Hint) -->
      <div 
        class="absolute inset-0 w-full h-full rounded-xl p-6 sm:p-8 flex flex-col justify-between backface-hidden rotate-y-180 bg-[#C8102E] text-white shadow-lg"
      >
        <div class="flex items-center justify-between pb-3 border-b border-white/20">
          <span class="text-[11px] font-black uppercase tracking-widest bg-black text-white px-2 py-0.5 rounded-xs">
            GỢI Ý MỞ LÒNG
          </span>
          <span class="text-[10px] font-mono tracking-widest text-white/80 uppercase">
            FEELINGS MAY ARISE
          </span>
        </div>

        <div class="my-auto py-2 space-y-3">
          <p class="text-base sm:text-lg font-bold leading-relaxed text-white">
            {{ item.backHint }}
          </p>
          <div class="p-3 bg-black/20 rounded-lg text-xs font-medium text-white/90 border border-white/20">
            💡 <em>Hãy lắng nghe đối phương bằng 100% sự tập trung mà không ngắt lời hay phán xét.</em>
          </div>
        </div>

        <div class="pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-white/80">
          <span>CHATTERDECK VIETNAM</span>
          <span class="underline">CHẠM ĐỂ QUAY LẠI ↺</span>
        </div>
      </div>

    </div>
  </div>
</template>
