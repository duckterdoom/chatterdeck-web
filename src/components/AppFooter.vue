<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer id="lien-he" class="bg-[#1E1B4B] text-purple-100 pt-16 pb-12 border-t-4 border-[#7C3AED]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Top Trust Banner -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-purple-950/70 border border-purple-800 rounded-2xl mb-12 text-xs">
        <div class="flex items-center gap-3">
          <span class="text-2xl">🔮</span>
          <div>
            <div class="font-black text-white">KÍNH LỌC ĐỎ</div>
            <div class="text-[11px] text-purple-300">Khám phá câu hỏi ẩn bí mật</div>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-2xl">💧</span>
          <div>
            <div class="font-black text-white">CHỐNG NƯỚC NHẸ</div>
            <div class="text-[11px] text-purple-300">An toàn trên bàn cà phê</div>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-2xl">🔄</span>
          <div>
            <div class="font-black text-white">ĐỔI TRẢ 14 NGÀY</div>
            <div class="text-[11px] text-purple-300">Hỗ trợ kể cả khi đổi ý</div>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-2xl">📞</span>
          <div>
            <div class="font-black text-white">HOTLINE 24/7</div>
            <div class="text-[11px] text-purple-300">0988.123.456 (Zalo CSKH)</div>
          </div>
        </div>
      </div>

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
              <RouterLink to="/product/boc-phot-hai-huoc" class="hover:text-[#A78BFA] transition-colors">
                🔥 Bóc Phốt Hài Hước
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/thu-thach-nhanh-tri" class="hover:text-[#A78BFA] transition-colors">
                ⚡ Thử Thách Nhanh Trí
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/goc-thau-hieu" class="hover:text-[#A78BFA] transition-colors">
                🌙 Góc Thấu Hiểu
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/hanh-trinh-ket-noi" class="hover:text-[#A78BFA] transition-colors flex items-center gap-1.5">
                <span>🎲 Hành Trình Kết Nối</span>
                <span class="text-[9px] bg-pink-900 text-pink-200 px-1.5 py-0.5 rounded-sm">MỚI</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/bo-the-lam-quen" class="hover:text-[#A78BFA] transition-colors">
                👋 Bộ Thẻ Làm Quen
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
              <RouterLink to="/chinh-sach/giao-hang" class="hover:text-[#A78BFA] transition-colors flex items-center gap-1.5">
                <span>📦 Chính sách giao hàng & Freeship</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/doi-tra" class="hover:text-[#A78BFA] transition-colors flex items-center gap-1.5">
                <span>🔄 Đổi trả 14 ngày (kể cả đổi ý)</span>
                <span class="text-[9px] bg-emerald-900 text-emerald-300 px-1 py-0.5 rounded-sm">AN TÂM</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/bao-mat" class="hover:text-[#A78BFA] transition-colors flex items-center gap-1.5">
                <span>🔒 Chính sách bảo mật dữ liệu</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/cart" class="hover:text-[#A78BFA] transition-colors flex items-center gap-1.5">
                <span>🛒 Xem giỏ hàng & thanh toán</span>
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/tra-cuu-don-hang" class="text-[#FDE047] hover:underline flex items-center gap-1.5 font-bold">
                <span>🚚 Tra cứu tiến độ đơn hàng</span>
                <span class="text-[9px] bg-amber-950 text-amber-300 px-1 py-0.5 border border-amber-700 rounded-sm">MỚI</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 4: Thông tin liên hệ cửa hàng (Khắc phục phản ánh thiếu thông tin liên hệ) -->
        <div class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-white border-b border-purple-800 pb-2 flex items-center justify-between">
            <span>THÔNG TIN LIÊN HỆ</span>
            <span class="text-[10px] text-emerald-400 font-bold tracking-wide">ĐANG MỞ CỬA</span>
          </h4>
          <div class="space-y-3 text-xs text-purple-200">
            <div class="flex items-start gap-2.5">
              <span class="text-sm shrink-0">📞</span>
              <div>
                <div class="text-[10px] uppercase font-bold text-purple-300">Hotline & Zalo tư vấn (24/7)</div>
                <a href="tel:0988123456" class="text-white font-black text-sm hover:text-[#FDE047] transition-colors">
                  0988.123.456
                </a>
              </div>
            </div>

            <div class="flex items-start gap-2.5">
              <span class="text-sm shrink-0">✉️</span>
              <div>
                <div class="text-[10px] uppercase font-bold text-purple-300">Email hỗ trợ khách hàng</div>
                <a href="mailto:hotro@chatterdeck.vn" class="text-white font-bold hover:underline">
                  hotro@chatterdeck.vn
                </a>
              </div>
            </div>

            <div class="flex items-start gap-2.5">
              <span class="text-sm shrink-0">📍</span>
              <div>
                <div class="text-[10px] uppercase font-bold text-purple-300">Địa chỉ Showroom / Văn phòng</div>
                <p class="text-white/90 font-medium">
                  Tầng 3, Toà nhà EBU Tower, Cầu Giấy, Hà Nội
                </p>
                <div class="text-[11px] text-purple-300/80 mt-0.5">
                  Giờ làm việc: 08:30 – 21:30 (Thứ 2 – CN)
                </div>
              </div>
            </div>

            <div class="pt-2">
              <a
                href="https://www.facebook.com/share/1FhX7QFG1J/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold text-xs shadow-sm transition-all"
              >
                <span>📘</span>
                <span>ChatterDeck Facebook Fanpage</span>
              </a>
            </div>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-purple-300/70 text-center sm:text-left">
        <p>
          © 2026 ChatterDeck Vietnam • Dự án của sinh viên môn EBU. Hotline CSKH: 0988.123.456.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <RouterLink to="/chinh-sach/doi-tra" class="hover:text-white transition-colors whitespace-nowrap">Đổi trả 14 ngày</RouterLink>
          <span class="text-purple-600">•</span>
          <RouterLink to="/chinh-sach/giao-hang" class="hover:text-white transition-colors whitespace-nowrap">Vận chuyển</RouterLink>
          <span class="text-purple-600">•</span>
          <span class="text-purple-200 font-bold whitespace-nowrap">Chơi vui hơn – Hiểu nhau hơn!</span>
        </div>
      </div>

    </div>
  </footer>
</template>
