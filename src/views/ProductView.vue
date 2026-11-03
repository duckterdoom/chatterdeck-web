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
  <div class="min-h-screen bg-[#FAFAFA] py-10 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-12">
      
      <!-- Breadcrumb -->
      <nav class="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-neutral-500">
        <RouterLink to="/" class="hover:text-[#C8102E]">TRANG CHỦ</RouterLink>
        <span>/</span>
        <RouterLink to="/shop" class="hover:text-[#C8102E]">CỬA HÀNG</RouterLink>
        <span>/</span>
        <span class="text-black font-black truncate">{{ product.name }}</span>
      </nav>

      <!-- Main Product Details Split -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white border-2 border-black rounded-lg p-6 sm:p-10 shadow-wnrs">
        
        <!-- Left: Large WNRS Box Mockup Visual Area -->
        <div class="lg:col-span-6 flex items-center justify-center p-8 bg-neutral-100 rounded-lg border-2 border-black relative overflow-hidden min-h-[420px] sm:min-h-[480px]">
          
          <!-- Stylized WNRS Card Box Mockup -->
          <div class="relative w-64 sm:w-72 h-80 sm:h-96">
            
            <!-- Bottom Shadow Card -->
            <div class="absolute inset-0 rounded-xl bg-black/40 transform translate-x-3 translate-y-3 blur-[2px]"></div>

            <!-- Second Card in stack -->
            <div class="absolute inset-0 rounded-xl bg-white border-2 border-black transform -rotate-4 translate-y-1 -translate-x-2 p-6 flex flex-col justify-between">
              <span class="text-[10px] font-black uppercase tracking-widest text-[#C8102E]">LEVEL 1: PERCEPTION</span>
              <p class="text-base font-black text-black leading-snug">"Ấn tượng đầu tiên của bạn về tôi là gì?"</p>
              <span class="text-[9px] font-mono text-neutral-400 uppercase">CHATTERDECK VIETNAM</span>
            </div>

            <!-- Main Front Card Box -->
            <div class="absolute inset-0 rounded-xl border-2 border-black shadow-2xl p-7 flex flex-col justify-between text-white transform hover:scale-102 transition-transform duration-300"
                 :class="product.gradient">
              
              <div class="flex justify-between items-center text-[10px] font-mono tracking-widest uppercase opacity-90 pb-3 border-b border-white/20">
                <span>CHATTERDECK</span>
                <span>{{ product.cardCount }}</span>
              </div>

              <div class="text-center my-auto px-2 space-y-3">
                <div class="w-10 h-0.5 bg-white mx-auto"></div>
                <h2 class="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight">
                  {{ product.name.replace('ChatterDeck - ', '').replace('ChatterDeck ', '') }}
                </h2>
                <div class="inline-block bg-white text-black px-2.5 py-1 text-[9px] font-black uppercase tracking-widest rounded-xs">
                  WARNING: FEELINGS MAY ARISE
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
              <span class="px-2.5 py-1 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-xs">
                {{ product.category }}
              </span>
              <span v-if="product.badge" class="px-2.5 py-1 bg-[#C8102E] text-white text-[10px] font-black uppercase tracking-widest rounded-xs">
                {{ product.badge }}
              </span>
            </div>

            <!-- Title & Subtitle -->
            <h1 class="text-2xl sm:text-4xl font-black uppercase tracking-tight text-black leading-tight">
              {{ product.name }}
            </h1>
            <p class="text-neutral-500 text-xs sm:text-sm font-bold uppercase tracking-wider">
              {{ product.subtitle }}
            </p>

            <!-- Rating -->
            <div class="flex items-center gap-2 text-xs font-mono">
              <div class="text-[#C8102E]">
                ★★★★★
              </div>
              <span class="font-bold text-black">{{ product.rating }}</span>
              <span class="text-neutral-500">({{ product.reviewCount }} đánh giá)</span>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-3 pt-2">
              <span class="text-3xl sm:text-4xl font-black text-black">
                {{ formatCurrency(product.price) }}
              </span>
              <span v-if="product.originalPrice" class="text-base text-neutral-400 line-through">
                {{ formatCurrency(product.originalPrice) }}
              </span>
              <span v-if="product.originalPrice" class="text-[10px] font-black uppercase tracking-widest text-[#C8102E] bg-red-50 border border-red-200 px-2 py-0.5 rounded-xs">
                TIẾT KIỆM 30%
              </span>
            </div>

            <!-- Short Description -->
            <p class="text-neutral-700 text-sm sm:text-base leading-relaxed pt-2">
              {{ product.description }}
            </p>

            <!-- Quick Specs Grid -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y-2 border-black text-center">
              <div class="bg-neutral-50 border border-black/10 p-2.5 rounded-xs">
                <div class="text-[10px] font-black uppercase text-neutral-400">Số lá bài</div>
                <div class="text-xs sm:text-sm font-black text-black uppercase">{{ product.cardCount }}</div>
              </div>
              <div class="bg-neutral-50 border border-black/10 p-2.5 rounded-xs">
                <div class="text-[10px] font-black uppercase text-neutral-400">Số người</div>
                <div class="text-xs sm:text-sm font-black text-black uppercase">{{ product.players }}</div>
              </div>
              <div class="bg-neutral-50 border border-black/10 p-2.5 rounded-xs">
                <div class="text-[10px] font-black uppercase text-neutral-400">Thời lượng</div>
                <div class="text-xs sm:text-sm font-black text-black uppercase">{{ product.duration }}</div>
              </div>
              <div class="bg-neutral-50 border border-black/10 p-2.5 rounded-xs">
                <div class="text-[10px] font-black uppercase text-neutral-400">Độ tuổi</div>
                <div class="text-xs sm:text-sm font-black text-black uppercase">{{ product.age }}</div>
              </div>
            </div>

          </div>

          <!-- Quantity & Purchase Buttons -->
          <div class="space-y-4 pt-2">
            
            <div class="flex items-center gap-4">
              <span class="text-xs font-black uppercase tracking-wider text-black">SỐ LƯỢNG:</span>
              <div class="flex items-center border-2 border-black bg-white rounded-xs">
                <button
                  @click="decrement"
                  class="w-9 h-9 flex items-center justify-center text-black hover:bg-neutral-100 font-black cursor-pointer"
                >
                  -
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  class="w-12 text-center text-xs font-black text-black focus:outline-hidden"
                />
                <button
                  @click="increment"
                  class="w-9 h-9 flex items-center justify-center text-black hover:bg-neutral-100 font-black cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                @click="handleAddToCart"
                class="flex-1 py-4 px-6 bg-black hover:bg-[#C8102E] text-white font-black text-xs uppercase tracking-widest rounded-xs border-2 border-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-wnrs"
              >
                <span>THÊM VÀO GIỎ HÀNG</span>
              </button>

              <button
                @click="buyNow"
                class="flex-1 py-4 px-6 bg-[#C8102E] hover:bg-black text-white font-black text-xs uppercase tracking-widest rounded-xs border-2 border-black transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-wnrs"
              >
                <span>MUA NGAY →</span>
              </button>
            </div>

            <div class="pt-2 flex items-center justify-center gap-6 text-[11px] font-black uppercase tracking-wider text-neutral-500">
              <span class="flex items-center gap-1.5">
                <span>✓</span> Miễn phí ship từ 500k
              </span>
              <span class="flex items-center gap-1.5">
                <span>✓</span> Đổi trả trong 7 ngày
              </span>
            </div>

          </div>

        </div>

      </div>

      <!-- Tabs Section: Mô tả / Hướng dẫn chơi / Đánh giá -->
      <div class="bg-white border-2 border-black rounded-lg p-6 sm:p-10 shadow-wnrs">
        
        <!-- Tab Headers -->
        <div class="flex border-b-2 border-black gap-6 overflow-x-auto">
          <button
            @click="activeTab = 'description'"
            class="py-3 text-xs sm:text-sm font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap border-b-4 -mb-[2px]"
            :class="activeTab === 'description' ? 'border-[#C8102E] text-[#C8102E]' : 'border-transparent text-neutral-500 hover:text-black'"
          >
            MÔ TẢ CHI TIẾT
          </button>

          <button
            @click="activeTab = 'howToPlay'"
            class="py-3 text-xs sm:text-sm font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap border-b-4 -mb-[2px]"
            :class="activeTab === 'howToPlay' ? 'border-[#C8102E] text-[#C8102E]' : 'border-transparent text-neutral-500 hover:text-black'"
          >
            HƯỚNG DẪN CHƠI
          </button>

          <button
            @click="activeTab = 'reviews'"
            class="py-3 text-xs sm:text-sm font-black uppercase tracking-widest transition-all cursor-pointer whitespace-nowrap border-b-4 -mb-[2px]"
            :class="activeTab === 'reviews' ? 'border-[#C8102E] text-[#C8102E]' : 'border-transparent text-neutral-500 hover:text-black'"
          >
            ĐÁNH GIÁ ({{ product.reviews ? product.reviews.length : 0 }})
          </button>
        </div>

        <!-- Tab 1: Description -->
        <div v-if="activeTab === 'description'" class="py-6 space-y-6">
          <div class="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-line font-medium">
            {{ product.longDescription }}
          </div>

          <div v-if="product.features && product.features.length" class="space-y-3 pt-4 border-t border-black/10">
            <h4 class="text-xs font-black uppercase tracking-widest text-black">ĐẶC ĐIỂM NỔI BẬT:</h4>
            <ul class="space-y-2 text-sm text-neutral-700">
              <li v-for="feat in product.features" :key="feat" class="flex items-start gap-2">
                <span class="text-[#C8102E] font-bold">★</span>
                <span>{{ feat }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- Tab 2: How To Play -->
        <div v-if="activeTab === 'howToPlay'" class="py-6 space-y-4">
          <h4 class="text-xs font-black uppercase tracking-widest text-black">QUY TẮC MỞ LÒNG (RULES OF ENGAGEMENT):</h4>
          <div class="text-sm sm:text-base text-neutral-700 leading-relaxed whitespace-pre-line p-5 bg-neutral-50 border border-black/10 rounded-xs font-mono">
            {{ product.howToPlay }}
          </div>
        </div>

        <!-- Tab 3: Reviews -->
        <div v-if="activeTab === 'reviews'" class="py-6 space-y-4">
          <div v-for="rev in product.reviews" :key="rev.name" class="p-4 border-b border-black/10 space-y-2">
            <div class="flex items-center justify-between text-xs font-black uppercase">
              <span class="text-black">{{ rev.name }}</span>
              <span class="text-neutral-400 font-mono">{{ rev.date }}</span>
            </div>
            <div class="text-[#C8102E] text-xs">★★★★★</div>
            <p class="text-sm text-neutral-700">"{{ rev.comment }}"</p>
          </div>
        </div>

      </div>

      <!-- Related Products -->
      <div class="space-y-6 pt-4">
        <h3 class="text-xl sm:text-2xl font-black uppercase tracking-tight text-black">
          CÓ THỂ BẠN CŨNG THÍCH
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
