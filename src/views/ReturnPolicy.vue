<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="min-h-screen bg-[#FAF5FF] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-8">
      
      <!-- Top Reminder Banner -->
      <div class="bg-gradient-to-r from-violet-600 to-pink-500 rounded-2xl p-4 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-md text-center">
        <span>🎓</span>
        <span>Dự án học tập sinh viên - Không bán thật (Nội dung chính sách mẫu phục vụ đề án)</span>
      </div>

      <!-- Main Policy Document Box -->
      <div class="bg-white rounded-3xl p-8 sm:p-12 border border-purple-100 shadow-xl space-y-8 text-slate-800">
        
        <div class="border-b border-purple-100 pb-6 space-y-2">
          <span class="text-xs font-bold uppercase tracking-widest text-pink-600">
            .Cam kết chất lượng
          </span>
          <h1 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Chính Sách Đổi Trả & Hoàn Tiền
          </h1>
          <p class="text-xs text-slate-400">Thời hạn áp dụng: 07 ngày kể từ ngày nhận hàng</p>
        </div>

        <!-- Section 1 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>1. Điều kiện áp dụng đổi trả miễn phí 100%</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            ChatterDeck cam kết 1 đổi 1 hoặc hoàn tiền 100% cho khách hàng trong các trường hợp sau:
          </p>
          <ul class="space-y-2 text-sm sm:text-base text-slate-600 list-disc list-inside">
            <li>Sản phẩm bị lỗi in ấn (thiếu lá bài, nhòe mực, trùng lặp nội dung câu hỏi).</li>
            <li>Hộp sản phẩm bị móp méo, rách màng co do quá trình vận chuyển.</li>
            <li>Giao sai phiên bản sản phẩm so với đơn đặt hàng đã xác nhận.</li>
          </ul>
        </div>

        <!-- Section 2 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>2. Quy trình đổi trả đơn giản trong 3 bước</span>
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="bg-purple-50 p-4 rounded-2xl border border-purple-100 space-y-2">
              <div class="text-pink-600 font-extrabold text-sm">Bước 1: Chụp ảnh / Video</div>
              <p class="text-xs text-slate-600">Ghi lại tình trạng lỗi của bộ bài kèm theo mã đơn hàng.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-2xl border border-purple-100 space-y-2">
              <div class="text-pink-600 font-extrabold text-sm">Bước 2: Gửi yêu cầu</div>
              <p class="text-xs text-slate-600">Liên hệ qua Fanpage hoặc Email: contact@chatterdeck.edu.vn.</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-2xl border border-purple-100 space-y-2">
              <div class="text-pink-600 font-extrabold text-sm">Bước 3: Nhận hàng mới</div>
              <p class="text-xs text-slate-600">Shipper sẽ mang bộ mới đến đổi tận nhà hoàn toàn miễn phí.</p>
            </div>
          </div>
        </div>

        <!-- Section 3 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>3. Thời gian xử lý hoàn tiền</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Trong trường hợp khách hàng yêu cầu hoàn tiền, ChatterDeck sẽ hoàn trả qua số tài khoản ngân hàng của quý khách trong vòng <strong>24 - 48 giờ làm việc</strong> kể từ khi tiếp nhận và xác thực thông tin.
          </p>
        </div>

        <!-- Navigation Buttons -->
        <div class="pt-6 border-t border-purple-100 flex flex-wrap gap-4 items-center justify-between">
          <RouterLink to="/shop" class="text-sm font-bold text-violet-700 hover:text-violet-900">
            ← Tiếp tục mua sắm
          </RouterLink>
          <div class="flex gap-4 text-xs font-semibold text-slate-500">
            <RouterLink to="/chinh-sach/giao-hang" class="hover:text-violet-700">← Chính sách giao hàng</RouterLink>
            <RouterLink to="/chinh-sach/bao-mat" class="hover:text-violet-700">Chính sách bảo mật →</RouterLink>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

