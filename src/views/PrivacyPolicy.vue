<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-4xl mx-auto space-y-6">
      
      <!-- Top Policy Navigation Tabs -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2 bg-purple-50/80 rounded-2xl border-2 border-purple-200">
        <RouterLink
          to="/chinh-sach/giao-hang"
          class="flex items-center justify-center text-center py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wide transition-all"
          :class="route.path === '/chinh-sach/giao-hang' ? 'bg-[#7C3AED] text-white shadow-sm' : 'text-neutral-700 hover:bg-white'"
        >
          📦 Vận chuyển & Giao hàng
        </RouterLink>
        <RouterLink
          to="/chinh-sach/doi-tra"
          class="flex items-center justify-center gap-1.5 text-center py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wide transition-all"
          :class="route.path === '/chinh-sach/doi-tra' ? 'bg-[#7C3AED] text-white shadow-sm' : 'text-neutral-700 hover:bg-white'"
        >
          <span>🔄 Đổi trả 14 ngày (Cả đổi ý)</span>
          <span class="text-[9px] bg-rose-500 text-white px-1.5 py-0.5 rounded-full font-bold shrink-0">MỚI</span>
        </RouterLink>
        <RouterLink
          to="/chinh-sach/bao-mat"
          class="flex items-center justify-center text-center py-3 px-4 rounded-xl text-xs font-black uppercase tracking-wide transition-all"
          :class="route.path === '/chinh-sach/bao-mat' ? 'bg-[#7C3AED] text-white shadow-sm' : 'text-neutral-700 hover:bg-white'"
        >
          🔒 Bảo mật dữ liệu
        </RouterLink>
      </div>

      <!-- Top Notice Banner -->
      <div class="bg-purple-100 border-2 border-purple-200 rounded-2xl p-4 text-[#7C3AED] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs text-center">
        <span>🔒</span>
        <span>CHATTERDECK — CAM KẾT BẢO MẬT THÔNG TIN KHÁCH HÀNG TUYỆT ĐỐI</span>
      </div>

      <!-- Main Policy Document Box -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 shadow-chatter space-y-8 text-neutral-800">
        
        <div class="border-b-2 border-purple-100 pb-6 space-y-2">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">
            CHÍNH SÁCH BẢO MẬT
          </span>
          <h1 class="text-2xl sm:text-4xl font-black tracking-tight text-[#1E1B4B]">
            CHÍNH SÁCH BẢO VỆ DỮ LIỆU CÁ NHÂN
          </h1>
          <p class="text-xs font-bold text-purple-600 uppercase">CẬP NHẬT: 2026</p>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#1E1B4B]">
            1. MỤC ĐÍCH THU THẬP THÔNG TIN
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            ChatterDeck chỉ thu thập các thông tin tối thiểu cần thiết để thực hiện việc giao hàng (Họ tên, Số điện thoại, Địa chỉ nhận hàng và Email thông báo mã vận đơn).
          </p>
        </div>

        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#1E1B4B]">
            2. CAM KẾT BẢO MẬT
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            Chúng tôi cam kết không bán, không chia sẻ và không tiết lộ thông tin cá nhân của bạn cho bất kỳ bên thứ ba nào vì mục đích thương mại hoặc quảng cáo phiền toái.
          </p>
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
