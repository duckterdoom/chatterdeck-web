<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import HeroSection from '../components/HeroSection.vue'
import ProductCard from '../components/ProductCard.vue'
import QuestionCard from '../components/QuestionCard.vue'
import { products, levelQuestions, sampleQuestions, testimonials } from '../data/products'

// Interactive Online Card Drawer State
const selectedLevelIndex = ref(0) // 0: Tất cả, 1: Bóc phốt, 2: Thử thách, 3: Thấu hiểu, 4: Kính lọc đỏ
const currentQuestionIndex = ref(0)
const isDrawing = ref(false)
const showRedLens = ref(false) // Toggle simulated red lens for hidden questions

const allQuestions = computed(() => {
  if (selectedLevelIndex.value === 0) {
    return levelQuestions.flatMap(lvl => 
      lvl.questions.map(q => ({ ...q, levelTag: lvl.levelTag, levelName: lvl.name }))
    )
  }
  const currentLvl = levelQuestions[selectedLevelIndex.value - 1]
  return currentLvl.questions.map(q => ({ ...q, levelTag: currentLvl.levelTag, levelName: currentLvl.name }))
})

const activeCard = computed(() => {
  const list = allQuestions.value
  return list[currentQuestionIndex.value % list.length] || list[0]
})

const isSecretQuestion = computed(() => {
  return activeCard.value.levelTag === 'KÍNH LỌC ĐỎ'
})

const drawNextCard = () => {
  isDrawing.value = true
  setTimeout(() => {
    currentQuestionIndex.value = (currentQuestionIndex.value + 1) % allQuestions.value.length
    isDrawing.value = false
    // reset red lens toggle if user drew next card
    if (!isSecretQuestion.value) {
      showRedLens.value = false
    }
  }, 200)
}

const selectLevel = (idx) => {
  selectedLevelIndex.value = idx
  currentQuestionIndex.value = 0
  if (idx === 4) {
    showRedLens.value = false
  }
}

const toggleRedLens = () => {
  showRedLens.value = !showRedLens.value
}

// Newsletter state
const email = ref('')
const subscribed = ref(false)

const handleSubscribe = () => {
  if (email.value.trim()) {
    subscribed.value = true
    email.value = ''
  }
}
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] text-[#1E1B4B]">
    <!-- 1. Hero Section -->
    <HeroSection />

    <!-- 2. Running Marquee Strip -->
    <div class="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#EC4899] text-white py-3 overflow-hidden text-xs font-black uppercase tracking-wider border-y-2 border-[#1E1B4B]">
      <div class="animate-marquee whitespace-nowrap flex items-center">
        <span class="inline-flex items-center gap-5 pr-5">
          <span class="px-2.5 py-0.5 bg-white/20 rounded-full text-[#FEF08A]">🎓 DỰ ÁN CỦA SINH VIÊN MÔN EBU</span>
          <span class="text-amber-300">★</span>
          <span>CHATTERDECK — MỖI LÁ BÀI MỘT CÂU CHUYỆN</span>
          <span class="text-amber-300">★</span>
          <span>RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN</span>
          <span class="text-amber-300">★</span>
          <span>BÓC PHỐT HÀI HƯỚC</span>
          <span class="text-amber-300">★</span>
          <span>THỬ THÁCH BẤT NGỜ</span>
          <span class="text-amber-300">★</span>
          <span>GÓC THẤU HIỂU SÂU SẮC</span>
          <span class="text-amber-300">★</span>
          <span>KÍNH LỌC ĐỎ BÍ MẬT</span>
          <span class="text-amber-300">★</span>
          <span>CHƠI VUI HƠN – HIỂU NHAU HƠN</span>
          <span class="text-amber-300">★</span>
        </span>
        <span class="inline-flex items-center gap-5 pr-5">
          <span class="px-2.5 py-0.5 bg-white/20 rounded-full text-[#FEF08A]">🎓 DỰ ÁN CỦA SINH VIÊN MÔN EBU</span>
          <span class="text-amber-300">★</span>
          <span>CHATTERDECK — MỖI LÁ BÀI MỘT CÂU CHUYỆN</span>
          <span class="text-amber-300">★</span>
          <span>RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN</span>
          <span class="text-amber-300">★</span>
          <span>BÓC PHỐT HÀI HƯỚC</span>
          <span class="text-amber-300">★</span>
          <span>THỬ THÁCH BẤT NGỜ</span>
          <span class="text-amber-300">★</span>
          <span>GÓC THẤU HIỂU SÂU SẮC</span>
          <span class="text-amber-300">★</span>
          <span>KÍNH LỌC ĐỎ BÍ MẬT</span>
          <span class="text-amber-300">★</span>
          <span>CHƠI VUI HƠN – HIỂU NHAU HƠN</span>
          <span class="text-amber-300">★</span>
        </span>
      </div>
    </div>

    <!-- 3. Story Section: "CẢ NHÓM HẸN NHAU ĐI CÀ PHÊ..." (Từ bài viết Facebook thật) -->
    <section id="cau-chuyen" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-purple-100">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        <!-- Left: Real Story Narrative -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-[#7C3AED] text-xs font-black uppercase tracking-wider rounded-full">
            <span>☕</span>
            <span>CÓ AI TỪNG GẶP CẢNH NÀY CHƯA?</span>
          </div>
          
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B] leading-tight">
            BIẾN NHỮNG KHOẢNG LẶNG THÀNH <span class="text-[#7C3AED]">CUỘC TRÒ CHUYỆN ĐÁNG NHỚ.</span>
          </h2>

          <div class="space-y-4 text-base sm:text-lg text-neutral-600 leading-relaxed">
            <p>
              Cả nhóm hẹn nhau đi cà phê sau bao ngày bận rộn. Lúc đầu còn rôm rả kể chuyện công việc, trường lớp, tình yêu... Nhưng rồi sau một lúc, <strong>ai cũng cầm điện thoại</strong>. Người lướt Facebook, người xem TikTok, người ngồi cười trừ vì chẳng biết nói gì tiếp theo...
            </p>
            <p>
              Thật ra không phải vì hết chuyện để kể, mà đôi khi chỉ là <em>thiếu một lý do để bắt đầu câu chuyện mới</em>.
            </p>
            <p class="p-4 bg-purple-50 rounded-2xl border-l-4 border-[#7C3AED] text-purple-900 font-medium">
              💜 <strong>Đó cũng là lý do ChatterDeck ra đời:</strong> Mỗi lá bài là một câu hỏi thú vị, có thể hài hước, bất ngờ hoặc khiến mọi người bật cười vì những câu trả lời không ai ngờ tới. Chỉ cần rút một lá bài thôi, cuộc trò chuyện có khi lại kéo dài thêm cả tiếng!
            </p>
            <p class="text-sm font-semibold text-neutral-500 italic">
              "Vì cuối cùng, thứ làm chúng ta nhớ về một buổi cà phê không phải là ly đồ uống ngon đến đâu, mà là những câu chuyện và tiếng cười đã cùng chia sẻ với nhau."
            </p>
          </div>

          <div class="pt-4 flex items-center gap-4">
            <div class="w-12 h-1 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-full"></div>
            <span class="text-xs font-black uppercase tracking-wider text-[#7C3AED]">
              CHATTERDECK — RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN
            </span>
          </div>
        </div>

        <!-- Right: 4 Core Upgrades Card (Theo bài viết Facebook 2 & 3) -->
        <div class="lg:col-span-5">
          <div class="bg-gradient-to-br from-[#FAF8FF] to-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter space-y-6">
            <div class="flex items-center justify-between border-b border-purple-100 pb-3">
              <span class="text-xs font-black text-[#7C3AED] uppercase tracking-wider">ĐIỂM NỔI BẬT CỦA BỘ BÀI</span>
              <span class="text-base">✨</span>
            </div>

            <div class="space-y-4">
              <!-- Feature 1 -->
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-2xl bg-purple-100 text-[#7C3AED] flex items-center justify-center shrink-0 text-lg shadow-xs">
                  🌷
                </div>
                <div>
                  <h4 class="text-sm font-black text-[#1E1B4B]">Thiết kế nhỏ gọn, dễ mang theo</h4>
                  <p class="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    Chiếc hộp với tông tím lavender, vàng bơ và hồng pastel trendy. Dễ dàng bỏ vào túi để mang đi cà phê, du lịch hay tụ tập cuối tuần.
                  </p>
                </div>
              </div>

              <!-- Feature 2 -->
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-lg shadow-xs">
                  💧
                </div>
                <div>
                  <h4 class="text-sm font-black text-[#1E1B4B]">Chất liệu giấy bọc màng chống nước nhẹ</h4>
                  <p class="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    Hạn chế bám bẩn và chống thấm cơ bản. Đồ uống vô tình đổ ra bàn cũng không còn là nỗi lo như với các loại thẻ giấy thông thường.
                  </p>
                </div>
              </div>

              <!-- Feature 3 -->
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 text-lg shadow-xs">
                  💬
                </div>
                <div>
                  <h4 class="text-sm font-black text-[#1E1B4B]">Câu hỏi chơi lâu dài, nhiều lần</h4>
                  <p class="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    Xoay quanh tình huống đời thường, tình bạn và góc nhìn cá nhân. Mỗi lần gặp gỡ, mỗi người lại có thể đưa ra câu trả lời mới mẻ.
                  </p>
                </div>
              </div>

              <!-- Feature 4 -->
              <div class="flex items-start gap-3.5">
                <div class="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-lg shadow-xs">
                  🔮
                </div>
                <div>
                  <h4 class="text-sm font-black text-[#1E1B4B]">Kính Lọc Đỏ khám phá câu hỏi ẩn</h4>
                  <p class="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    Đi kèm kính lọc màu đặc biệt giúp bạn nhìn thấy những câu hỏi ẩn giấu trên lá bài. Tạo thêm cảm giác tò mò và bất ngờ!
                  </p>
                </div>
              </div>
            </div>

            <div class="pt-4 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-purple-700">
              <span>Đầy đủ phụ kiện trong 1 hộp</span>
              <RouterLink to="/product/chatterdeck-standard" class="underline hover:text-[#7C3AED]">Xem chi tiết hộp bài →</RouterLink>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 4. The 3 Card Categories Section (Bóc Phốt - Thử Thách - Góc Thấu Hiểu & Phụ Kiện) -->
    <section id="chu-de" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-purple-100">
      <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div class="inline-block px-4 py-1.5 bg-purple-100 text-[#7C3AED] text-xs font-black uppercase tracking-wider rounded-full">
          CẤU TRÚC BỘ SẢN PHẨM CHATTERDECK
        </div>
        <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B]">
          3 BỘ BÀI CHỦ ĐỀ CHÍNH & PHỤ KIỆN ĐI KÈM
        </h2>
        <p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
          Được thiết kế toàn diện để khuấy động mọi cuộc vui, từ tiếng cười sảng khoái đến những khoảnh khắc mở lòng thấu hiểu.
        </p>
      </div>

      <!-- 3 Category Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Category 1: Bóc Phốt Hài Hước -->
        <div class="bg-gradient-to-b from-[#FFF1F2] to-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter hover:translate-y-[-4px] transition-all flex flex-col justify-between group">
          <div class="space-y-4">
            <div class="w-full h-56 rounded-2xl overflow-hidden border border-rose-200 shadow-xs mb-3 bg-white">
              <img
                src="/1.png"
                alt="Bộ bài Bóc Phốt Hài Hước"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-wider text-[#E11D48] bg-rose-100 px-3 py-1 rounded-full border border-rose-200">
                CHỦ ĐỀ 01
              </span>
              <span class="text-xs font-extrabold tracking-wide text-rose-500">HỒNG PASTEL</span>
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight text-[#881337]">
              BÓC PHỐT HÀI HƯỚC
            </h3>
            <p class="text-xs font-black uppercase tracking-wider text-rose-400">
              Khuấy động không khí & kỷ niệm khó đỡ
            </p>
            <p class="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-rose-100">
              Các câu hỏi vui nhộn, "lầy lội" để khuấy động không khí và ôn lại những kỷ niệm khó đỡ trong hội bạn: ai bùng hẹn, ai giữ nhiều bí mật nhất, ai quay lại với nyc...
            </p>
          </div>
          
          <div class="mt-6 pt-4 border-t border-rose-100 flex items-center justify-between">
            <span class="text-xs font-bold text-rose-700">45+ lá bài chống nước</span>
            <RouterLink to="/product/boc-phot-hai-huoc" class="text-xs font-black text-[#E11D48] hover:underline">Xem bộ bài →</RouterLink>
          </div>
        </div>

        <!-- Category 2: Thử Thách Nhanh Trí -->
        <div class="bg-gradient-to-b from-[#FEFCE8] to-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter hover:translate-y-[-4px] transition-all flex flex-col justify-between group">
          <div class="space-y-4">
            <div class="w-full h-56 rounded-2xl overflow-hidden border border-amber-200 shadow-xs mb-3 bg-white">
              <img
                src="/2.png"
                alt="Bộ bài Thử Thách Nhanh Trí"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-wider text-[#CA8A04] bg-amber-100 px-3 py-1 rounded-full border border-amber-200">
                CHỦ ĐỀ 02
              </span>
              <span class="text-xs font-extrabold tracking-wide text-amber-600">VÀNG BƠ</span>
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight text-[#78350F]">
              THỬ THÁCH NHANH TRÍ
            </h3>
            <p class="text-xs font-black uppercase tracking-wider text-amber-500">
              Phản ứng nhanh nhạy & hoạt ngôn
            </p>
            <p class="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-amber-100">
              Các tình huống bất ngờ đòi hỏi sự phản ứng nhanh nhạy và hoạt ngôn. Tạm cất điện thoại để tạo nên những trận cười sảng khoái và tương tác trực tiếp.
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between">
            <span class="text-xs font-bold text-amber-700">45+ tình huống bất ngờ</span>
            <RouterLink to="/product/thu-thach-nhanh-tri" class="text-xs font-black text-[#CA8A04] hover:underline">Xem bộ bài →</RouterLink>
          </div>
        </div>

        <!-- Category 3: Góc Thấu Hiểu -->
        <div class="bg-gradient-to-b from-[#F5F3FF] to-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-8 shadow-chatter hover:translate-y-[-4px] transition-all flex flex-col justify-between group">
          <div class="space-y-4">
            <div class="w-full h-56 rounded-2xl overflow-hidden border border-purple-200 shadow-xs mb-3 bg-white">
              <img
                src="/3.png"
                alt="Bộ bài Góc Thấu Hiểu"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-wider text-[#7C3AED] bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                CHỦ ĐỀ 03
              </span>
              <span class="text-xs font-extrabold tracking-wide text-purple-600">TÍM LAVENDER</span>
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight text-[#4C1D95]">
              GÓC THẤU HIỂU
            </h3>
            <p class="text-xs font-black uppercase tracking-wider text-purple-400">
              Chia sẻ tâm tư & góc khuất
            </p>
            <p class="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-purple-100">
              Các câu hỏi sâu lắng giúp mọi người chia sẻ nhiều hơn về tâm tư, góc khuất và hiểu nhau hơn: nhìn lại 5 năm qua, điều khiến bạn hạnh phúc và sự gắn kết chân thành.
            </p>
          </div>

          <div class="mt-6 pt-4 border-t border-purple-100 flex items-center justify-between">
            <span class="text-xs font-bold text-purple-700">45+ câu hỏi lắng đọng</span>
            <RouterLink to="/product/goc-thau-hieu" class="text-xs font-black text-[#7C3AED] hover:underline">Xem bộ bài →</RouterLink>
          </div>
        </div>

      </div>

      <!-- Item 4: Accessories Banner (Kính lọc màu đặc biệt & Sách hướng dẫn) -->
      <div class="mt-12 bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#DC2626] border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-chatter">
        <div class="flex-1 space-y-3 text-center lg:text-left">
          <span class="bg-white/20 text-white px-3.5 py-1 text-xs font-black uppercase tracking-wider rounded-full backdrop-blur-xs inline-flex items-center gap-1.5">
            <span>🔮</span> MỤC 4: PHỤ KIỆN ĐI KÈM
          </span>
          <h3 class="text-2xl sm:text-3xl font-black tracking-tight">
            SÁCH HƯỚNG DẪN & KÍNH LỌC MÀU ĐẶC BIỆT
          </h3>
          <p class="text-purple-100 text-sm sm:text-base leading-relaxed">
            Đi kèm kính lọc màu quang học dùng để soi các câu hỏi ẩn được giấu kín ở mặt sau lá bài. Đưa kính lên – Mở lời thật lòng. Rút thẻ • Soi kính • Chia sẻ!
          </p>
          <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-bold text-purple-200">
            <span>✓ Kính lọc quang học giải mã câu hỏi ẩn</span>
            <span>✓ Sách luật chơi chi tiết & mẹo dẫn chuyện</span>
            <span>✓ Tương thích mọi phiên bản</span>
          </div>
        </div>

        <div class="shrink-0 flex flex-col sm:flex-row items-center gap-4">
          <div class="w-36 h-36 rounded-2xl overflow-hidden border-2 border-white/50 shadow-md bg-white">
            <img src="/4.png" alt="Phụ kiện kính lọc màu và sách hướng dẫn" class="w-full h-full object-cover" />
          </div>
          <RouterLink
            to="/product/phu-kien-kinh-loc"
            class="px-6 py-4 bg-white text-[#7C3AED] hover:bg-[#1E1B4B] hover:text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <span>XEM PHỤ KIỆN →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 5. Interactive "RÚT BÀI TRỰC TUYẾN & SOI KÍNH ĐỎ" Feature -->
    <section id="rut-bai" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F5F3FF] to-[#FAF8FF] border-b border-purple-100">
      <div class="max-w-4xl mx-auto space-y-10">
        
        <div class="text-center space-y-3">
          <div class="inline-block px-4 py-1.5 bg-[#7C3AED] text-white text-xs font-black uppercase tracking-wider rounded-full shadow-sm">
            TRẢI NGHIỆM TRỰC TIẾP ONLINE
          </div>
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B]">
            RÚT LÁ BÀI CỦA BẠN
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto">
            Chọn chủ đề bạn muốn trải nghiệm, hoặc thử tính năng soi câu hỏi ẩn qua <strong>Kính Lọc Đỏ</strong> ngay trên màn hình!
          </p>
        </div>

        <!-- Category Selector Tabs -->
        <div class="flex flex-wrap items-center justify-center gap-2">
          <button
            @click="selectLevel(0)"
            class="px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl border-2 border-[#1E1B4B] transition-all cursor-pointer"
            :class="selectedLevelIndex === 0 ? 'bg-[#7C3AED] text-white shadow-chatter' : 'bg-white text-[#1E1B4B] hover:bg-purple-50'"
          >
            TẤT CẢ CÂU HỎI
          </button>
          <button
            @click="selectLevel(1)"
            class="px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl border-2 border-[#1E1B4B] transition-all cursor-pointer"
            :class="selectedLevelIndex === 1 ? 'bg-[#F43F5E] text-white shadow-chatter' : 'bg-white text-[#1E1B4B] hover:bg-rose-50'"
          >
            🔥 BÓC PHỐT
          </button>
          <button
            @click="selectLevel(2)"
            class="px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl border-2 border-[#1E1B4B] transition-all cursor-pointer"
            :class="selectedLevelIndex === 2 ? 'bg-[#CA8A04] text-white shadow-chatter' : 'bg-white text-[#1E1B4B] hover:bg-amber-50'"
          >
            ⚡ THỬ THÁCH
          </button>
          <button
            @click="selectLevel(3)"
            class="px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl border-2 border-[#1E1B4B] transition-all cursor-pointer"
            :class="selectedLevelIndex === 3 ? 'bg-[#7C3AED] text-white shadow-chatter' : 'bg-white text-[#1E1B4B] hover:bg-purple-50'"
          >
            💜 GÓC THẤU HIỂU
          </button>
          <button
            @click="selectLevel(4)"
            class="px-4 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl border-2 border-[#1E1B4B] transition-all cursor-pointer"
            :class="selectedLevelIndex === 4 ? 'bg-[#DC2626] text-white shadow-chatter' : 'bg-white text-[#DC2626] border-[#DC2626] hover:bg-red-50'"
          >
            🔮 KÍNH LỌC ĐỎ (ẨN)
          </button>
        </div>

        <!-- The Interactive Card Stage -->
        <div class="flex justify-center">
          <div 
            class="w-full max-w-xl bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 shadow-chatter transition-all duration-300 min-h-[340px] sm:min-h-[380px] flex flex-col justify-between relative overflow-hidden"
            :class="{ 'opacity-50 scale-98': isDrawing }"
          >
            
            <!-- Red Lens Simulated Overlay (When user activates red lens on hidden questions) -->
            <div 
              v-if="isSecretQuestion && showRedLens"
              class="absolute inset-0 bg-red-600/30 backdrop-blur-[0.5px] z-20 pointer-events-none transition-all duration-300 border-4 border-red-500 rounded-3xl"
            >
              <div class="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md animate-pulse">
                🔍 ĐANG SOI KÍNH LỌC ĐỎ
              </div>
            </div>

            <!-- Card Header -->
            <div class="flex items-center justify-between border-b border-purple-100 pb-4 relative z-10">
              <span class="text-xs font-black uppercase tracking-wider text-[#7C3AED] bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
                {{ activeCard.levelTag }}
              </span>
              <span class="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">
                CHATTERDECK
              </span>
            </div>

            <!-- Card Question Body -->
            <div class="my-auto py-6 relative z-10">
              <span class="text-4xl font-serif text-purple-400 leading-none block mb-2">“</span>
              
              <!-- Normal Question or Hidden Question -->
              <div v-if="!isSecretQuestion">
                <h3 class="text-2xl sm:text-3xl font-black text-[#1E1B4B] leading-snug tracking-tight">
                  {{ activeCard.q }}
                </h3>
                <p class="text-xs sm:text-sm text-neutral-500 mt-4 italic font-medium">
                  💡 {{ activeCard.hint }}
                </p>
              </div>

              <!-- Hidden Question with Red Filter reveal mechanic -->
              <div v-else class="space-y-4">
                <div 
                  class="p-6 rounded-2xl border-2 transition-all duration-300 relative text-center"
                  :class="showRedLens 
                    ? 'bg-red-50 border-red-500 text-red-950 font-black text-xl sm:text-2xl' 
                    : 'bg-neutral-100 border-dashed border-red-300 text-neutral-400 select-none'"
                >
                  <p v-if="showRedLens" class="leading-snug">
                    "{{ activeCard.q }}"
                  </p>
                  <div v-else class="py-4 space-y-2">
                    <div class="text-2xl">🔒</div>
                    <div class="text-sm font-bold text-neutral-500">
                      Câu hỏi bí mật đang được ẩn giấu!
                    </div>
                    <div class="text-xs text-neutral-400">
                      Hãy bấm nút "Đưa Kính Lọc Đỏ Lên Soi" bên dưới để giải mã.
                    </div>
                  </div>
                </div>

                <div class="text-center">
                  <button
                    @click="toggleRedLens"
                    class="px-5 py-2.5 text-xs font-black uppercase tracking-wider rounded-full border-2 transition-all cursor-pointer inline-flex items-center gap-2"
                    :class="showRedLens 
                      ? 'bg-red-600 text-white border-red-700 shadow-sm' 
                      : 'bg-red-100 text-red-700 border-red-300 hover:bg-red-200'"
                  >
                    <span>{{ showRedLens ? '✕ BỎ KÍNH LỌC XUỐNG' : '🔴 ĐƯA KÍNH LỌC ĐỎ LÊN SOI' }}</span>
                  </button>
                </div>
              </div>

            </div>

            <!-- Card Footer -->
            <div class="pt-4 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-neutral-400 relative z-10">
              <span class="text-purple-600">Rút một lá, mở ngàn câu chuyện</span>
              <span class="text-[#1E1B4B] font-black tabular-nums">THẺ #{{ currentQuestionIndex + 1 }}</span>
            </div>
          </div>
        </div>

        <!-- Draw Button Action -->
        <div class="text-center pt-2">
          <button
            @click="drawNextCard"
            class="px-10 py-4 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl border-2 border-[#1E1B4B] shadow-chatter hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-150 cursor-pointer inline-flex items-center gap-3"
          >
            <span>RÚT LÁ BÀI TIẾP THEO ↺</span>
          </button>
        </div>

      </div>
    </section>

    <!-- 6. Featured Products Section -->
    <section class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-purple-100">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span class="text-xs font-black uppercase tracking-wider text-[#7C3AED]">
            CỬA HÀNG CHÍNH HÃNG
          </span>
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B] mt-1">
            CÁC PHIÊN BẢN CHATTERDECK
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2">
            Mỗi phiên bản được thiết kế cho những đối tượng và dịp tụ tập khác nhau.
          </p>
        </div>

        <RouterLink
          to="/shop"
          class="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#7C3AED] hover:underline transition-colors"
        >
          <span>XEM TẤT CẢ SẢN PHẨM →</span>
        </RouterLink>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Collector Combo Special Box -->
      <div class="mt-16 bg-gradient-to-r from-[#1E1B4B] via-[#2E1065] to-[#4C1D95] border-2 border-[#1E1B4B] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-chatter flex flex-col lg:flex-row items-center justify-between gap-8">
        <div class="space-y-4 max-w-xl text-center lg:text-left">
          <span class="inline-block px-3 py-1 bg-amber-400 text-[#1E1B4B] text-xs font-black uppercase tracking-wider rounded-full">
            TIẾT KIỆM 25% HÔM NAY
          </span>
          <h3 class="text-3xl sm:text-4xl font-black tracking-tight">
            CHATTERDECK - COMBO TỤ TẬP BẠN BÈ FULL BOX
          </h3>
          <p class="text-purple-200 text-sm sm:text-base leading-relaxed">
            Trọn bộ trải nghiệm "đỉnh" cho những buổi tụ tập sôi động cùng hội bạn: Đầy đủ 3 bộ bài chủ đề chính, Kính lọc màu đặc biệt soi câu hỏi ẩn và Sách hướng dẫn chi tiết!
          </p>
          <div class="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wide text-purple-200 justify-center lg:justify-start">
            <span>✓ Đầy đủ 3 bộ bài chủ đề</span>
            <span>✓ Kính lọc màu đặc biệt</span>
            <span>✓ Sách hướng dẫn chi tiết</span>
            <span>✓ Miễn phí giao hàng</span>
          </div>

          <div class="pt-2">
            <RouterLink
              to="/product/combo-ban-be"
              class="inline-block px-8 py-4 bg-amber-400 hover:bg-white text-[#1E1B4B] font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-chatter transition-all"
            >
              SỞ HỮU COMBO 350.000₫ →
            </RouterLink>
          </div>
        </div>
        
        <div class="w-full sm:w-80 h-72 rounded-2xl overflow-hidden border-2 border-white/40 shadow-xl shrink-0 bg-white group">
          <img
            src="/7.png"
            alt="Combo Tụ Tập Bạn Bè Full Box ChatterDeck"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    </section>

    <!-- 7. Sample Interactive 3-Card Carousel -->
    <section class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-purple-100">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-xs font-black uppercase tracking-wider text-[#7C3AED]">
          MẪU THẺ THỰC TẾ
        </span>
        <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B]">
          CHẠM ĐỂ LẬT MỞ CÂU HỎI
        </h2>
        <p class="text-neutral-600 text-sm sm:text-base">
          Mỗi thẻ bài được thiết kế 2 mặt tinh tế: Mặt trước là câu hỏi, mặt sau là lời gợi ý và thông điệp kết nối.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <QuestionCard
          v-for="item in sampleQuestions"
          :key="item.id"
          :item="item"
        />
      </div>
    </section>

    <!-- 8. Testimonials Section -->
    <section class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-purple-100">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-xs font-black uppercase tracking-wider text-[#7C3AED]">
          ĐÁNH GIÁ TỪ NGƯỜI CHƠI
        </span>
        <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B]">
          NHỮNG KHOẢNH KHẮC ĐÁNG NHỚ
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="review in testimonials"
          :key="review.id"
          class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 shadow-chatter flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-black uppercase tracking-wider bg-purple-100 text-[#7C3AED] px-3 py-1 rounded-full">
                {{ review.tag }}
              </span>
              <span class="text-amber-400 font-bold">★★★★★</span>
            </div>
            <p class="text-sm sm:text-base text-neutral-700 leading-relaxed font-medium">
              "{{ review.content }}"
            </p>
          </div>

          <div class="pt-4 border-t border-purple-100 flex items-center justify-between text-xs">
            <div>
              <div class="font-black text-[#1E1B4B]">{{ review.author }}</div>
              <div class="text-purple-600 font-semibold text-[11px]">{{ review.role }}</div>
            </div>
            <span class="text-[#7C3AED] font-black">✓ ĐÃ MUA HÀNG</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Newsletter Section -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-[#FDFCFE] text-[#1E1B4B]">
      <div class="max-w-3xl mx-auto text-center space-y-6 border-2 border-[#1E1B4B] p-8 sm:p-12 rounded-3xl shadow-chatter bg-gradient-to-b from-[#F5F3FF] to-white">
        <span class="inline-block px-4 py-1.5 bg-[#7C3AED] text-white text-xs font-black uppercase tracking-wider rounded-full shadow-xs">
          KẾT NỐI CÙNG CHATTERDECK
        </span>
        <h2 class="text-3xl sm:text-4xl font-black tracking-tight">
          NHẬN MỘT CÂU HỎI THÚ VỊ MỖI TUẦN
        </h2>
        <p class="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto">
          Không spam tin nhắn quảng cáo. Chỉ có những chủ đề vui nhộn và gợi ý trò chuyện cho buổi hẹn cà phê cuối tuần của bạn.
        </p>

        <form @submit.prevent="handleSubscribe" class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <input
            v-model="email"
            type="email"
            required
            placeholder="Nhập email của bạn..."
            class="w-full px-4 py-3.5 bg-white border-2 border-[#1E1B4B] rounded-2xl text-sm font-medium focus:outline-hidden focus:border-[#7C3AED] placeholder:text-neutral-400"
          />
          <button
            type="submit"
            class="w-full sm:w-auto px-6 py-3.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs uppercase tracking-wider rounded-2xl transition-colors shrink-0 cursor-pointer shadow-sm"
          >
            ĐĂNG KÝ
          </button>
        </form>

        <div v-if="subscribed" class="text-xs font-black uppercase tracking-wider text-[#7C3AED]">
          ✓ Cảm ơn bạn! Hãy kiểm tra hộp thư để nhận câu hỏi đầu tiên nhé!
        </div>
      </div>
    </section>

  </div>
</template>
