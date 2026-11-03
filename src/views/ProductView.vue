<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { products, formatCurrency } from '../data/products'
import { useCart } from '../composables/useCart'
import ProductCard from '../components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const { addToCart } = useCart()

const quantity = ref(1)
const activeTab = ref('description') // 'description' | 'howToPlay' | 'reviews'

const product = computed(() => {
  return products.find(p => p.id === route.params.id) || products[0]
})

const relatedProducts = computed(() => {
  return products.filter(p => p.id !== product.value.id).slice(0, 3)
})

const increment = () => {
  quantity.value++
}

const decrement = () => {
  if (quantity.value > 1) quantity.value--
}

const handleAddToCart = () => {
  addToCart(product.value, quantity.value)
}

const buyNow = () => {
  addToCart(product.value, quantity.value)
  router.push('/cart')
}
</script>

<template>
  <div class="min-h-screen bg-[#FDFCFE] py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
      
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-purple-700">
        <RouterLink to="/" class="hover:underline">TRANG CHỦ</RouterLink>
        <span>/</span>
        <RouterLink to="/shop" class="hover:underline">CỬA HÀNG</RouterLink>
        <span>/</span>
        <span class="text-[#1E1B4B] font-black truncate">{{ product.name }}</span>
      </nav>

      <!-- Main Product Details Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-10 shadow-chatter">
        
        <!-- Left: Product Photo / Mockup Area -->
        <div class="lg:col-span-6 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-[#F5F3FF] to-[#FAF8FF] rounded-2xl border-2 border-purple-100 relative overflow-hidden min-h-[420px] sm:min-h-[480px]">
          
          <!-- Real Product Photograph -->
          <div v-if="product.image" class="w-full h-full max-h-[480px] rounded-2xl overflow-hidden shadow-chatter border-2 border-[#1E1B4B] bg-white relative group">
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div class="absolute bottom-3 left-3 bg-[#1E1B4B]/80 text-white text-[10px] font-mono px-3 py-1 rounded-full backdrop-blur-xs">
              ẢNH THỰC TẾ SẢN PHẨM
            </div>
          </div>

          <!-- Fallback 3D Box Mockup -->
          <div v-else class="relative w-64 sm:w-72 h-80 sm:h-96">
            <!-- Bottom Shadow Card -->
            <div class="absolute inset-0 rounded-2xl bg-purple-900/20 transform translate-x-3 translate-y-3 blur-[2px]"></div>

            <!-- Second Card in stack (Thấu hiểu / Bóc phốt) -->
            <div class="absolute inset-0 rounded-2xl bg-[#EDE9FE] border-2 border-[#7C3AED] transform -rotate-4 translate-y-1 -translate-x-2 p-6 flex flex-col justify-between">
              <span class="text-[10px] font-black uppercase tracking-wider text-[#7C3AED]">GÓC THẤU HIỂU</span>
              <p class="text-base font-black text-[#2E1065] leading-snug">"Khi nhìn lại 5 năm qua, quyết định nào đã thay đổi con người bạn nhiều nhất?"</p>
              <span class="text-[9px] font-mono text-purple-600 uppercase font-bold">💧 CHỐNG NƯỚC NHẸ</span>
            </div>

            <!-- Main Front Card Box -->
            <div class="absolute inset-0 rounded-2xl border-2 border-[#1E1B4B] shadow-2xl p-7 flex flex-col justify-between text-white transform hover:scale-102 transition-transform duration-300"
                 :class="product.gradient">
              <div class="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase opacity-90 pb-3 border-b border-white/20">
                <span>CHATTERDECK</span>
                <span>{{ product.cardCount }}</span>
              </div>

              <div class="text-center my-auto px-2 space-y-3">
                <img
                  src="/logo.jpg"
                  alt="ChatterDeck Logo"
                  class="w-12 h-12 mx-auto rounded-2xl object-cover border border-white/50 shadow-md bg-white"
                />
                <h2 class="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                  {{ product.name.replace('ChatterDeck - ', '') }}
                </h2>
                <div class="inline-block bg-white text-[#7C3AED] px-3 py-1 text-[9px] font-black uppercase tracking-wider rounded-full shadow-sm">
                  RÚT MỘT LÁ, MỞ NGÀN CÂU CHUYỆN
                </div>
              </div>

              <div class="pt-4 border-t border-white/20 flex justify-between items-center text-[10px] font-mono uppercase opacity-90">
                <span>👥 {{ product.players }}</span>
                <span>⏱️ {{ product.duration }}</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Right: Information, Pricing, & Actions -->
        <div class="lg:col-span-6 flex flex-col justify-between space-y-6">
          
          <div class="space-y-4">
            
            <!-- Category and Badge -->
            <div class="flex items-center gap-2">
              <span class="px-3 py-1 bg-purple-100 text-[#7C3AED] text-[10px] font-black uppercase tracking-wider rounded-full">
                {{ product.category }}
              </span>
              <span v-if="product.badge" class="px-3 py-1 bg-[#F43F5E] text-white text-[10px] font-black uppercase tracking-wider rounded-full shadow-xs">
                {{ product.badge }}
              </span>
            </div>

            <!-- Title & Subtitle -->
            <h1 class="text-2xl sm:text-4xl font-black text-[#1E1B4B] tracking-tight leading-tight">
              {{ product.name }}
            </h1>
            <p class="text-purple-700 text-xs sm:text-sm font-bold tracking-wide">
              {{ product.subtitle }}
            </p>

            <!-- Rating -->
            <div class="flex items-center gap-2 text-xs font-mono">
              <div class="text-amber-400">
                ★★★★★
              </div>
              <span class="font-bold text-[#1E1B4B]">{{ product.rating }}</span>
              <span class="text-neutral-500">({{ product.reviewCount }} đánh giá từ khách hàng)</span>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-3 pt-2">
              <span class="text-3xl sm:text-4xl font-black text-[#1E1B4B]">
                {{ formatCurrency(product.price) }}
              </span>
              <span v-if="product.originalPrice" class="text-base text-neutral-400 line-through">
                {{ formatCurrency(product.originalPrice) }}
              </span>
              <span v-if="product.originalPrice" class="text-[10px] font-black uppercase tracking-wider text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                GIẢM GIÁ
              </span>
            </div>

            <!-- Short Description -->
            <p class="text-neutral-600 text-sm sm:text-base leading-relaxed pt-2">
              {{ product.description }}
            </p>

            <!-- Quick Specs Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y-2 border-purple-100 text-center">
              <div class="bg-purple-50/50 border border-purple-100 p-2.5 rounded-xl">
                <div class="text-[10px] font-black uppercase text-purple-600">Số lá bài</div>
                <div class="text-xs sm:text-sm font-black text-[#1E1B4B]">{{ product.cardCount }}</div>
              </div>
              <div class="bg-purple-50/50 border border-purple-100 p-2.5 rounded-xl">
                <div class="text-[10px] font-black uppercase text-purple-600">Số người</div>
                <div class="text-xs sm:text-sm font-black text-[#1E1B4B]">{{ product.players }}</div>
              </div>
              <div class="bg-purple-50/50 border border-purple-100 p-2.5 rounded-xl">
                <div class="text-[10px] font-black uppercase text-purple-600">Thời lượng</div>
                <div class="text-xs sm:text-sm font-black text-[#1E1B4B]">{{ product.duration }}</div>
              </div>
              <div class="bg-purple-50/50 border border-purple-100 p-2.5 rounded-xl">
                <div class="text-[10px] font-black uppercase text-purple-600">Độ tuổi</div>
                <div class="text-xs sm:text-sm font-black text-[#1E1B4B]">{{ product.age }}</div>
              </div>
            </div>

          </div>

          <!-- Quantity & Purchase Buttons -->
          <div class="space-y-4 pt-2">
            
            <div class="flex items-center gap-4">
              <span class="text-xs font-black uppercase tracking-wider text-[#1E1B4B]">SỐ LƯỢNG:</span>
              <div class="flex items-center border-2 border-[#1E1B4B] bg-white rounded-xl">
                <button
                  @click="decrement"
                  class="w-9 h-9 flex items-center justify-center font-black text-sm text-[#1E1B4B] hover:bg-purple-50 transition-colors"
                >
                  -
                </button>
                <span class="w-10 text-center font-black text-sm text-[#1E1B4B]">
                  {{ quantity }}
                </span>
                <button
                  @click="increment"
                  class="w-9 h-9 flex items-center justify-center font-black text-sm text-[#1E1B4B] hover:bg-purple-50 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3">
              <button
                @click="handleAddToCart"
                class="flex-1 py-4 bg-white hover:bg-purple-50 text-[#1E1B4B] border-2 border-[#1E1B4B] font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-sm hover:shadow-chatter transition-all cursor-pointer"
              >
                THÊM VÀO GIỎ HÀNG
              </button>
              <button
                @click="buyNow"
                class="flex-1 py-4 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-black text-xs sm:text-sm uppercase tracking-wider rounded-2xl shadow-chatter transition-all cursor-pointer"
              >
                MUA NGAY BÂY GIỜ
              </button>
            </div>

            <!-- Perks Summary -->
            <div class="pt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-500">
              <span class="flex items-center gap-1.5 text-purple-700">
                <span>🔮</span> Kèm Kính Lọc Đỏ
              </span>
              <span class="flex items-center gap-1.5 text-blue-700">
                <span>💧</span> Chống nước nhẹ
              </span>
              <span class="flex items-center gap-1.5 text-emerald-700">
                <span>✓</span> Miễn phí ship từ 300k
              </span>
            </div>

          </div>

        </div>

      </div>

      <!-- Tabs Section: Details, Rules, Reviews -->
      <div class="bg-white border-2 border-[#1E1B4B] rounded-3xl p-6 sm:p-10 shadow-chatter space-y-8">
        
        <!-- Tab Navigation Buttons -->
        <div class="flex items-center gap-4 border-b-2 border-purple-100 pb-4 overflow-x-auto">
          <button
            @click="activeTab = 'description'"
            class="text-xs sm:text-sm font-black uppercase tracking-wider py-2 relative whitespace-nowrap cursor-pointer transition-colors"
            :class="activeTab === 'description' ? 'text-[#7C3AED]' : 'text-neutral-500 hover:text-black'"
          >
            MÔ TẢ CHI TIẾT
            <span v-if="activeTab === 'description'" class="absolute bottom-[-18px] left-0 w-full h-[3px] bg-[#7C3AED] rounded-full"></span>
          </button>
          
          <button
            @click="activeTab = 'howToPlay'"
            class="text-xs sm:text-sm font-black uppercase tracking-wider py-2 relative whitespace-nowrap cursor-pointer transition-colors"
            :class="activeTab === 'howToPlay' ? 'text-[#7C3AED]' : 'text-neutral-500 hover:text-black'"
          >
            CÁCH CHƠI & LUẬT CHƠI
            <span v-if="activeTab === 'howToPlay'" class="absolute bottom-[-18px] left-0 w-full h-[3px] bg-[#7C3AED] rounded-full"></span>
          </button>

          <button
            @click="activeTab = 'reviews'"
            class="text-xs sm:text-sm font-black uppercase tracking-wider py-2 relative whitespace-nowrap cursor-pointer transition-colors"
            :class="activeTab === 'reviews' ? 'text-[#7C3AED]' : 'text-neutral-500 hover:text-black'"
          >
            ĐÁNH GIÁ ({{ product.reviews ? product.reviews.length : 0 }})
            <span v-if="activeTab === 'reviews'" class="absolute bottom-[-18px] left-0 w-full h-[3px] bg-[#7C3AED] rounded-full"></span>
          </button>
        </div>

        <!-- Tab 1: Description -->
        <div v-if="activeTab === 'description'" class="space-y-6">
          <div class="prose max-w-none text-neutral-700 leading-relaxed space-y-4">
            <p v-for="(paragraph, idx) in product.longDescription.split('\n\n')" :key="idx">
              {{ paragraph }}
            </p>
          </div>

          <div v-if="product.features" class="pt-4 border-t border-purple-100 space-y-3">
            <h4 class="text-xs font-black uppercase tracking-wider text-[#1E1B4B]">ƯU ĐIỂM NỔI BẬT:</h4>
            <ul class="space-y-2">
              <li v-for="(feat, idx) in product.features" :key="idx" class="flex items-start gap-2.5 text-sm text-neutral-700">
                <span class="text-[#7C3AED] font-black">✦</span>
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Tab 2: How to Play -->
        <div v-if="activeTab === 'howToPlay'" class="space-y-4">
          <h4 class="text-xs font-black uppercase tracking-wider text-[#1E1B4B]">HƯỚNG DẪN TRẢI NGHIỆM:</h4>
          <div class="p-6 bg-purple-50/50 border border-purple-100 rounded-2xl space-y-3 text-neutral-700 leading-relaxed text-sm whitespace-pre-line font-medium">
            {{ product.howToPlay }}
          </div>
        </div>

        <!-- Tab 3: Reviews -->
        <div v-if="activeTab === 'reviews'" class="space-y-6">
          <div v-if="product.reviews && product.reviews.length > 0" class="space-y-4">
            <div
              v-for="(rev, idx) in product.reviews"
              :key="idx"
              class="p-5 border border-purple-100 rounded-2xl space-y-2 bg-neutral-50/50"
            >
              <div class="flex items-center justify-between text-xs">
                <span class="font-black text-[#1E1B4B]">{{ rev.name }}</span>
                <span class="text-amber-400 font-bold">★★★★★</span>
              </div>
              <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                "{{ rev.comment }}"
              </p>
              <span class="text-[10px] text-neutral-400 font-mono">{{ rev.date }}</span>
            </div>
          </div>
          <p v-else class="text-xs text-neutral-500">Chưa có đánh giá nào cho sản phẩm này.</p>
        </div>

      </div>

      <!-- Related Products -->
      <div v-if="relatedProducts.length > 0" class="space-y-6">
        <h3 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#1E1B4B]">
          CÓ THỂ BẠN CŨNG THÍCH
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProductCard
            v-for="p in relatedProducts"
            :key="p.id"
            :product="p"
          />
        </div>
      </div>

    </div>
  </div>
</template>
