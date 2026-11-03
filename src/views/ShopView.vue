<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'

const selectedCategory = ref('Tất cả')
const searchQuery = ref('')

const categories = ['Tất cả', 'Bộ bài chính', 'Bộ mở rộng', 'Combo']

const filteredProducts = computed(() => {
  return products.filter(product => {
    const matchesCategory = selectedCategory.value === 'Tất cả' || product.category === selectedCategory.value
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
})
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
      
      <!-- Page Header -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-block px-3 py-1 bg-[#C8102E] text-white text-[11px] font-black uppercase tracking-widest rounded-xs">
          CỬA HÀNG CHÍNH THỨC
        </div>
        <h1 class="text-3xl sm:text-5xl font-black uppercase tracking-tight text-black">
          BỘ SƯU TẬP CHATTERDECK
        </h1>
        <p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
          Lấy cảm hứng từ We're Not Really Strangers. Mọi phiên bản đều mang đến những câu hỏi khơi gợi cảm xúc chân thành nhất.
        </p>

        <!-- Free shipping notice banner -->
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-xs font-black uppercase tracking-wider rounded-xs border border-black shadow-wnrs">
          <span>🚀</span> MIỄN PHÍ GIAO HÀNG TOÀN QUỐC CHO ĐƠN HÀNG TỪ 500.000₫
        </div>
      </div>

      <!-- Filters & Search Controls -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b-2 border-black">
        
        <!-- Category Filter Buttons -->
        <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xs border-2 border-black transition-all cursor-pointer"
            :class="selectedCategory === cat 
              ? 'bg-black text-white shadow-wnrs' 
              : 'bg-white text-black hover:bg-neutral-100'"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Search Bar -->
        <div class="relative w-full sm:w-80">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm bộ bài..."
            class="w-full px-4 py-2.5 pl-10 bg-white border-2 border-black rounded-xs text-xs font-bold uppercase placeholder:normal-case placeholder:text-neutral-400 focus:outline-hidden focus:border-[#C8102E]"
          />
          <svg class="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

      </div>

      <!-- Products Grid -->
      <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-16 bg-white border-2 border-black rounded-lg p-8 space-y-4 shadow-wnrs">
        <div class="text-3xl">🔍</div>
        <h3 class="text-xl font-black uppercase text-black">Không tìm thấy sản phẩm phù hợp</h3>
        <p class="text-xs text-neutral-500">Hãy thử tìm với từ khóa khác hoặc bỏ chọn bộ lọc danh mục.</p>
        <button
          @click="selectedCategory = 'Tất cả'; searchQuery = ''"
          class="px-6 py-2.5 bg-black hover:bg-[#C8102E] text-white text-xs font-black uppercase tracking-widest rounded-xs transition-colors cursor-pointer"
        >
          XEM LẠI TẤT CẢ
        </button>
      </div>

    </div>
  </div>
</template>
