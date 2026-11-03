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
            .Bảo vệ quyền riêng tư
          </span>
          <h1 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Chính Sách Bảo Mật Thông Tin
          </h1>
          <p class="text-xs text-slate-400">Cam kết bảo mật dữ liệu khách hàng theo quy chuẩn pháp luật</p>
        </div>

        <!-- Section 1 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>1. Mục đích thu thập thông tin</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            ChatterDeck chỉ thu thập các thông tin cá nhân cần thiết phục vụ cho việc:
          </p>
          <ul class="space-y-2 text-sm sm:text-base text-slate-600 list-disc list-inside">
            <li>Xử lý và vận chuyển đơn hàng đến đúng địa chỉ người nhận.</li>
            <li>Gửi thông báo cập nhật lộ trình giao hàng qua email hoặc tin nhắn SMS.</li>
            <li>Hỗ trợ giải đáp thắc mắc, tư vấn cách chơi và giải quyết khiếu nại phát sinh.</li>
            <li>Gửi bản tin câu hỏi định kỳ vào sáng thứ Hai (chỉ dành cho khách hàng tự nguyện đăng ký nhận tin).</li>
          </ul>
        </div>

        <!-- Section 2 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>2. Cam kết không chia sẻ thông tin cho bên thứ ba</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Chúng mình cam kết tuyệt đối <strong>không bán, không trao đổi hoặc chia sẻ</strong> thông tin cá nhân của bạn cho bất kỳ đơn vị quảng cáo hay bên thứ ba nào khác, ngoại trừ các đối tác vận chuyển phục vụ trực tiếp việc giao hàng.
          </p>
        </div>

        <!-- Section 3 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>3. Sử dụng Cookie & Lưu trữ trình duyệt</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Trang web sử dụng bộ nhớ tạm (Local Storage) trên trình duyệt của bạn để lưu trữ danh sách sản phẩm trong giỏ hàng. Dữ liệu này hoàn toàn nằm trên máy cá nhân của bạn và bạn có thể xóa sạch bất kỳ lúc nào bằng cách bấm "Xóa toàn bộ giỏ hàng".
          </p>
        </div>

        <!-- Section 4 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>4. Quyền của khách hàng đối với dữ liệu</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Bạn có toàn quyền yêu cầu kiểm tra, cập nhật hoặc xóa bỏ hoàn toàn dữ liệu thông tin cá nhân đã lưu trữ trên hệ thống của chúng mình bằng cách gửi email về: <strong>privacy@chatterdeck.edu.vn</strong>.
          </p>
        </div>

        <!-- Navigation Buttons -->
        <div class="pt-6 border-t border-purple-100 flex flex-wrap gap-4 items-center justify-between">
          <RouterLink to="/" class="text-sm font-bold text-violet-700 hover:text-violet-900">
            ← Quay về trang chủ
          </RouterLink>
          <div class="flex gap-4 text-xs font-semibold text-slate-500">
            <RouterLink to="/chinh-sach/giao-hang" class="hover:text-violet-700">Chính sách giao hàng</RouterLink>
            <RouterLink to="/chinh-sach/doi-tra" class="hover:text-violet-700">Chính sách đổi trả</RouterLink>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

