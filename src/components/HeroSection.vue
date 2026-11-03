<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#4C1D95] to-[#831843] text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
    <!-- Background subtle ambient glow effects -->
    <div class="absolute -top-32 -left-32 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl pointer-events-none"></div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
      
      <!-- Left Column: Emotional Typography & CTA -->
      <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
        
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-pink-200 text-xs sm:text-sm font-semibold tracking-wide">
          <span class="w-2 h-2 rounded-full bg-pink-400 animate-ping"></span>
          Bộ bài kết nối tâm hồn thế hệ mới
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
          Biến những khoảng lặng thành những cuộc trò chuyện 
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-200 to-pink-400">
            đáng nhớ.
          </span>
        </h1>

        <p class="text-base sm:text-lg text-purple-100/90 font-normal max-w-xl mx-auto lg:mx-0 leading-relaxed">
          Không còn cảm giác gượng gạo hay cúi đầu nhìn màn hình điện thoại. ChatterDeck mang đến những câu hỏi khơi gợi cảm xúc thật nhất để bạn và người thương cùng thấu hiểu.
        </p>

        <!-- CTA Buttons -->
        <div class="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
          <RouterLink
            to="/shop"
            class="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-violet-950 font-bold text-base shadow-xl shadow-purple-950/30 hover:bg-pink-100 hover:scale-105 active:scale-95 transition-all duration-200 text-center flex items-center justify-center gap-2 group"
          >
            <span>Khám phá ngay</span>
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </RouterLink>

          <a
            href="#brand-story"
            class="w-full sm:w-auto px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/25 backdrop-blur-sm transition-all text-center"
          >
            Tìm hiểu câu chuyện
          </a>
        </div>

        <!-- Social Proof Stats -->
        <div class="pt-8 border-t border-white/10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
          <div>
            <div class="text-2xl sm:text-3xl font-extrabold text-pink-300">10,000+</div>
            <div class="text-xs text-purple-200">Khoảnh khắc kết nối</div>
          </div>
          <div>
            <div class="text-2xl sm:text-3xl font-extrabold text-pink-300">50+</div>
            <div class="text-xs text-purple-200">Câu hỏi sâu sắc</div>
          </div>
          <div>
            <div class="text-2xl sm:text-3xl font-extrabold text-pink-300">4.9/5</div>
            <div class="text-xs text-purple-200">Đánh giá yêu thích</div>
          </div>
        </div>

      </div>

      <!-- Right Column: CSS-only Floating Card Deck Visual -->
      <div class="lg:col-span-5 flex justify-center items-center py-6">
        <div class="relative w-72 sm:w-80 h-96 sm:h-[420px] animate-float-slow">
          
          <!-- Card 1: Bottom / Back Card (Rotated -9deg) -->
          <div class="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-900 to-indigo-900 border-2 border-violet-400/30 shadow-2xl transform -rotate-10 translate-y-3 -translate-x-3 p-6 flex flex-col justify-between opacity-70">
            <div class="flex justify-between items-center text-xs text-violet-300 font-mono tracking-wider">
              <span>CHATTERDECK</span>
              <span>LVL 01</span>
            </div>
            <p class="text-sm font-medium text-violet-200 italic">
              "Cuộc gặp gỡ nào cũng bắt đầu bằng một sự can đảm."
            </p>
            <div class="w-6 h-6 rounded-full bg-violet-400/20 border border-violet-400/40"></div>
          </div>

          <!-- Card 2: Middle Card (Rotated 6deg) -->
          <div class="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-800 to-purple-900 border-2 border-pink-400/40 shadow-2xl transform rotate-6 translate-y-1 translate-x-2 p-6 flex flex-col justify-between opacity-85">
            <div class="flex justify-between items-center text-xs text-pink-300 font-mono tracking-wider">
              <span>CHATTERDECK</span>
              <span>LVL 02</span>
            </div>
            <p class="text-base font-semibold text-pink-100">
              "Nếu không sợ bị đánh giá, bạn muốn làm gì nhất lúc này?"
            </p>
            <div class="w-6 h-6 rounded-full bg-pink-400/20 border border-pink-400/40 self-end"></div>
          </div>

          <!-- Card 3: Top / Front Card (Rotated -2deg) -->
          <div class="absolute inset-0 rounded-3xl bg-white text-slate-900 shadow-2xl shadow-purple-950/50 transform -rotate-2 p-7 flex flex-col justify-between border-4 border-white transition-transform hover:rotate-0 duration-300 group">
            
            <!-- Card Header -->
            <div class="flex justify-between items-center pb-4 border-b border-slate-100">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-pink-500"></span>
                <span class="text-xs font-black tracking-widest uppercase text-violet-700">ChatterDeck.</span>
              </div>
              <span class="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                Thẻ #27
              </span>
            </div>

            <!-- Card Question -->
            <div class="my-auto py-4">
              <span class="text-xs font-bold uppercase tracking-wider text-pink-500 mb-2 block">
                .Câu hỏi kết nối
              </span>
              <p class="text-xl sm:text-2xl font-black text-slate-800 tracking-tight leading-snug">
                "Lần cuối cùng bạn cảm thấy được thấu hiểu thực sự là khi nào?"
              </p>
            </div>

            <!-- Card Footer -->
            <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
              <span class="italic font-serif">Lắng nghe mà không phán xét</span>
              <span class="font-bold text-violet-600 group-hover:scale-110 transition-transform">🤍</span>
            </div>

          </div>

        </div>
      </div>

    </div>
  </section>
</template>

