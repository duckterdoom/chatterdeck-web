<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="relative bg-white border-b border-black text-black py-16 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
    <!-- Subtle Grid / Texture Background -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"></div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
      
      <!-- Left Column: Editorial Headline & WNRS Brand Statement -->
      <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
        
        <!-- Warning Label Badge -->
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#C8102E] text-white text-xs font-black uppercase tracking-widest rounded-xs shadow-sm">
          <span>⚠️</span>
          <span>WARNING: FEELINGS MAY ARISE</span>
        </div>

        <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] uppercase">
          CHÚNG TA KHÔNG HỀ <span class="text-[#C8102E] underline decoration-4 underline-offset-8">XA LẠ.</span>
        </h1>

        <p class="text-xs sm:text-sm font-black uppercase tracking-widest text-neutral-500">
          WE'RE NOT REALLY STRANGERS — PHIÊN BẢN VIỆT HOÁ & SÁNG TẠO
        </p>

        <p class="text-base sm:text-lg text-neutral-700 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
          Không còn cảm giác gượng gạo hay cúi đầu nhìn màn hình điện thoại. <strong>ChatterDeck</strong> mang đến 3 cấp độ câu hỏi giúp bạn và người đối diện mở lòng, bộc lộ sự tổn thương và kết nối sâu sắc.
        </p>

        <!-- CTA Buttons -->
        <div class="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
          <RouterLink
            to="/product/original"
            class="w-full sm:w-auto px-8 py-4 bg-[#C8102E] hover:bg-black text-white font-black text-xs sm:text-sm uppercase tracking-widest rounded-xs shadow-wnrs transition-all duration-200 text-center flex items-center justify-center gap-3 group"
          >
            <span>MUA BỘ BÀI GỐC (299.000₫)</span>
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </RouterLink>

          <a
            href="#rut-bai"
            class="w-full sm:w-auto px-8 py-4 bg-white hover:bg-neutral-100 text-black border-2 border-black font-black text-xs sm:text-sm uppercase tracking-widest rounded-xs transition-all text-center"
          >
            RÚT BÀI TRỰC TIẾP ONLINE
          </a>
        </div>

        <!-- WNRS Authentic Key Pillars -->
        <div class="pt-6 border-t border-black/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
          <div>
            <div class="text-xs font-black uppercase tracking-widest text-[#C8102E]">CẤP ĐỘ 01</div>
            <div class="text-sm sm:text-base font-black text-black">CẢM NHẬN</div>
            <div class="text-[11px] text-neutral-500 uppercase">Perception</div>
          </div>
          <div>
            <div class="text-xs font-black uppercase tracking-widest text-[#C8102E]">CẤP ĐỘ 02</div>
            <div class="text-sm sm:text-base font-black text-black">KẾT NỐI</div>
            <div class="text-[11px] text-neutral-500 uppercase">Connection</div>
          </div>
          <div>
            <div class="text-xs font-black uppercase tracking-widest text-[#C8102E]">CẤP ĐỘ 03</div>
            <div class="text-sm sm:text-base font-black text-black">SOI CHIẾU</div>
            <div class="text-[11px] text-neutral-500 uppercase">Reflection</div>
          </div>
        </div>

      </div>

      <!-- Right Column: WNRS Iconic Red Box Mockup & Floating Cards -->
      <div class="lg:col-span-5 flex justify-center items-center py-6">
        <div class="relative w-72 sm:w-84 h-[440px] select-none">
          
          <!-- Layer 1: Background Level 3 Card (Rotated -8deg) -->
          <div class="absolute inset-0 rounded-xl bg-neutral-900 border-2 border-black text-white p-6 shadow-2xl transform -rotate-8 translate-y-2 -translate-x-3 flex flex-col justify-between opacity-80">
            <div class="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#C8102E]">
              <span>LEVEL 3</span>
              <span>REFLECTION</span>
            </div>
            <p class="text-base font-bold leading-snug">
              "Tôi đã vô tình dạy cho bạn điều gì về chính bản thân bạn sau hôm nay?"
            </p>
            <div class="text-[9px] font-mono tracking-widest text-neutral-400 uppercase">
              CHATTERDECK VIETNAM
            </div>
          </div>

          <!-- Layer 2: Middle Level 2 Card (Rotated 6deg) -->
          <div class="absolute inset-0 rounded-xl bg-white border-2 border-black text-black p-6 shadow-2xl transform rotate-6 translate-y-1 translate-x-2 flex flex-col justify-between">
            <div class="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-[#C8102E]">
              <span>LEVEL 2</span>
              <span>CONNECTION</span>
            </div>
            <p class="text-lg font-black leading-snug tracking-tight">
              "Điều gì bạn đang lo nghĩ quá mức (overthinking) dạo gần đây?"
            </p>
            <div class="flex justify-between items-center text-[9px] font-mono text-neutral-400 uppercase">
              <span>CAN ĐẢM MỞ LÒNG</span>
              <span>CHATTERDECK</span>
            </div>
          </div>

          <!-- Layer 3: Iconic Red Box Front (Rotated -2deg) -->
          <div class="absolute inset-0 rounded-xl bg-[#C8102E] border-2 border-black text-white p-7 shadow-2xl shadow-red-950/40 transform -rotate-2 hover:rotate-0 transition-transform duration-300 flex flex-col justify-between">
            
            <!-- Top Box Bar -->
            <div class="flex justify-between items-center text-[10px] font-black tracking-widest uppercase">
              <span class="bg-black text-white px-2 py-0.5 rounded-xs">ORIGINAL</span>
              <span class="tracking-widest">54 CARDS</span>
            </div>

            <!-- Box Center Brand Title -->
            <div class="text-center my-auto space-y-3">
              <div class="w-12 h-1 bg-white mx-auto"></div>
              <h2 class="text-2xl sm:text-3xl font-black tracking-tighter uppercase leading-none">
                CHATTERDECK
              </h2>
              <p class="text-[10px] font-black uppercase tracking-widest text-white/90">
                A PURPOSE DRIVEN CARD GAME
              </p>
              <div class="inline-block bg-white text-black px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-xs shadow-sm">
                WARNING: FEELINGS MAY ARISE
              </div>
            </div>

            <!-- Bottom Box Info -->
            <div class="pt-4 border-t border-white/30 flex justify-between items-center text-[9px] font-black tracking-widest uppercase text-white/80">
              <span>LEVEL 1 - 3</span>
              <span>2 - 6 PLAYERS</span>
            </div>

          </div>

        </div>
      </div>

    </div>
  </section>
</template>
