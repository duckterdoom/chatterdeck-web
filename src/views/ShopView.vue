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
  <div class="min-h-screen bg-[#FAF5FF] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
      
      <!-- Page Header -->
      <div class="text-center max-w-2xl mx-auto space-y-4">
        <span class="text-xs font-bold uppercase tracking-widest text-pink-600">
          .Cửa hàng chính hãng
        </span>
        <h1 class="text-4xl sm:text-5xl font-black text-[#1E1B4B] tracking-tight">
          Bộ Sưu Tập ChatterDeck
        </h1>
        <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
          Khám phá trọn vẹn các phiên bản thẻ bài được thiết kế để kết nối bạn bè, đồng nghiệp và người thương.
        </p>

        <!-- Free shipping notice pill -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100/80 border border-violet-200 text-violet-800 text-xs sm:text-sm font-semibold">
          <span>🚀</span> Miễn phí giao hàng toàn quốc cho đơn hàng từ 500.000₫
        </div>
      </div>

      <!-- Filters & Search Controls -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-purple-100">
        
        <!-- Category Filter Buttons -->
        <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer"
            :class="selectedCategory === cat 
              ? 'bg-violet-600 text-white shadow-md shadow-violet-500/20' 
              : 'bg-white text-slate-700 hover:bg-purple-50 border border-purple-100'"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Search Bar -->
        <div class="relative w-full sm:w-72">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Tìm kiếm bộ bài..."
            class="w-full px-4 py-2.5 pl-10 rounded-full bg-white border border-purple-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-violet-500 shadow-xs"
          />
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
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
      <div v-else class="text-center py-20 bg-white rounded-3xl border border-purple-100 p-8 space-y-4">
        <div class="text-4xl">🔍</div>
        <h3 class="text-xl font-bold text-slate-800">Không tìm thấy sản phẩm phù hợp</h3>
        <p class="text-sm text-slate-500">Hãy thử tìm với từ khóa khác hoặc bỏ chọn bộ lọc danh mục.</p>
        <button
          @click="selectedCategory = 'Tất cả'; searchQuery = ''"
          class="px-6 py-2.5 rounded-full bg-violet-600 text-white text-sm font-bold shadow-md hover:bg-violet-700 transition-all cursor-pointer"
        >
          Xem lại tất cả
        </button>
      </div>

    </div>
  </div>
</template>

