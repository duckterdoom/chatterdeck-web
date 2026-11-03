<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <footer class="bg-[#1E1B4B] text-slate-300 pt-16 pb-12 border-t border-purple-900/40">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <!-- Main Footer Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-purple-900/50">
        
        <!-- Column 1: About Brand -->
        <div class="space-y-4">
          <div class="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="ChatterDeck Logo"
              class="w-9 h-9 rounded-xl object-cover shadow-sm border border-purple-500/30"
            />
            <span class="text-2xl font-black text-white tracking-tight">
              ChatterDeck<span class="text-pink-400">.</span>
            </span>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed">
            "Biến những khoảng lặng thành những cuộc trò chuyện đáng nhớ." Bộ bài kết nối cảm xúc giúp mọi người thấu hiểu nhau hơn.
          </p>
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-900/50 border border-purple-700/40 text-purple-200 text-xs font-medium">
            <span>🎓</span> Dự án học tập sinh viên
          </div>
        </div>

        <!-- Column 2: Cửa hàng -->
        <div class="space-y-4">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white">Cửa hàng</h4>
          <ul class="space-y-2.5 text-sm">
            <li>
              <RouterLink to="/product/original" class="hover:text-pink-400 transition-colors">
                ChatterDeck Original (Bộ gốc)
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/ca-phe" class="hover:text-pink-400 transition-colors">
                ChatterDeck - Cà Phê Edition
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/deep-talk" class="hover:text-pink-400 transition-colors">
                ChatterDeck - Deep Talk
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/couple" class="hover:text-pink-400 transition-colors">
                ChatterDeck - Couple Edition
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/product/bundle" class="text-pink-400 font-semibold hover:text-pink-300 transition-colors flex items-center gap-1.5">
                <span>Trọn bộ Combo tiết kiệm</span>
                <span class="text-[10px] bg-pink-500/20 text-pink-300 px-1.5 py-0.5 rounded-sm border border-pink-500/30">-30%</span>
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 3: Chính sách -->
        <div class="space-y-4">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white">Chính sách & Hỗ trợ</h4>
          <ul class="space-y-2.5 text-sm">
            <li>
              <RouterLink to="/chinh-sach/giao-hang" class="hover:text-pink-400 transition-colors">
                Chính sách giao hàng
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/doi-tra" class="hover:text-pink-400 transition-colors">
                Chính sách đổi trả & hoàn tiền
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/chinh-sach/bao-mat" class="hover:text-pink-400 transition-colors">
                Chính sách bảo mật thông tin
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/cart" class="hover:text-pink-400 transition-colors">
                Kiểm tra giỏ hàng
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Column 4: Liên hệ & Mạng xã hội -->
        <div class="space-y-4">
          <h4 class="text-sm font-bold uppercase tracking-wider text-white">Kết nối với chúng tôi</h4>
          <p class="text-xs text-slate-400">
            Theo dõi ChatterDeck trên mạng xã hội để cập nhật những câu hỏi thú vị hàng tuần!
          </p>
          
          <!-- Social Icons -->
          <div class="flex items-center gap-3">
            <!-- Facebook -->
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-xl bg-purple-900/40 hover:bg-violet-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-purple-700/30"
              aria-label="Facebook"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            <!-- Instagram -->
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-xl bg-purple-900/40 hover:bg-pink-600 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-purple-700/30"
              aria-label="Instagram"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            <!-- TikTok -->
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-xl bg-purple-900/40 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-purple-700/30"
              aria-label="TikTok"
            >
              <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.49 6.27 6.27 0 0 0 1.87-4.49v-7.1a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.87.01z"/>
              </svg>
            </a>
          </div>

          <div class="text-xs text-slate-400 pt-2 space-y-1">
            <p>📧 Email: contact@chatterdeck.edu.vn</p>
            <p>📍 Địa chỉ: TP. Hồ Chí Minh, Việt Nam</p>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© 2026 ChatterDeck. <strong>Dự án học tập sinh viên - Không kinh doanh thương mại</strong>.</p>
        <p class="text-slate-400 text-center sm:text-right">
          Lấy cảm hứng từ We're Not Really Strangers. Thiết kế với Vue 3 & Tailwind CSS.
        </p>
      </div>

    </div>
  </footer>
</template>

