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
            CAM KẾT CHẤT LƯỢNG
          </span>
          <h1 class="text-2xl sm:text-4xl font-black uppercase tracking-tight text-black">
            CHÍNH SÁCH ĐỔI TRẢ & HOÀN TIỀN
          </h1>
          <p class="text-xs font-mono text-neutral-400 uppercase">THỜI HẠN ÁP DỤNG: 07 NGÀY KỂ TỪ NGÀY NHẬN HÀNG</p>
        </div>

        <!-- Section 1 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            1. ĐIỀU KIỆN ÁP DỤNG ĐỔI TRẢ 100%
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            ChatterDeck cam kết 1 đổi 1 hoặc hoàn tiền 100% cho khách hàng trong các trường hợp sau:
          </p>
          <ul class="space-y-2 text-sm sm:text-base text-neutral-700 list-disc list-inside font-medium">
            <li>Sản phẩm bị lỗi in ấn (thiếu lá bài, nhòe mực, trùng lặp nội dung câu hỏi).</li>
            <li>Hộp sản phẩm bị móp méo, rách màng co do quá trình vận chuyển.</li>
            <li>Giao sai phiên bản sản phẩm so với đơn đặt hàng đã xác nhận.</li>
          </ul>
        </div>

        <!-- Section 2 -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-black">
            2. QUY TRÌNH ĐỔI TRẢ 3 BƯỚC
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="bg-neutral-50 p-4 border-2 border-black rounded-xs space-y-2">
              <div class="text-[#C8102E] font-black text-xs uppercase tracking-wider">Bước 1: Chụp ảnh / Video</div>
              <p class="text-xs text-neutral-600">Ghi lại tình trạng lỗi của bộ bài kèm theo mã đơn hàng.</p>
            </div>
            <div class="bg-neutral-50 p-4 border-2 border-black rounded-xs space-y-2">
              <div class="text-[#C8102E] font-black text-xs uppercase tracking-wider">Bước 2: Gửi yêu cầu</div>
              <p class="text-xs text-neutral-600">Liên hệ qua Fanpage hoặc Email: contact@chatterdeck.edu.vn.</p>
            </div>
            <div class="bg-neutral-50 p-4 border-2 border-black rounded-xs space-y-2">
              <div class="text-[#C8102E] font-black text-xs uppercase tracking-wider">Bước 3: Nhận hàng mới</div>
              <p class="text-xs text-neutral-600">Shipper sẽ mang bộ mới đến đổi tận nhà hoàn toàn miễn phí.</p>
            </div>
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
