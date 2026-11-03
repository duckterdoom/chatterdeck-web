<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="bg-[#1E1B4B] text-purple-100 pt-16 pb-12 border-t-4 border-[#7C3AED]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Main Footer Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-purple-900/60">
        
        <!-- Column 1: About Brand -->
        <div class="space-y-4">
          <div class="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="ChatterDeck Logo"
              class="w-10 h-10 object-cover rounded-xl shadow-sm border border-purple-400/30 bg-white"
            />
            <span class="text-2xl font-black text-white tracking-tight">
              Chatter<span class="text-[#A78BFA]">Deck</span>
            </span>
          </div>
          <p class="text-xs text-purple-200/80 leading-relaxed">
            Mỗi lá bài một câu chuyện. Bộ thẻ bài giúp kết nối bạn bè, khuấy động cuộc vui và biến những khoảng lặng ngượng ngùng thành kỷ niệm đáng nhớ.
          </p>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-950/70 border border-purple-800 rounded-lg text-purple-200 text-[11px] font-bold">
            <span>✨</span> Rút một lá, mở ngàn câu chuyện!
          </div>
        </div>

        <!-- Column 2: Cửa hàng -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-purple-800 pb-2">
            CỬA HÀNG SẢN PHẨM
          </h4>
          <ul class="space-y-2.5 text-xs font-bold tracking-wider">
            <li>
              <RouterLink to="/product/chatterdeck-standard" class="hover:text-[#A78BFA] transition-colors flex items-center gap-1.5">
                <span>💜 ChatterDeck Hộp Tiêu Chuẩn</span>
                <span class="text-[9px] bg-purple-900 text-purple-200 px-1.5 py-0.5 rounded-sm">HOT</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/boc-phot" class="hover:text-[#A78BFA] transition-colors">
                🔥 Bóc Phốt Hài Hước
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/thu-thach" class="hover:text-[#A78BFA] transition-colors">
                ⚡ Thử Thách Nhanh Trí
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/thau-hieu" class="hover:text-[#A78BFA] transition-colors">
                🌙 Góc Thấu Hiểu
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/phu-kien-kinh-loc" class="hover:text-[#A78BFA] transition-colors">
                🔮 Kính Lọc Màu & Sách HD
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/combo-ban-be" class="text-[#FDE047] hover:underline flex items-center gap-1.5">
                <span>🎁 Combo Tụ Tập Full Box</span>
                <span class="text-[9px] bg-amber-950 text-amber-300 px-1 py-0.5 border border-amber-700 rounded-sm">-25%</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 3: Chính sách -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-purple-800 pb-2">
            CHÍNH SÁCH & HỖ TRỢ
          </h4>
          <ul class="space-y-2.5 text-xs font-bold tracking-wider">
            <li>
              <RouterLink to="/chinh-sach/giao-hang" class="hover:text-[#A78BFA] transition-colors">
                Chính sách giao hàng toàn quốc
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/doi-tra" class="hover:text-[#A78BFA] transition-colors">
                Chính sách đổi trả 1-đổi-1
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/bao-mat" class="hover:text-[#A78BFA] transition-colors">
                Chính sách bảo mật thông tin
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/cart" class="hover:text-[#A78BFA] transition-colors">
                Kiểm tra giỏ hàng
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 4: Đặc điểm nổi bật -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-purple-800 pb-2">
            ĐẶC ĐIỂM NỔI BẬT
          </h4>
          <div class="p-4 bg-purple-950/50 border border-purple-800 rounded-xl space-y-2.5 text-xs">
            <div class="flex items-center gap-2 text-purple-200">
              <span class="text-base">🔮</span>
              <span><strong>Kính lọc đỏ:</strong> Soi câu hỏi ẩn bí mật</span>
            </div>
            <div class="flex items-center gap-2 text-purple-200">
              <span class="text-base">💧</span>
              <span><strong>Chống nước nhẹ:</strong> An toàn trên bàn cà phê</span>
            </div>
            <div class="flex items-center gap-2 text-purple-200">
              <span class="text-base">🌷</span>
              <span><strong>Tông pastel:</strong> Tím lavender & vàng bơ trendy</span>
            </div>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/70">
        <p>
          © 2026 ChatterDeck Vietnam. Mỗi lá bài một câu chuyện. All rights reserved.
        </p>
        <div class="flex items-center gap-6">
          <span class="text-purple-200 font-bold">Chơi vui hơn – Hiểu nhau hơn!</span>
        </div>
      </div>

    </div>
  </footer>
</template>
