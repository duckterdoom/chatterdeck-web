<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="bg-black text-neutral-300 pt-16 pb-12 border-t-2 border-black">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Main Footer Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-neutral-800">
        
        <!-- Column 1: About Brand -->
        <div class="space-y-4">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 bg-[#C8102E] text-white flex items-center justify-center font-black text-sm rounded-xs">
              CD
            </div>
            <span class="text-xl font-black text-white tracking-tighter uppercase">
              CHATTERDECK<span class="text-[#C8102E]">.</span>
            </span>
          </div>
          <p class="text-xs text-neutral-400 leading-relaxed uppercase">
            WE'RE NOT REALLY STRANGERS. BỘ BÀI KẾT NỐI TÂM HỒN VÀ PHÁ VỠ MỌI KHOẢNG LẶNG NGƯỢNG NGÙNG.
          </p>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 text-[11px] font-bold uppercase tracking-wider">
            <span>🎓</span> Dự án học tập sinh viên
          </div>
        </div>

        <!-- Column 2: Cửa hàng -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-neutral-800 pb-2">
            CỬA HÀNG
          </h4>
          <ul class="space-y-2.5 text-xs font-bold uppercase tracking-wider">
            <li>
              <RouterLink to="/product/original" class="hover:text-[#C8102E] transition-colors">
                ChatterDeck Original
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/deep-talk" class="hover:text-[#C8102E] transition-colors">
                Deep Talk Edition
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/couple" class="hover:text-[#C8102E] transition-colors">
                Couples Edition
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/ca-phe" class="hover:text-[#C8102E] transition-colors">
                Coffee Edition
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/bundle" class="text-[#C8102E] hover:underline flex items-center gap-1.5">
                <span>Collector Box (Full Bundle)</span>
                <span class="text-[9px] bg-red-950 text-red-300 px-1 py-0.5 border border-red-800">-30%</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 3: Chính sách -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-neutral-800 pb-2">
            CHÍNH SÁCH
          </h4>
          <ul class="space-y-2.5 text-xs font-bold uppercase tracking-wider">
            <li>
              <RouterLink to="/chinh-sach/giao-hang" class="hover:text-[#C8102E] transition-colors">
                Chính sách giao hàng
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/doi-tra" class="hover:text-[#C8102E] transition-colors">
                Chính sách đổi trả & hoàn tiền
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/bao-mat" class="hover:text-[#C8102E] transition-colors">
                Chính sách bảo mật
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/cart" class="hover:text-[#C8102E] transition-colors">
                Kiểm tra giỏ hàng
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 4: Warning & Statement -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-neutral-800 pb-2">
            WARNING LABEL
          </h4>
          <div class="p-4 bg-neutral-900 border border-neutral-800 rounded-xs space-y-2">
            <span class="text-[10px] font-black text-[#C8102E] uppercase tracking-widest">
              FEELINGS MAY ARISE
            </span>
            <p class="text-xs text-neutral-400 leading-relaxed font-mono">
              Trang web này được xây dựng cho mục đích học tập môn E-Business & Web Development. Tất cả sản phẩm là mô phỏng ý tưởng kết nối văn hóa We're Not Really Strangers tại Việt Nam.
            </p>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono uppercase text-neutral-500">
        <div>
          © 2026 CHATTERDECK. ALL RIGHTS RESERVED.
        </div>
        <div class="text-[11px] text-neutral-400">
          INSPIRED BY <strong class="text-white">WE'RE NOT REALLY STRANGERS</strong>
        </div>
      </div>

    </div>
  </footer>
</template>
