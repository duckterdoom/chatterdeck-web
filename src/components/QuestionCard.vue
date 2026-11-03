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
    class="w-full h-88 sm:h-96 perspective-1000 cursor-pointer select-none group"
    @click="toggleFlip"
  >
    <div
      class="relative w-full h-full duration-500 transform-style-3d transition-transform rounded-3xl border-2 border-[#1E1B4B]"
      :class="{ 'rotate-y-180': isFlipped, 'hover:shadow-chatter': !isFlipped }"
    >
      
      <!-- Front of the Card -->
      <div 
        class="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden bg-white text-[#1E1B4B] shadow-sm"
      >
        <!-- Top Bar -->
        <div class="flex items-center justify-between border-b border-purple-100 pb-3">
          <span 
            class="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border"
            :class="[item.bgColor, item.borderColor, item.textColor]"
          >
            {{ item.tag }}
          </span>
          <span class="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-bold">
            CHATTERDECK
          </span>
        </div>

        <!-- Center Question Prompt -->
        <div class="my-auto py-2">
          <span class="text-3xl font-serif text-purple-400 leading-none block mb-2">“</span>
          <p class="text-xl sm:text-2xl font-black text-[#1E1B4B] leading-snug tracking-tight">
            {{ item.question }}
          </p>
        </div>

        <!-- Bottom Card Hint Bar -->
        <div class="flex items-center justify-between pt-3 border-t border-purple-100 text-[11px] font-black uppercase tracking-wider text-neutral-400 group-hover:text-purple-600 transition-colors">
          <span>CHẠM ĐỂ XEM GỢI Ý</span>
          <span class="text-[#7C3AED]">↺ LẬT THẺ</span>
        </div>
      </div>

      <!-- Back of the Card -->
      <div 
        class="absolute inset-0 w-full h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between backface-hidden rotate-y-180 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] text-white shadow-lg"
      >
        <div class="flex items-center justify-between pb-3 border-b border-white/20">
          <span class="text-[11px] font-black uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-xs">
            GỢI Ý CUỘC VUI
          </span>
          <span class="text-[10px] font-mono tracking-widest text-white/80 uppercase">
            #{{ item.levelNum }}
          </span>
        </div>

        <div class="my-auto py-2 space-y-3">
          <p class="text-base sm:text-lg font-bold leading-relaxed text-white">
            {{ item.backHint }}
          </p>
          <div class="p-3 bg-white/10 rounded-2xl text-xs font-medium text-white/90 border border-white/20">
            💬 <em>Chơi vui hơn, hiểu nhau hơn — lắng nghe bằng trọn vẹn sự chân thành.</em>
          </div>
        </div>

        <div class="pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-white/80">
          <span>MỖI LÁ BÀI MỘT CÂU CHUYỆN</span>
          <span class="underline">LẬT LẠI ↺</span>
        </div>
      </div>

    </div>
  </div>
</template>
