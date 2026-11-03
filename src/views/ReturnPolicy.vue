<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      
      <!-- Top Notice Banner -->
      <div class="bg-purple-100 border-2 border-purple-200 rounded-2xl p-4 text-[#7C3AED] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs text-center">
        <span>🔄</span>
        <span>CHATTERDECK — CAM KẾT CHẤT LƯỢNG VÀ ĐỔI TRẢ 1-ĐỔI-1</span>
      </div>

      <!-- Main Policy Document Box -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 shadow-chatter space-y-8 text-neutral-800">
        
        <div class="border-b-2 border-purple-100 pb-6 space-y-2">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">
            CHÍNH SÁCH ĐỔI TRẢ
          </span>
          <h1 class="text-2xl sm:text-4xl font-black tracking-tight text-[#1E1B4B]">
            CHÍNH SÁCH ĐỔI TRẢ & HOÀN TIỀN
          </h1>
          <p class="text-xs font-mono text-purple-600 uppercase">CẬP NHẬT: 2026</p>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#1E1B4B]">
            1. ĐIỀU KIỆN ĐỔI TRẢ (ÁP DỤNG TRONG 7 NGÀY)
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            Khách hàng được hỗ trợ đổi sản phẩm mới 100% trong vòng 7 ngày kể từ ngày nhận hàng trong các trường hợp sau:
          </p>
          <ul class="space-y-2 text-sm sm:text-base text-neutral-700 list-disc list-inside">
            <li>Hộp bài bị móp méo, rách nát do quá trình vận chuyển.</li>
            <li>Lá bài bị in lỗi, mờ chữ, thiếu thẻ hoặc thiếu Kính Lọc Đỏ đi kèm.</li>
            <li>Giao sai phiên bản sản phẩm so với đơn đặt hàng.</li>
          </ul>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#1E1B4B]">
            2. QUY TRÌNH ĐỔI TRẢ NHANH CHÓNG
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div class="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-1">
              <div class="text-[#7C3AED] font-black text-xs uppercase tracking-wider">Bước 1: Chụp ảnh / Video</div>
              <p class="text-xs text-neutral-600">Quay lại video mở hộp hoặc chụp ảnh vị trí lỗi sản phẩm.</p>
            </div>
            <div class="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-1">
              <div class="text-[#7C3AED] font-black text-xs uppercase tracking-wider">Bước 2: Gửi yêu cầu</div>
              <p class="text-xs text-neutral-600">Nhắn tin cho Fanpage ChatterDeck để được hỗ trợ tức thì.</p>
            </div>
            <div class="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-1">
              <div class="text-[#7C3AED] font-black text-xs uppercase tracking-wider">Bước 3: Nhận hàng mới</div>
              <p class="text-xs text-neutral-600">Bưu tá sẽ giao bộ mới và thu hồi bộ lỗi hoàn toàn miễn phí.</p>
            </div>
          </div>
        </div>

        <!-- Back to Home -->
        <div class="pt-6 border-t-2 border-purple-100 flex justify-between items-center">
          <RouterLink
            to="/"
            class="text-xs font-black uppercase tracking-wider text-[#1E1B4B] hover:text-[#7C3AED]"
          >
            ← QUAY VỀ TRANG CHỦ
          </RouterLink>
          <RouterLink
            to="/shop"
            class="px-6 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-colors shadow-sm"
          >
            ĐẾN CỬA HÀNG →
          </RouterLink>
        </div>

      </div>

    </div>
  </div>
</template>
