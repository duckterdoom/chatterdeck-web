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
            BẢO VỆ QUYỀN RIÊNG TƯ
          </span>
          <h1 class="text-2xl sm:text-4xl font-black uppercase tracking-tight text-black">
            CHÍNH SÁCH BẢO MẬT THÔNG TIN
          </h1>
          <p class="text-xs font-mono text-neutral-400 uppercase">CAM KẾT BẢO VỆ DỮ LIỆU CÁ NHÂN THEO TIÊU CHUẨN MINH BẠCH</p>
        </div>

        <!-- Section 1 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            1. MỤC ĐÍCH THU THẬP THÔNG TIN
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            ChatterDeck chỉ thu thập các thông tin cá nhân cần thiết phục vụ cho việc:
          </p>
          <ul class="space-y-2 text-sm sm:text-base text-neutral-700 list-disc list-inside font-medium">
            <li>Xử lý và vận chuyển đơn hàng đến đúng địa chỉ người nhận.</li>
            <li>Gửi thông báo cập nhật tình trạng giao hàng qua email hoặc số điện thoại.</li>
            <li>Hỗ trợ tư vấn cách chơi và giải quyết phản hồi từ người trải nghiệm.</li>
          </ul>
        </div>

        <!-- Section 2 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            2. CAM KẾT BẢO MẬT
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            Chúng mình cam kết tuyệt đối <strong>không bán, không trao đổi hoặc chia sẻ</strong> thông tin cá nhân của bạn cho bất kỳ đơn vị quảng cáo hay bên thứ ba nào khác.
          </p>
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
