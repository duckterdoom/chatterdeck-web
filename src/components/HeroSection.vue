<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="relative bg-gradient-to-b from-[#F9F7FD] via-[#FAF8FF] to-white border-b border-purple-100 text-[#1E1B4B] py-16 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
    <!-- Subtle Pastel Dots Background -->
    <div class="absolute inset-0 bg-[radial-gradient(#C4B5FD_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none"></div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
      
      <!-- Left Column: Editorial Headline & ChatterDeck Brand Statement -->
      <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
        
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-100 text-[#7C3AED] border border-purple-200 text-xs font-black uppercase tracking-wide rounded-full shadow-xs">
          <img src="/logo.jpg" alt="Logo" class="w-4 h-4 rounded-full object-cover shrink-0" />
          <span>CHATTERDECK — MỖI LÁ BÀI MỘT CÂU CHUYỆN</span>
        </div>

        <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.16] text-[#1E1B4B]">
          RÚT MỘT LÁ,<br class="hidden sm:block" />
          <span class="inline-block pb-1 text-transparent bg-clip-text bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899]">
            MỞ NGÀN CÂU CHUYỆN.
          </span>
        </h1>

        <p class="text-xs sm:text-sm font-bold uppercase tracking-widest text-purple-700">
          Chơi vui hơn – Thấu hiểu nhau hơn trong từng buổi tụ tập bạn bè
        </p>

        <p class="text-base sm:text-lg text-neutral-600 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
          Tạm biệt những buổi cà phê ai cũng cắm mặt vào màn hình điện thoại. <strong>ChatterDeck</strong> mang đến 3 bộ bài chủ đề chính (<strong>Bóc Phốt Hài Hước</strong>, <strong>Thử Thách Nhanh Trí</strong>, <strong>Góc Thấu Hiểu</strong>) cùng chiếc <strong>Kính Lọc Màu đặc biệt</strong> để biến những khoảng lặng thành cuộc trò chuyện đáng nhớ!
        </p>

        <!-- CTA Buttons -->
        <div class="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
          <RouterLink
            to="/product/chatterdeck-standard"
            class="w-full sm:w-auto px-8 py-4 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-chatter hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200 text-center flex items-center justify-center gap-3 group"
          >
            <span>SỞ HỮU BỘ BÀI (129.000₫)</span>
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </RouterLink>

          <a
            href="#rut-bai"
            class="w-full sm:w-auto px-8 py-4 bg-white hover:bg-purple-50 text-[#1E1B4B] border-2 border-[#1E1B4B] font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-sm hover:shadow-chatter transition-all text-center flex items-center justify-center gap-2"
          >
            <span>🔮 RÚT BÀI & THỬ KÍNH ĐỎ</span>
          </a>
        </div>

        <!-- 3 Feature Pillars -->
        <div class="pt-6 border-t border-purple-200/80 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
          <div class="p-3 bg-pink-50/70 rounded-xl border border-pink-200/60">
            <div class="text-[10px] font-black uppercase tracking-wider text-[#F43F5E]">CHỦ ĐỀ 01</div>
            <div class="text-xs sm:text-sm font-black text-[#1E1B4B] mt-0.5">BÓC PHỐT</div>
            <div class="text-[10px] text-neutral-500 font-medium">Hài hước & drama</div>
          </div>
          <div class="p-3 bg-amber-50/70 rounded-xl border border-amber-200/60">
            <div class="text-[10px] font-black uppercase tracking-wider text-[#D97706]">CHỦ ĐỀ 02</div>
            <div class="text-xs sm:text-sm font-black text-[#1E1B4B] mt-0.5">THỬ THÁCH</div>
            <div class="text-[10px] text-neutral-500 font-medium">Nhanh trí & hoạt ngôn</div>
          </div>
          <div class="p-3 bg-purple-50/70 rounded-xl border border-purple-200/60">
            <div class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">CHỦ ĐỀ 03</div>
            <div class="text-xs sm:text-sm font-black text-[#1E1B4B] mt-0.5">THẤU HIỂU</div>
            <div class="text-[10px] text-neutral-500 font-medium">Kính lọc màu bí mật</div>
          </div>
        </div>

      </div>

      <!-- Right Column: Authentic Clean Product Photo & Floating Pastel Cards -->
      <div class="lg:col-span-5 flex justify-center items-center py-6">
        <div class="relative w-full max-w-md h-[480px] select-none flex items-center justify-center">
          
          <!-- Background Floating Card: Thấu Hiểu (Tím Lavender - rotated -8deg) -->
          <div class="absolute -top-3 -left-4 w-64 h-36 rounded-3xl bg-[#EDE9FE] border-2 border-[#7C3AED] text-[#1E1B4B] p-4 shadow-lg transform -rotate-6 hidden sm:flex flex-col justify-between z-0">
            <div class="flex justify-between items-center text-[9px] font-black uppercase text-[#7C3AED]">
              <span>GÓC THẤU HIỂU</span>
              <span>💧 CHỐNG NƯỚC NHẸ</span>
            </div>
            <p class="text-xs font-black text-[#2E1065] line-clamp-2">"Khi nhìn lại 5 năm qua, quyết định nào đã thay đổi con người bạn nhiều nhất?"</p>
            <div class="text-[9px] font-mono text-purple-600">💜 CHATTERDECK</div>
          </div>

          <!-- Foreground Floating Card: Bóc Phốt (Hồng Pastel - rotated 8deg) -->
          <div class="absolute -bottom-4 -right-4 w-64 h-36 rounded-3xl bg-[#FFE4E6] border-2 border-[#F43F5E] text-[#1E1B4B] p-4 shadow-xl transform rotate-8 hidden sm:flex flex-col justify-between z-20">
            <div class="flex justify-between items-center text-[9px] font-black uppercase text-[#F43F5E]">
              <span>BÓC PHỐT HÀI HƯỚC</span>
              <span>🔥 CƯỜI NGHIÊNG NGẢ</span>
            </div>
            <p class="text-xs font-black text-[#881337] line-clamp-2">"Ai trong nhóm có khả năng bùng kèo cao nhất?"</p>
            <div class="text-[9px] font-bold text-pink-700">👉 Tag ngay đứa bạn!</div>
          </div>

          <!-- Central Clean Box Photograph Card -->
          <div class="relative z-10 w-full max-w-[340px] sm:max-w-[360px] h-[440px] sm:h-[460px] rounded-3xl overflow-hidden border-2 border-[#1E1B4B] shadow-chatter bg-white group">
            <img
              src="/images/chatterdeck-hero.jpg"
              alt="Hộp bài ChatterDeck chụp thực tế tại quán cà phê"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            <!-- Elegant Bottom Pill -->
            <div class="absolute bottom-3 inset-x-3 bg-[#1E1B4B]/80 backdrop-blur-md text-white py-2 px-3.5 rounded-2xl flex items-center justify-between text-xs font-bold shadow-md">
              <span class="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide">
                <span>🔮</span>
                <span>KÍNH LỌC MÀU ĐẶC BIỆT</span>
              </span>
              <span class="text-[10px] bg-[#7C3AED] text-white font-black px-2 py-0.5 rounded-full">
                ĐI KÈM
              </span>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>
