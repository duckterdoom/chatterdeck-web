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
  <div class="min-h-screen bg-[#FAF5FF] py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
      
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
        <RouterLink to="/" class="hover:text-violet-600">Trang chủ</RouterLink>
        <span>/</span>
        <RouterLink to="/shop" class="hover:text-violet-600">Cửa hàng</RouterLink>
        <span>/</span>
        <span class="text-slate-900 font-semibold truncate">{{ product.name }}</span>
      </nav>

      <!-- Main Product Details Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-xl">
        
        <!-- Left: Large CSS Card Deck Visual Area -->
        <div class="lg:col-span-6 flex items-center justify-center p-8 bg-gradient-to-br from-purple-50 via-pink-50 to-violet-50 rounded-2xl border border-purple-100/60 relative overflow-hidden min-h-[420px] sm:min-h-[480px]">
          
          <!-- Decorative Background Ambient Circles -->
          <div class="absolute -top-20 -left-20 w-60 h-60 bg-purple-300/30 rounded-full blur-2xl pointer-events-none"></div>
          <div class="absolute -bottom-20 -right-20 w-60 h-60 bg-pink-300/30 rounded-full blur-2xl pointer-events-none"></div>

          <!-- Stylized CSS Card Representation -->
          <div class="relative w-64 sm:w-72 h-80 sm:h-96">
            
            <!-- Layer 1: Bottom Shadow Card -->
            <div class="absolute inset-0 rounded-3xl bg-slate-800/20 transform rotate-8 translate-y-3 translate-x-3 blur-[2px]"></div>

            <!-- Layer 2: Second Card in stack -->
            <div class="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-80 transform -rotate-6 translate-y-1 -translate-x-2 border-2 border-white/50"
                 :class="product.gradient">
            </div>

            <!-- Layer 3: Main Front Card -->
            <div class="absolute inset-0 rounded-3xl bg-gradient-to-br shadow-2xl p-7 flex flex-col justify-between text-white border-4 border-white/40 transform hover:scale-102 transition-transform duration-300"
                 :class="product.gradient">
              
              <div class="flex justify-between items-center text-xs font-mono tracking-widest uppercase opacity-90 pb-3 border-b border-white/20">
                <span>ChatterDeck</span>
                <span>{{ product.cardCount }}</span>
              </div>

              <div class="text-center my-auto px-2">
                <div class="w-14 h-14 mx-auto rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl mb-4 shadow-inner">
                  ✨
                </div>
                <h2 class="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                  {{ product.name }}
                </h2>
                <p class="text-xs text-white/90 mt-2 font-medium italic">
                  "{{ product.tagline }}"
                </p>
              </div>

              <div class="pt-4 border-t border-white/20 flex justify-between items-center text-xs font-semibold opacity-90">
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
              <span class="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold uppercase tracking-wider">
                {{ product.category }}
              </span>
              <span v-if="product.badge" class="px-3 py-1 rounded-full bg-pink-500 text-white text-xs font-bold uppercase tracking-wider">
                {{ product.badge }}
              </span>
            </div>

            <!-- Title & Subtitle -->
            <h1 class="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              {{ product.name }}
            </h1>
            <p class="text-slate-500 text-sm italic">
              {{ product.subtitle }}
            </p>

            <!-- Rating -->
            <div class="flex items-center gap-2 text-sm">
              <div class="flex text-amber-400">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              <span class="font-bold text-slate-800">{{ product.rating }}</span>
              <span class="text-slate-400">({{ product.reviewCount }} đánh giá từ khách hàng)</span>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-3 pt-2">
              <span class="text-3xl sm:text-4xl font-black text-violet-700">
                {{ formatCurrency(product.price) }}
              </span>
              <span v-if="product.originalPrice" class="text-lg text-slate-400 line-through">
                {{ formatCurrency(product.originalPrice) }}
              </span>
              <span v-if="product.originalPrice" class="text-xs font-bold text-pink-600 bg-pink-50 border border-pink-200 px-2.5 py-1 rounded-full">
                Tiết kiệm 30%
              </span>
            </div>

            <!-- Short Description -->
            <p class="text-slate-600 text-sm sm:text-base leading-relaxed pt-2">
              {{ product.description }}
            </p>

            <!-- Quick Specs Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-slate-100 text-center">
              <div class="bg-slate-50 p-3 rounded-2xl">
                <div class="text-[11px] text-slate-400 font-medium">Số lá bài</div>
                <div class="text-sm font-bold text-slate-800">{{ product.cardCount }}</div>
              </div>
              <div class="bg-slate-50 p-3 rounded-2xl">
                <div class="text-[11px] text-slate-400 font-medium">Số người</div>
                <div class="text-sm font-bold text-slate-800">{{ product.players }}</div>
              </div>
              <div class="bg-slate-50 p-3 rounded-2xl">
                <div class="text-[11px] text-slate-400 font-medium">Thời lượng</div>
                <div class="text-sm font-bold text-slate-800">{{ product.duration }}</div>
              </div>
              <div class="bg-slate-50 p-3 rounded-2xl">
                <div class="text-[11px] text-slate-400 font-medium">Độ tuổi</div>
                <div class="text-sm font-bold text-slate-800">{{ product.age }}</div>
              </div>
            </div>

          </div>

          <!-- Quantity & Purchase Buttons -->
          <div class="space-y-4 pt-2">
            
            <div class="flex items-center gap-4">
              <span class="text-sm font-bold text-slate-700">Số lượng:</span>
              <div class="flex items-center border border-slate-200 rounded-full bg-white shadow-xs">
                <button
                  @click="decrement"
                  class="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors rounded-l-full font-bold"
                >
                  -
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  class="w-12 text-center text-sm font-bold text-slate-800 focus:outline-hidden"
                />
                <button
                  @click="increment"
                  class="w-10 h-10 flex items-center justify-center text-slate-600 hover:bg-slate-100 active:bg-slate-200 transition-colors rounded-r-full font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                @click="handleAddToCart"
                class="flex-1 py-4 px-6 rounded-full bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-bold text-sm shadow-lg shadow-violet-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <span>Thêm vào giỏ hàng</span>
              </button>

              <button
                @click="buyNow"
                class="flex-1 py-4 px-6 rounded-full bg-pink-500 hover:bg-pink-600 active:scale-95 text-white font-bold text-sm shadow-lg shadow-pink-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Mua ngay</span>
              </button>
            </div>

            <div class="pt-2 flex items-center justify-center gap-6 text-xs text-slate-500">
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Miễn phí vận chuyển từ 500k
              </span>
              <span class="flex items-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Đổi trả trong 7 ngày
              </span>
            </div>

          </div>

        </div>

      </div>

      <!-- Tabs Section: Mô tả / Hướng dẫn chơi / Đánh giá -->
      <div class="bg-white rounded-3xl p-6 sm:p-10 border border-purple-100 shadow-md">
        
        <!-- Tab Headers -->
        <div class="flex border-b border-slate-100 gap-4 sm:gap-8 overflow-x-auto">
          <button
            @click="activeTab = 'description'"
            class="py-4 text-sm sm:text-base font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap"
            :class="activeTab === 'description' ? 'border-violet-600 text-violet-600' : 'border-transparent text-slate-500 hover:text-slate-800'"
          >
            Mô tả chi tiết
          </button>

          <button
            @click="activeTab = 'howToPlay'"
            class="py-4 text-sm sm:text-base font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap"
            :class="activeTab === 'howToPlay' ? 'border-violet-600 text-violet-600' : 'border-transparent text-slate-500 hover:text-slate-800'"
          >
            Hướng dẫn chơi
          </button>

          <button
            @click="activeTab = 'reviews'"
            class="py-4 text-sm sm:text-base font-bold border-b-2 transition-all cursor-pointer whitespace-nowrap"
            :class="activeTab === 'reviews' ? 'border-violet-600 text-violet-600' : 'border-transparent text-slate-500 hover:text-slate-800'"
          >
            Đánh giá ({{ product.reviews ? product.reviews.length : 0 }})
          </button>
        </div>

        <!-- Tab Contents -->
        <div class="py-8">
          
          <!-- Tab 1: Description -->
          <div v-if="activeTab === 'description'" class="space-y-6 text-slate-700 leading-relaxed text-sm sm:text-base">
            <div class="whitespace-pre-line">{{ product.longDescription }}</div>
            
            <div v-if="product.features" class="pt-4">
              <h4 class="font-extrabold text-slate-900 mb-3 text-base">Đặc điểm nổi bật:</h4>
              <ul class="space-y-2">
                <li v-for="(feat, idx) in product.features" :key="idx" class="flex items-start gap-2 text-sm text-slate-600">
                  <span class="text-violet-600 font-bold">✓</span>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Tab 2: How To Play -->
          <div v-if="activeTab === 'howToPlay'" class="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed">
            <h4 class="font-extrabold text-slate-900 text-base">Quy tắc trò chơi:</h4>
            <div class="whitespace-pre-line bg-purple-50/70 p-6 rounded-2xl border border-purple-100">
              {{ product.howToPlay }}
            </div>
          </div>

          <!-- Tab 3: Reviews -->
          <div v-if="activeTab === 'reviews'" class="space-y-6">
            <div v-if="product.reviews && product.reviews.length > 0" class="space-y-6">
              <div
                v-for="(rev, idx) in product.reviews"
                :key="idx"
                class="p-5 bg-slate-50 rounded-2xl space-y-2 border border-slate-100"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-violet-600 text-white font-bold text-xs flex items-center justify-center">
                      {{ rev.name.charAt(0) }}
                    </div>
                    <span class="font-bold text-slate-800 text-sm">{{ rev.name }}</span>
                  </div>
                  <span class="text-xs text-slate-400">{{ rev.date }}</span>
                </div>
                
                <div class="flex text-amber-400 text-xs">
                  <span v-for="n in rev.rating" :key="n">★</span>
                </div>

                <p class="text-sm text-slate-600 leading-relaxed italic">
                  "{{ rev.comment }}"
                </p>
              </div>
            </div>

            <div v-else class="text-slate-500 text-sm">
              Chưa có đánh giá nào cho sản phẩm này.
            </div>
          </div>

        </div>

      </div>

      <!-- Related Products -->
      <div class="space-y-6 pt-4">
        <h3 class="text-2xl font-black text-[#1E1B4B]">
          Có thể bạn cũng thích
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProductCard
            v-for="rel in relatedProducts"
            :key="rel.id"
            :product="rel"
          />
        </div>
      </div>

    </div>
  </div>
</template>

