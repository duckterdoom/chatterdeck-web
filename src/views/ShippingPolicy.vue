<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      
      <!-- Top Warning Banner -->
      <div class="bg-[#C8102E] border-2 border-black rounded-xs p-4 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-wnrs text-center">
        <span>⚠️</span>
        <span>DỰ ÁN HỌC TẬP SINH VIÊN - CHÍNH SÁCH MÔ PHỎNG PHỤC VỤ ĐỀ ÁN</span>
      </div>

      <!-- Main Policy Document Box -->
      <div class="bg-white border-2 border-black rounded-lg p-8 sm:p-12 shadow-wnrs space-y-8 text-neutral-800">
        
        <div class="border-b-2 border-black pb-6 space-y-2">
          <span class="text-[10px] font-black uppercase tracking-widest text-[#C8102E]">
            CHÍNH SÁCH & QUY ĐỊNH
          </span>
          <h1 class="text-2xl sm:text-4xl font-black uppercase tracking-tight text-black">
            CHÍNH SÁCH VẬN CHUYỂN & GIAO HÀNG
          </h1>
          <p class="text-xs font-mono text-neutral-400 uppercase">CẬP NHẬT LẦN CUỐI: THÁNG 10/2026</p>
        </div>

        <!-- Section 1 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            1. PHẠM VI GIAO HÀNG
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            ChatterDeck hỗ trợ giao hàng đến tất cả các tỉnh thành trên toàn lãnh thổ Việt Nam thông qua các đối tác vận chuyển uy tín như Giao Hàng Tiết Kiệm (GHTK), Giao Hàng Nhanh (GHN), Viettel Post và Ahamove.
          </p>
        </div>

        <!-- Section 2 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            2. THỜI GIAN GIAO HÀNG DỰ KIẾN
          </h2>
          <ul class="space-y-2 text-sm sm:text-base text-neutral-700 list-disc list-inside">
            <li><strong>Khu vực nội thành TP. Hồ Chí Minh & Hà Nội:</strong> 1 - 2 ngày làm việc.</li>
            <li><strong>Khu vực các tỉnh/thành phố lớn khác:</strong> 2 - 3 ngày làm việc.</li>
            <li><strong>Khu vực huyện, xã, vùng sâu vùng xa:</strong> 3 - 5 ngày làm việc.</li>
          </ul>
        </div>

        <!-- Section 3 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            3. PHÍ VẬN CHUYỂN
          </h2>
          <div class="p-4 bg-neutral-50 border-2 border-black rounded-xs space-y-2 text-xs font-mono">
            <p><strong>• Đơn hàng dưới 500.000₫:</strong> Phí đồng giá 30.000₫ toàn quốc.</p>
            <p class="text-[#C8102E]"><strong>• Đơn hàng từ 500.000₫ trở lên:</strong> MIỄN PHÍ VẬN CHUYỂN (FREESHIP).</p>
          </div>
        </div>

        <!-- Back to Home -->
        <div class="pt-6 border-t-2 border-black flex justify-between items-center">
          <RouterLink
            to="/"
            class="text-xs font-black uppercase tracking-widest text-black hover:text-[#C8102E]"
          >
            ← QUAY VỀ TRANG CHỦ
          </RouterLink>
          <RouterLink
            to="/shop"
            class="px-6 py-2.5 bg-black hover:bg-[#C8102E] text-white text-xs font-black uppercase tracking-widest rounded-xs transition-colors"
          >
            ĐẾN CỬA HÀNG →
          </RouterLink>
        </div>

      </div>

    </div>
  </div>
</template>
