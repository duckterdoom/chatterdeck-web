<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import HeroSection from '../components/HeroSection.vue'
import ProductCard from '../components/ProductCard.vue'
import QuestionCard from '../components/QuestionCard.vue'
import { products, levelQuestions, sampleQuestions, testimonials } from '../data/products'

// Interactive Online Card Drawer State
const selectedLevelIndex = ref(0) // 0: All, 1: Level 1, 2: Level 2, 3: Level 3, 4: Final Card
const currentQuestionIndex = ref(0)
const isDrawing = ref(false)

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

const drawNextCard = () => {
  isDrawing.value = true
  setTimeout(() => {
    currentQuestionIndex.value = (currentQuestionIndex.value + 1) % allQuestions.value.length
    isDrawing.value = false
  }, 200)
}

const selectLevel = (idx) => {
  selectedLevelIndex.value = idx
  currentQuestionIndex.value = 0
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
  <div class="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
    <!-- 1. Hero Section -->
    <HeroSection />

    <!-- 2. WNRS Running Marquee Strip -->
    <div class="bg-black text-white py-3 overflow-hidden text-xs font-black uppercase tracking-widest border-y-2 border-black">
      <div class="animate-marquee whitespace-nowrap flex items-center gap-8">
        <span class="inline-flex items-center gap-4">
          <span class="text-[#C8102E]">★</span>
          <span>WE'RE NOT REALLY STRANGERS</span>
          <span class="text-[#C8102E]">★</span>
          <span>HOW ARE YOU, REALLY?</span>
          <span class="text-[#C8102E]">★</span>
          <span>STOP WAITING FOR THE RIGHT TIME</span>
          <span class="text-[#C8102E]">★</span>
          <span>LEVEL 1: PERCEPTION</span>
          <span class="text-[#C8102E]">★</span>
          <span>LEVEL 2: CONNECTION</span>
          <span class="text-[#C8102E]">★</span>
          <span>LEVEL 3: REFLECTION</span>
          <span class="text-[#C8102E]">★</span>
        </span>
        <span class="inline-flex items-center gap-4">
          <span class="text-[#C8102E]">★</span>
          <span>WE'RE NOT REALLY STRANGERS</span>
          <span class="text-[#C8102E]">★</span>
          <span>HOW ARE YOU, REALLY?</span>
          <span class="text-[#C8102E]">★</span>
          <span>STOP WAITING FOR THE RIGHT TIME</span>
          <span class="text-[#C8102E]">★</span>
          <span>LEVEL 1: PERCEPTION</span>
          <span class="text-[#C8102E]">★</span>
          <span>LEVEL 2: CONNECTION</span>
          <span class="text-[#C8102E]">★</span>
          <span>LEVEL 3: REFLECTION</span>
          <span class="text-[#C8102E]">★</span>
        </span>
      </div>
    </div>

    <!-- 3. The 3 Levels of WNRS Connection Section -->
    <section id="levels" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-black/10">
      <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <div class="inline-block px-3 py-1 bg-black text-white text-[11px] font-black uppercase tracking-widest rounded-xs">
          TRIẾT LÝ KẾT NỐI
        </div>
        <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
          HÀNH TRÌNH 3 CẤP ĐỘ CẢM XÚC
        </h2>
        <p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
          Được thiết kế dựa trên các nghiên cứu tâm lý về sự gắn kết con người. Mỗi cấp độ là một nấc thang giúp chúng ta gỡ bỏ sự phòng thủ để bước vào thế giới của nhau.
        </p>
      </div>

      <!-- 3 Levels Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Level 1 -->
        <div class="bg-white border-2 border-black rounded-lg p-8 shadow-wnrs hover:translate-y-[-4px] transition-all flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-widest text-[#C8102E] bg-red-50 border border-red-200 px-2.5 py-1 rounded-xs">
                LEVEL 01
              </span>
              <span class="text-xs font-mono font-bold text-neutral-400">PERCEPTION</span>
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight text-black">
              CẢM NHẬN
            </h3>
            <p class="text-xs font-black uppercase tracking-wider text-neutral-400">
              Trực giác & Ấn tượng ban đầu
            </p>
            <p class="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-black/10">
              Khám phá xem đối phương cảm nhận thế nào về bạn và bạn đang thể hiện hình ảnh gì ra bên ngoài. Một cách thú vị để phá vỡ lớp băng ngượng ngùng.
            </p>
          </div>
          
          <div class="mt-8 pt-4 border-t border-black/10 text-xs font-mono italic text-neutral-500">
            "Bạn nghĩ tôi thường chi tiền phung phí vào điều gì nhất?"
          </div>
        </div>

        <!-- Level 2 -->
        <div class="bg-white border-2 border-black rounded-lg p-8 shadow-wnrs hover:translate-y-[-4px] transition-all flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-widest text-[#C8102E] bg-red-50 border border-red-200 px-2.5 py-1 rounded-xs">
                LEVEL 02
              </span>
              <span class="text-xs font-mono font-bold text-neutral-400">CONNECTION</span>
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight text-black">
              KẾT NỐI
            </h3>
            <p class="text-xs font-black uppercase tracking-wider text-neutral-400">
              Đào sâu cảm xúc & Tổn thương
            </p>
            <p class="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-black/10">
              Bước qua những câu hỏi xã giao về công việc, thời tiết. Đây là nơi bạn và đối phương can đảm bộc lộ những nỗi sợ, ước mơ và điều bạn trăn trở.
            </p>
          </div>

          <div class="mt-8 pt-4 border-t border-black/10 text-xs font-mono italic text-neutral-500">
            "Điều gì bạn đang lo nghĩ quá mức (overthinking) dạo gần đây?"
          </div>
        </div>

        <!-- Level 3 -->
        <div class="bg-white border-2 border-black rounded-lg p-8 shadow-wnrs hover:translate-y-[-4px] transition-all flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-widest text-[#C8102E] bg-red-50 border border-red-200 px-2.5 py-1 rounded-xs">
                LEVEL 03
              </span>
              <span class="text-xs font-mono font-bold text-neutral-400">REFLECTION</span>
            </div>
            <h3 class="text-2xl font-black uppercase tracking-tight text-black">
              SOI CHIẾU
            </h3>
            <p class="text-xs font-black uppercase tracking-wider text-neutral-400">
              Nhìn nhận & Đúc kết sau đối thoại
            </p>
            <p class="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-black/10">
              Sau khi đã mở lòng, chúng ta nhận ra điều gì về bản thân và về nhau? Sự thấu hiểu trọn vẹn giúp hai con người gắn kết bền chặt hơn bao giờ hết.
            </p>
          </div>

          <div class="mt-8 pt-4 border-t border-black/10 text-xs font-mono italic text-neutral-500">
            "Tôi đã vô tình dạy cho bạn điều gì về chính bạn hôm nay?"
          </div>
        </div>

      </div>

      <!-- Final Card Banner -->
      <div class="mt-12 bg-[#C8102E] border-2 border-black rounded-lg p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-wnrs">
        <div class="space-y-2 text-center sm:text-left">
          <span class="bg-black text-white px-2.5 py-0.5 text-[10px] font-black uppercase tracking-widest rounded-xs">
            LÁ BÀI CUỐI CÙNG (FINAL CARD)
          </span>
          <h3 class="text-xl sm:text-2xl font-black uppercase tracking-tight">
            "VIẾT MỘT LỜI NHẮN GỬI CHÂN THÀNH VÀ CHỈ MỞ KHI VỀ NHÀ"
          </h3>
          <p class="text-white/90 text-xs sm:text-sm">
            Nghi thức khép lại buổi gặp gỡ để lại dư âm sâu sắc nhất của bộ bài We're Not Really Strangers.
          </p>
        </div>

        <RouterLink
          to="/product/original"
          class="shrink-0 px-6 py-3.5 bg-white text-black hover:bg-black hover:text-white font-black text-xs uppercase tracking-widest rounded-xs transition-colors shadow-sm"
        >
          SỞ HỮU BỘ BÀI →
        </RouterLink>
      </div>
    </section>

    <!-- 4. Interactive "RÚT BÀI ONLINE" Feature (Authentic WNRS Play Online) -->
    <section id="rut-bai" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-neutral-100 border-b border-black/10">
      <div class="max-w-4xl mx-auto space-y-10">
        
        <div class="text-center space-y-3">
          <div class="inline-block px-3 py-1 bg-[#C8102E] text-white text-[11px] font-black uppercase tracking-widest rounded-xs">
            TRẢI NGHIỆM TRỰC TIẾP
          </div>
          <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
            RÚT BÀI TRỰC TUYẾN
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base">
            Chọn cấp độ bạn muốn trải nghiệm và nhấn nút để rút một câu hỏi ngẫu nhiên ngay lúc này.
          </p>
        </div>

        <!-- Level Selector Tabs -->
        <div class="flex flex-wrap items-center justify-center gap-2">
          <button
            @click="selectLevel(0)"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xs border-2 border-black transition-all cursor-pointer"
            :class="selectedLevelIndex === 0 ? 'bg-black text-white shadow-wnrs' : 'bg-white text-black hover:bg-neutral-50'"
          >
            TẤT CẢ CÂU HỎI
          </button>
          <button
            @click="selectLevel(1)"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xs border-2 border-black transition-all cursor-pointer"
            :class="selectedLevelIndex === 1 ? 'bg-black text-white shadow-wnrs' : 'bg-white text-black hover:bg-neutral-50'"
          >
            LEVEL 1: CẢM NHẬN
          </button>
          <button
            @click="selectLevel(2)"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xs border-2 border-black transition-all cursor-pointer"
            :class="selectedLevelIndex === 2 ? 'bg-black text-white shadow-wnrs' : 'bg-white text-black hover:bg-neutral-50'"
          >
            LEVEL 2: KẾT NỐI
          </button>
          <button
            @click="selectLevel(3)"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xs border-2 border-black transition-all cursor-pointer"
            :class="selectedLevelIndex === 3 ? 'bg-black text-white shadow-wnrs' : 'bg-white text-black hover:bg-neutral-50'"
          >
            LEVEL 3: SOI CHIẾU
          </button>
          <button
            @click="selectLevel(4)"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xs border-2 border-black transition-all cursor-pointer"
            :class="selectedLevelIndex === 4 ? 'bg-[#C8102E] text-white border-[#C8102E] shadow-wnrs' : 'bg-white text-black hover:bg-neutral-50'"
          >
            FINAL CARD
          </button>
        </div>

        <!-- The Interactive WNRS Card Stage -->
        <div class="flex justify-center">
          <div 
            class="w-full max-w-xl bg-white border-2 border-black rounded-xl p-8 sm:p-12 shadow-wnrs transition-all duration-300 min-h-[320px] sm:min-h-[360px] flex flex-col justify-between"
            :class="{ 'opacity-50 scale-98': isDrawing }"
          >
            <!-- Card Header -->
            <div class="flex items-center justify-between border-b border-black/10 pb-4">
              <span class="text-xs font-black uppercase tracking-widest text-[#C8102E] bg-red-50 border border-red-200 px-3 py-1 rounded-xs">
                {{ activeCard.levelTag }}
              </span>
              <span class="text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase">
                CHATTERDECK
              </span>
            </div>

            <!-- Card Question Body -->
            <div class="my-auto py-6">
              <span class="text-4xl font-serif text-[#C8102E] leading-none block mb-2">“</span>
              <h3 class="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black leading-snug">
                {{ activeCard.q }}
              </h3>
              <p class="text-xs sm:text-sm text-neutral-500 mt-4 italic font-medium">
                💡 {{ activeCard.hint }}
              </p>
            </div>

            <!-- Card Footer -->
            <div class="pt-4 border-t border-black/10 flex items-center justify-between text-xs font-black uppercase tracking-wider text-neutral-400">
              <span>WARNING: FEELINGS MAY ARISE</span>
              <span class="text-black font-mono">THẺ #{{ currentQuestionIndex + 1 }}</span>
            </div>
          </div>
        </div>

        <!-- Draw Button Action -->
        <div class="text-center pt-2">
          <button
            @click="drawNextCard"
            class="px-10 py-4 bg-[#C8102E] hover:bg-black text-white font-black text-xs sm:text-sm uppercase tracking-widest rounded-xs border-2 border-black shadow-wnrs transition-all duration-150 cursor-pointer inline-flex items-center gap-3"
          >
            <span>RÚT LÁ BÀI TIẾP THEO ↺</span>
          </button>
        </div>

      </div>
    </section>

    <!-- 5. Featured Products Section -->
    <section class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-black/10">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span class="text-xs font-black uppercase tracking-widest text-[#C8102E]">
            CỬA HÀNG CHÍNH HÃNG
          </span>
          <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black mt-1">
            CÁC PHIÊN BẢN CHATTERDECK
          </h2>
          <p class="text-neutral-600 text-sm sm:text-base mt-2">
            Mỗi phiên bản được thiết kế cho những đối tượng và khoảnh khắc kết nối khác nhau.
          </p>
        </div>

        <RouterLink
          to="/shop"
          class="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-black hover:text-[#C8102E] transition-colors"
        >
          <span>XEM TẤT CẢ SẢN PHẨM →</span>
        </RouterLink>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard
          v-for="product in products.slice(0, 3)"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Collector Combo Special Box -->
      <div class="mt-16 bg-black border-2 border-black rounded-lg p-8 sm:p-12 text-white relative overflow-hidden shadow-wnrs flex flex-col lg:flex-row items-center justify-between gap-8">
        <div class="space-y-4 max-w-2xl text-center lg:text-left">
          <span class="inline-block px-3 py-1 bg-[#C8102E] text-white text-xs font-black uppercase tracking-widest rounded-xs">
            TIẾT KIỆM 30% HÔM NAY
          </span>
          <h3 class="text-3xl sm:text-4xl font-black uppercase tracking-tight">
            CHATTERDECK ULTIMATE COLLECTOR BOX
          </h3>
          <p class="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Sở hữu toàn bộ 184 câu hỏi từ làm quen, hẹn hò cà phê, kết nối sâu sắc đến lãng mạn cặp đôi trong hộp Collector mạ nhung đen tuyền.
          </p>
          <div class="flex items-center gap-4 text-xs font-mono uppercase text-neutral-300 justify-center lg:justify-start">
            <span>✓ Miễn phí ship</span>
            <span>✓ Tặng sticker WNRS</span>
            <span>✓ Hộp cứng sưu tầm</span>
          </div>
        </div>
        
        <div class="flex flex-col sm:flex-row items-center gap-4 shrink-0">
          <RouterLink
            to="/product/bundle"
            class="px-8 py-4 bg-[#C8102E] hover:bg-white hover:text-black text-white font-black text-xs sm:text-sm uppercase tracking-widest rounded-xs shadow-wnrs transition-all"
          >
            SỞ HỮU COMBO 799.000₫ →
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 6. Brand Story & Manifesto (Inspired by WNRS Candid Notes) -->
    <section id="cau-chuyen" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-black/10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        <!-- Left: Story Narrative with Editorial WNRS Typography -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-block text-xs font-black tracking-widest text-[#C8102E] uppercase">
            .TÔN CHỈ THƯƠNG HIỆU
          </div>
          
          <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black leading-tight">
            VÌ SAO CHÚNG TA KHÔNG HỀ XA LẠ?
          </h2>

          <div class="space-y-4 text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
            <p>
              Tất cả bắt đầu vào một buổi chiều thứ Bảy tại một quán cà phê quen thuộc. Bốn người bạn thân lâu ngày gặp lại nhau, nhưng chỉ sau 10 phút hỏi thăm xã giao, cả bàn chìm vào một <strong>khoảng lặng ngượng ngùng</strong>. Từng người một vô thức rút điện thoại ra, bắt đầu lướt màn hình trong vô định.
            </p>
            <p>
              Chúng mình nhận ra: <em>Chúng ta kết nối với cả thế giới qua internet, nhưng lại đang dần mất đi sự kết nối sâu sắc với những người ngồi ngay trước mặt mình.</em>
            </p>
            <p>
              Lấy cảm hứng từ phong trào <strong>We're Not Really Strangers</strong> trên toàn thế giới, <strong>ChatterDeck</strong> không chỉ là một bộ bài. Nó là chiếc "cớ" hoàn hảo để bạn mở lời, là công cụ phá vỡ lớp vỏ bọc an toàn, giúp chúng ta ngồi lại và nhận ra: <strong>"Hóa ra chúng ta có nhiều điểm tương đồng và tổn thương giống nhau hơn mình tưởng."</strong>
            </p>
          </div>

          <div class="pt-4 flex items-center gap-4">
            <div class="w-12 h-1 bg-[#C8102E]"></div>
            <span class="text-xs font-black uppercase tracking-widest text-black">
              CHATTERDECK VIETNAM — FOR MEANINGFUL CONNECTIONS
            </span>
          </div>
        </div>

        <!-- Right: Manifesto Poster Graphic with Red WNRS Sticker -->
        <div class="lg:col-span-5 flex justify-center">
          <div class="relative w-full max-w-md bg-white border-2 border-black rounded-lg p-8 sm:p-10 shadow-wnrs space-y-6">
            
            <div class="flex items-center justify-between text-xs font-mono text-neutral-400 uppercase">
              <span>MANIFESTO</span>
              <span>ISSUE #01</span>
            </div>

            <!-- Iconic WNRS Statements -->
            <div class="space-y-4">
              <div class="inline-block bg-[#C8102E] text-white px-3 py-1 text-xs font-black uppercase tracking-widest rounded-xs">
                STOP WAITING FOR THE RIGHT TIME
              </div>
              <p class="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black leading-tight">
                Khoảng lặng sẽ không còn đáng sợ khi ta trao nhau một câu hỏi chân thành.
              </p>
            </div>

            <div class="pt-6 border-t border-black/10 space-y-3">
              <p class="text-xs font-mono text-neutral-500 uppercase leading-relaxed">
                Được sáng lập bởi nhóm sinh viên với mong muốn mang lại những cuộc trò chuyện thật giữa kỷ nguyên số.
              </p>
              <div class="flex items-center justify-between text-xs font-black uppercase tracking-widest text-neutral-900 pt-2">
                <span>CHATTERDECK TEAM</span>
                <span class="text-[#C8102E]">SÀI GÒN, VIỆT NAM</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- 7. Sample Interactive 3-Card Carousel -->
    <section class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-black/10">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-xs font-black uppercase tracking-widest text-[#C8102E]">
          MẪU THẺ THỰC TẾ
        </span>
        <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
          CHẠM ĐỂ LẬT MỞ CÂU HỎI
        </h2>
        <p class="text-neutral-600 text-sm sm:text-base">
          Mỗi thẻ bài được thiết kế 2 mặt: Mặt trước đặt câu hỏi, mặt sau gợi ý cách lắng nghe và thấu hiểu.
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
    <section class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-black/10">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-xs font-black uppercase tracking-widest text-[#C8102E]">
          ĐÁNH GIÁ TỪ NGƯỜI CHƠI
        </span>
        <h2 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
          NHỮNG KHOẢNH KHẮC MỞ LÒNG
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="review in testimonials"
          :key="review.id"
          class="bg-white border-2 border-black rounded-lg p-8 shadow-wnrs flex flex-col justify-between space-y-6"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-[10px] font-black uppercase tracking-widest bg-neutral-100 text-black px-2 py-0.5 rounded-xs border border-black/10">
                {{ review.tag }}
              </span>
              <span class="text-[#C8102E] font-bold">★★★★★</span>
            </div>
            <p class="text-sm sm:text-base text-neutral-800 leading-relaxed font-medium">
              "{{ review.content }}"
            </p>
          </div>

          <div class="pt-4 border-t border-black/10 flex items-center justify-between text-xs">
            <div>
              <div class="font-black uppercase tracking-tight text-black">{{ review.author }}</div>
              <div class="text-neutral-500 font-mono text-[11px]">{{ review.role }}</div>
            </div>
            <span class="text-[#C8102E] font-black">VERIFIED</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. Newsletter Section (WNRS Get Emotional With Us) -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-white text-black">
      <div class="max-w-3xl mx-auto text-center space-y-6 border-2 border-black p-8 sm:p-12 rounded-lg shadow-wnrs bg-neutral-50">
        <span class="inline-block px-3 py-1 bg-[#C8102E] text-white text-xs font-black uppercase tracking-widest rounded-xs">
          GET EMOTIONAL WITH US
        </span>
        <h2 class="text-3xl sm:text-4xl font-black uppercase tracking-tight">
          NHẬN MỘT CÂU HỎI MỞ LÒNG MỖI TUẦN
        </h2>
        <p class="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto">
          Không spam tin nhắn quảng cáo. Chỉ có những câu hỏi nhắc nhở bạn dừng lại, hít một hơi thật sâu và kiểm tra cảm xúc của chính mình.
        </p>

        <form @submit.prevent="handleSubscribe" class="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <input
            v-model="email"
            type="email"
            required
            placeholder="Nhập địa chỉ email của bạn..."
            class="w-full px-4 py-3.5 bg-white border-2 border-black rounded-xs text-sm font-medium focus:outline-hidden focus:border-[#C8102E] placeholder:text-neutral-400"
          />
          <button
            type="submit"
            class="w-full sm:w-auto px-6 py-3.5 bg-black hover:bg-[#C8102E] text-white font-black text-xs uppercase tracking-widest rounded-xs transition-colors shrink-0 cursor-pointer"
          >
            ĐĂNG KÝ
          </button>
        </form>

        <div v-if="subscribed" class="text-xs font-black uppercase tracking-wider text-[#C8102E]">
          ✓ Cảm ơn bạn! Hãy kiểm tra hộp thư để nhận câu hỏi đầu tiên.
        </div>
      </div>
    </section>

  </div>
</template>
