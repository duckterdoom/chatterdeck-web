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
            .Chính sách & Quy định
          </span>
          <h1 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Chính Sách Vận Chuyển & Giao Hàng
          </h1>
          <p class="text-xs text-slate-400">Cập nhật lần cuối: Tháng 10/2026</p>
        </div>

        <!-- Section 1 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>1. Phạm vi giao hàng</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            ChatterDeck hỗ trợ giao hàng đến tất cả các tỉnh thành trên toàn lãnh thổ Việt Nam thông qua các đối tác vận chuyển uy tín như Giao Hàng Tiết Kiệm (GHTK), Giao Hàng Nhanh (GHN), Viettel Post và Ahamove.
          </p>
        </div>

        <!-- Section 2 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>2. Thời gian giao hàng dự kiến</span>
          </h2>
          <ul class="space-y-2 text-sm sm:text-base text-slate-600 list-disc list-inside">
            <li><strong>Khu vực nội thành TP. Hồ Chí Minh & Hà Nội:</strong> 1 - 2 ngày làm việc (có hỗ trợ giao hỏa tốc trong 2 giờ).</li>
            <li><strong>Khu vực các tỉnh/thành phố lớn khác:</strong> 2 - 3 ngày làm việc.</li>
            <li><strong>Khu vực huyện, xã, vùng sâu vùng xa:</strong> 3 - 5 ngày làm việc.</li>
          </ul>
          <p class="text-xs text-slate-500 italic">
            * Thời gian trên không tính các ngày Chủ nhật và ngày Lễ, Tết theo quy định của nhà nước.
          </p>
        </div>

        <!-- Section 3 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>3. Biểu phí vận chuyển</span>
          </h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left border border-purple-100 rounded-xl overflow-hidden">
              <thead class="bg-purple-50 text-slate-700 font-bold">
                <tr>
                  <th class="p-3 border-b border-purple-100">Giá trị đơn hàng</th>
                  <th class="p-3 border-b border-purple-100">Khu vực</th>
                  <th class="p-3 border-b border-purple-100">Phí giao hàng</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-purple-100 text-slate-600">
                <tr>
                  <td class="p-3 font-semibold">Từ 500.000₫ trở lên</td>
                  <td class="p-3">Toàn quốc</td>
                  <td class="p-3 font-bold text-emerald-600">MIỄN PHÍ (0₫)</td>
                </tr>
                <tr>
                  <td class="p-3">Dưới 500.000₫</td>
                  <td class="p-3">Nội thành TP.HCM & HN</td>
                  <td class="p-3">25.000₫</td>
                </tr>
                <tr>
                  <td class="p-3">Dưới 500.000₫</td>
                  <td class="p-3">Các tỉnh thành khác</td>
                  <td class="p-3">30.000₫</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 4 -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold text-violet-900 flex items-center gap-2">
            <span>4. Quy trình đồng kiểm khi nhận hàng</span>
          </h2>
          <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
            Để bảo vệ quyền lợi tối đa của bạn, ChatterDeck luôn khuyến khích quý khách <strong>kiểm tra ngoại quan kiện hàng</strong> (hộp niêm phong không bị móp méo, ướt rách, nguyên tem dán của ChatterDeck) trước khi nhận hàng và thanh toán tiền mặt cho shipper.
          </p>
        </div>

        <!-- Navigation Buttons -->
        <div class="pt-6 border-t border-purple-100 flex flex-wrap gap-4 items-center justify-between">
          <RouterLink to="/shop" class="text-sm font-bold text-violet-700 hover:text-violet-900">
            ← Đến cửa hàng mua sắm
          </RouterLink>
          <div class="flex gap-4 text-xs font-semibold text-slate-500">
            <RouterLink to="/chinh-sach/doi-tra" class="hover:text-violet-700">Chính sách đổi trả →</RouterLink>
            <RouterLink to="/chinh-sach/bao-mat" class="hover:text-violet-700">Chính sách bảo mật →</RouterLink>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>

