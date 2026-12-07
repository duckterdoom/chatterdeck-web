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
        <span>🔄</span>
        <span>CHATTERDECK — CAM KẾT CHẤT LƯỢNG • HỖ TRỢ ĐỔI TRẢ KỂ CẢ KHI ĐỔI Ý TRONG 14 NGÀY</span>
      </div>

      <!-- Main Policy Document Box -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 shadow-chatter space-y-8 text-neutral-800">
        
        <div class="border-b-2 border-purple-100 pb-6 space-y-2">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">
            CHÍNH SÁCH ĐỔI TRẢ & HOÀN TIỀN
          </span>
          <h1 class="text-2xl sm:text-4xl font-black tracking-tight text-[#1E1B4B]">
            CHÍNH SÁCH ĐỔI TRẢ LINH HOẠT CHATTERDECK
          </h1>
          <p class="text-xs font-bold text-purple-600 uppercase">CẬP NHẬT MỚI NHẤT: 2026 (ÁP DỤNG CẢ KHI THAY ĐỔI NHU CẦU / ĐỔI Ý)</p>
        </div>

        <!-- Section 1: Defective items -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#1E1B4B] flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-[#7C3AED] text-white text-xs font-bold flex items-center justify-center">1</span>
            <span>ĐỔI MỚI 1-ĐỔI-1 DO LỖI SẢN PHẨM HOẶC VẬN CHUYỂN (MIỄN PHÍ 100%)</span>
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            ChatterDeck chịu 100% phí vận chuyển 2 chiều và đổi ngay bộ bài mới tinh trong vòng <strong>14 ngày</strong> kể từ khi bạn nhận hàng đối với các trường hợp:
          </p>
          <ul class="space-y-2 text-sm sm:text-base text-neutral-700 list-disc list-inside">
            <li>Hộp bài hoặc thẻ bài bị móp méo, rách nát, biến dạng do quá trình vận chuyển.</li>
            <li>Lá bài in lỗi, mất nét, mờ chữ, nhầm mặt hoặc thiếu số lượng thẻ bài.</li>
            <li>Thiếu phụ kiện Kính Lọc Đỏ hoặc sách hướng dẫn đi kèm trong hộp.</li>
            <li>Giao nhầm phiên bản so với đơn hàng đã đặt.</li>
          </ul>
        </div>

        <!-- Section 2: Change of Mind (NEW - Solves T5) -->
        <div class="space-y-3 p-5 bg-purple-50/70 border-2 border-purple-200 rounded-2xl">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#7C3AED] flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-[#7C3AED] text-white text-xs font-bold flex items-center justify-center">2</span>
            <span>ĐỔI TRẢ KHI THAY ĐỔI NHU CẦU / ĐỔI Ý (CHANGE OF MIND)</span>
          </h2>
          <p class="text-sm sm:text-base text-neutral-700 leading-relaxed">
            Chúng tôi hiểu đôi khi bạn muốn thay đổi chủ đề bộ bài (ví dụ muốn đổi từ <em>Bóc Phốt</em> sang <em>Góc Thấu Hiểu</em> hoặc nâng cấp lên <em>Combo Full Box</em>), hoặc đơn giản là muốn trả hàng hoàn tiền. ChatterDeck sẵn sàng hỗ trợ bạn tối đa!
          </p>
          <div class="space-y-2 text-xs sm:text-sm text-neutral-700">
            <p><strong>• Thời gian áp dụng:</strong> Trong vòng <strong>14 ngày</strong> kể từ ngày nhận hàng thành công.</p>
            <p><strong>• Quyền lợi của bạn:</strong> Được đổi sang bộ bài bất kỳ khác (bù/hoàn chênh lệch giá) hoặc <strong>nhận lại 100% số tiền</strong> đã thanh toán.</p>
            <p><strong>• Điều kiện áp dụng khi đổi ý:</strong> Bộ bài còn nguyên lớp màng co seal nilon bên ngoài, hộp và phụ kiện chưa bóc mở sử dụng, không bị trầy xước rách nát.</p>
            <p><strong>• Phí vận chuyển khi đổi ý:</strong> Bạn chỉ cần hỗ trợ phí chuyển phát gửi hàng về kho ChatterDeck (khoảng 20.000₫ – 30.000₫) hoặc ghé trực tiếp showroom của chúng tôi.</p>
            <p><strong>• Thời gian hoàn tiền:</strong> ChatterDeck chuyển khoản hoàn tiền ngay trong vòng <strong>24 giờ làm việc</strong> sau khi kho kiểm tra nhận lại kiện hàng.</p>
          </div>
        </div>

        <!-- Section 3: Process -->
        <div class="space-y-3">
          <h2 class="text-lg font-black uppercase tracking-wider text-[#1E1B4B] flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-[#1E1B4B] text-white text-xs font-bold flex items-center justify-center">3</span>
            <span>QUY TRÌNH ĐỔI TRẢ SIÊU NHANH 3 BƯỚC</span>
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div class="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-2">
              <div class="text-[#7C3AED] font-black text-xs uppercase tracking-wider">Bước 1: Liên hệ hỗ trợ</div>
              <p class="text-xs text-neutral-600">Gọi Hotline <strong>0988.123.456</strong> hoặc nhắn tin Fanpage Facebook ChatterDeck.</p>
            </div>
            <div class="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-2">
              <div class="text-[#7C3AED] font-black text-xs uppercase tracking-wider">Bước 2: Xác nhận yêu cầu</div>
              <p class="text-xs text-neutral-600">Đội ngũ CSKH hỗ trợ tạo mã vận đơn đổi trả tận nhà không phiền hà.</p>
            </div>
            <div class="p-4 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-2">
              <div class="text-[#7C3AED] font-black text-xs uppercase tracking-wider">Bước 3: Nhận hàng mới / Hoàn tiền</div>
              <p class="text-xs text-neutral-600">Bưu tá giao bộ bài mới hoặc kế toán hoàn tiền trong 24h qua STK ngân hàng.</p>
            </div>
          </div>
        </div>

        <!-- Section 4: Contact details -->
        <div class="p-4 bg-purple-100/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <div class="font-black text-[#1E1B4B] uppercase">CẦN HỖ TRỢ ĐỔI TRẢ NGAY?</div>
            <div class="text-neutral-600">Hotline: 0988.123.456 • Email: hotro@chatterdeck.vn (8:30 - 21:30 hàng ngày)</div>
          </div>
          <a
            href="tel:0988123456"
            class="px-5 py-2.5 bg-[#7C3AED] text-white font-black uppercase tracking-wider rounded-xl hover:bg-[#6D28D9] transition-colors shrink-0"
          >
            GỌI HOTLINE NGAY
          </a>
        </div>

        <!-- Back to Home / Shop Buttons -->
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
