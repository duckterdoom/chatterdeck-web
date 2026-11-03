<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import HeroSection from '../components/HeroSection.vue'
import ProductCard from '../components/ProductCard.vue'
import QuestionCard from '../components/QuestionCard.vue'
import { products, sampleQuestions, testimonials } from '../data/products'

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
  <div class="min-h-screen bg-[#FAF5FF]">
    <!-- Hero Section -->
    <HeroSection />

    <!-- 1. Brand Story Section (Split layout inspired by WNRS) -->
    <section id="brand-story" class="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        <!-- Left: Story Narrative with WNRS dot typography -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-block text-xs font-black tracking-widest text-pink-600 uppercase">
            .Câu chuyện thương hiệu
          </div>
          
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1E1B4B] tracking-tight leading-tight">
            .Vì sao ChatterDeck ra đời?
          </h2>

          <div class="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            <p>
              Tất cả bắt đầu vào một buổi chiều thứ Bảy tại một quán cà phê quen thuộc ở Sài Gòn. Bốn người bạn thân lâu ngày gặp lại nhau, nhưng chỉ sau 10 phút hỏi thăm xã giao, cả bàn chìm vào một <strong>khoảng lặng ngượng ngùng</strong>. Từng người một vô thức rút điện thoại ra, bắt đầu lướt newsfeed trong vô định.
            </p>
            <p>
              Chúng mình nhận ra: <em>Chúng ta kết nối với cả thế giới qua internet, nhưng lại đang dần mất đi sự kết nối sâu sắc với những người ngồi ngay trước mặt mình.</em>
            </p>
            <p>
              <strong>ChatterDeck</strong> không chỉ là một bộ bài. Nó là một chiếc "cớ" hoàn hảo để bạn mở lời, là chiếc chìa khóa để phá vỡ lớp vỏ bọc xã giao, giúp chúng ta ngồi xuống, lắng nghe và nhận ra: <strong>"Hóa ra chúng ta không hề xa lạ như mình tưởng."</strong>
            </p>
          </div>

          <div class="pt-2 flex items-center gap-4">
            <div class="w-12 h-0.5 bg-violet-600"></div>
            <span class="text-sm font-bold text-violet-900 tracking-wide">
              Từ trái tim của những người trẻ khao khát kết nối thật
            </span>
          </div>
        </div>

        <!-- Right: Stylized Brand Card Visual -->
        <div class="lg:col-span-5 flex justify-center">
          <div class="relative w-full max-w-sm">
            <!-- Glow background -->
            <div class="absolute inset-0 bg-gradient-to-tr from-pink-400 to-violet-600 rounded-3xl blur-2xl opacity-20 transform -rotate-3"></div>

            <div class="relative bg-white rounded-3xl border-2 border-purple-100 p-8 shadow-xl space-y-6 text-slate-800">
              <div class="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>MANIFESTO</span>
                <span>001</span>
              </div>
              
              <div class="space-y-3">
                <span class="text-pink-500 text-3xl font-serif">“</span>
                <p class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                  Khoảng lặng sẽ không còn đáng sợ khi ta trao nhau một câu hỏi chân thành.
                </p>
              </div>

              <div class="pt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div class="text-xs font-bold text-violet-700">ChatterDeck Team</div>
                  <div class="text-[11px] text-slate-400">Sáng lập tại Việt Nam</div>
                </div>
                <div class="w-8 h-8 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center text-sm font-bold">
                  ☕
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- 2. How It Works Section (3 steps with icons) -->
    <section class="py-20 bg-white border-y border-purple-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span class="text-xs font-bold tracking-widest uppercase text-violet-600">.Đơn giản & Tự nhiên</span>
          <h2 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Cách thức chơi ChatterDeck
          </h2>
          <p class="text-slate-600 text-base">
            Không tính điểm, không có người thắng hay kẻ thua. Chỉ có những cuộc trò chuyện để lại dư âm.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          
          <!-- Step 1 -->
          <div class="bg-[#FAF5FF] rounded-3xl p-8 border border-purple-100/80 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-500 text-white flex items-center justify-center text-2xl font-black mb-6 shadow-md shadow-violet-500/20 group-hover:scale-110 transition-transform">
              1
            </div>
            <h3 class="text-xl font-extrabold text-[#1E1B4B] mb-2 tracking-tight">
              Rút một lá bài
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Đặt bộ bài ở giữa bàn. Lần lượt mỗi người chơi rút một lá bài bất kỳ theo linh cảm của mình.
            </p>
          </div>

          <!-- Step 2 -->
          <div class="bg-[#FAF5FF] rounded-3xl p-8 border border-purple-100/80 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center text-2xl font-black mb-6 shadow-md shadow-pink-500/20 group-hover:scale-110 transition-transform">
              2
            </div>
            <h3 class="text-xl font-extrabold text-[#1E1B4B] mb-2 tracking-tight">
              Đọc to câu hỏi
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Đọc câu hỏi trên thẻ bài một cách rõ ràng. Hãy dành một vài giây suy ngẫm trước khi cất lời.
            </p>
          </div>

          <!-- Step 3 -->
          <div class="bg-[#FAF5FF] rounded-3xl p-8 border border-purple-100/80 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center text-2xl font-black mb-6 shadow-md shadow-rose-500/20 group-hover:scale-110 transition-transform">
              3
            </div>
            <h3 class="text-xl font-extrabold text-[#1E1B4B] mb-2 tracking-tight">
              Chia sẻ & kết nối
            </h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Thành thật chia sẻ suy nghĩ và mở rộng lòng mình để lắng nghe đối phương mà không hề phán xét.
            </p>
          </div>

        </div>

      </div>
    </section>

    <!-- 3. Featured Products Section -->
    <section class="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <span class="text-xs font-bold tracking-widest uppercase text-pink-600">.Bộ sưu tập</span>
          <h2 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Các phiên bản ChatterDeck
          </h2>
          <p class="text-slate-600 text-sm sm:text-base mt-1">
            Mỗi phiên bản được thiết kế cho những hoàn cảnh và mức độ thân thiết khác nhau.
          </p>
        </div>

        <RouterLink
          to="/shop"
          class="inline-flex items-center gap-2 text-sm font-bold text-violet-700 hover:text-violet-800 transition-colors"
        >
          <span>Xem tất cả sản phẩm</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </RouterLink>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <ProductCard
          v-for="product in products.slice(0, 3)"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Combo Banner Feature -->
      <div class="mt-12 bg-gradient-to-r from-violet-900 via-purple-900 to-indigo-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
        <div class="space-y-4 max-w-xl text-center lg:text-left">
          <span class="inline-block px-3 py-1 rounded-full bg-pink-500 text-white text-xs font-bold uppercase tracking-wider">
            Ưu đãi đặc biệt
          </span>
          <h3 class="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight">
            ChatterDeck Full Bundle - Trọn Bộ 4 Phiên Bản
          </h3>
          <p class="text-purple-200 text-sm sm:text-base">
            Sở hữu toàn bộ 155 câu hỏi đa chiều từ làm quen vui vẻ đến thấu hiểu sâu sắc. Tiết kiệm ngay 30% kèm quà tặng hộp cứng Collector.
          </p>
        </div>
        
        <div class="flex flex-col sm:flex-row items-center gap-4 shrink-0">
          <RouterLink
            to="/product/bundle"
            class="px-8 py-4 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-bold text-sm shadow-lg shadow-pink-500/30 transition-all hover:scale-105 active:scale-95 text-center"
          >
            Sở hữu Combo 799.000₫
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 4. Sample Questions Section (Flip animation on hover) -->
    <section class="py-20 bg-gradient-to-b from-white to-[#FAF5FF] border-t border-purple-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span class="text-xs font-bold tracking-widest uppercase text-violet-600">.Trải nghiệm thử</span>
          <h2 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
            Một vài lá bài mẫu dành cho bạn
          </h2>
          <p class="text-slate-600 text-base">
            Hãy rê chuột hoặc chạm vào lá bài để lật mở câu hỏi bất ngờ bên dưới.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <QuestionCard
            v-for="item in sampleQuestions"
            :key="item.id"
            :item="item"
          />
        </div>

      </div>
    </section>

    <!-- 5. Testimonials Section -->
    <section class="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <span class="text-xs font-bold tracking-widest uppercase text-pink-600">.Đánh giá thực tế</span>
        <h2 class="text-3xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight">
          Cảm nhận từ những người đã trải nghiệm
        </h2>
        <p class="text-slate-600 text-base">
          Những khoảnh khắc kết nối chân thành đã và đang được tạo ra mỗi ngày cùng ChatterDeck.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="item in testimonials"
          :key="item.id"
          class="bg-white rounded-3xl p-8 border border-purple-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
        >
          <div class="space-y-4">
            <!-- Stars -->
            <div class="flex text-amber-400 gap-1 text-sm">
              <span v-for="n in item.rating" :key="n">★</span>
            </div>
            
            <p class="text-slate-700 text-sm sm:text-base leading-relaxed italic">
              "{{ item.content }}"
            </p>
          </div>

          <div class="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
            <img
              :src="item.avatar"
              :alt="item.author"
              class="w-11 h-11 rounded-full object-cover ring-2 ring-purple-200"
            />
            <div>
              <div class="text-sm font-bold text-slate-900">{{ item.author }}</div>
              <div class="text-xs text-slate-500">{{ item.role }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. Newsletter Section -->
    <section class="py-20 bg-gradient-to-br from-[#1E1B4B] to-purple-950 text-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        <div class="w-14 h-14 mx-auto rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-3xl shadow-inner">
          💌
        </div>

        <h2 class="text-3xl sm:text-4xl font-black tracking-tight">
          Nhận câu hỏi bất ngờ mỗi tuần
        </h2>
        
        <p class="text-purple-200 text-base max-w-xl mx-auto">
          Đăng ký email để nhận một câu hỏi sâu sắc vào mỗi sáng thứ Hai, giúp bạn bắt đầu tuần mới với sự kết nối và năng lượng tích cực.
        </p>

        <form @submit.prevent="handleSubscribe" class="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
          <input
            v-model="email"
            type="email"
            required
            placeholder="Nhập địa chỉ email của bạn..."
            class="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-purple-300 focus:outline-hidden focus:ring-2 focus:ring-pink-400 text-sm backdrop-blur-sm"
          />
          <button
            type="submit"
            class="px-7 py-3.5 rounded-full bg-pink-500 hover:bg-pink-600 active:scale-95 text-white font-bold text-sm shadow-lg shadow-pink-500/30 transition-all cursor-pointer shrink-0"
          >
            Đăng ký
          </button>
        </form>

        <p v-if="subscribed" class="text-sm text-pink-300 font-semibold animate-pulse">
          ✓ Cảm ơn bạn! Chúng mình đã ghi nhận và sẽ gửi câu hỏi đầu tiên vào thứ Hai tới.
        </p>
        <p v-else class="text-xs text-purple-300/70">
          Hoàn toàn miễn phí. Bạn có thể hủy nhận thư bất cứ lúc nào.
        </p>

      </div>
    </section>

  </div>
</template>

