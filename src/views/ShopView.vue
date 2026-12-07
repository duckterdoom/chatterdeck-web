<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'

const selectedCategory = ref('Tất cả')
const searchQuery = ref('')

const categories = ['Tất cả', 'Bộ bài chính', 'Bộ bài chủ đề', 'Board Game', 'Phụ kiện', 'Combo']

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
  <div class="min-h-screen bg-[#FDFCFE] py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto space-y-10">
      
      <!-- Page Header -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-block px-4 py-1.5 bg-purple-100 text-[#7C3AED] text-xs font-black uppercase tracking-wider rounded-full">
          CỬA HÀNG CHÍNH THỨC
        </div>
        <h1 class="text-3xl sm:text-5xl font-black tracking-tight text-[#1E1B4B]">
          BỘ SƯU TẬP CHATTERDECK
        </h1>
        <p class="text-neutral-600 text-sm sm:text-base leading-relaxed">
          Mỗi lá bài một câu chuyện • Rút một lá, mở ngàn câu chuyện. Khám phá các phiên bản bộ bài kết nối bạn bè, tụ tập cà phê và tâm sự sâu sắc.
        </p>

        <!-- Free shipping notice banner -->
        <div class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-xs font-black uppercase tracking-wider rounded-2xl shadow-chatter">
          <span>🚀</span> MIỄN PHÍ GIAO HÀNG TOÀN QUỐC CHO ĐƠN TỪ 300.000₫
        </div>
      </div>

      <!-- Filters & Search Controls -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b-2 border-purple-100">
        
        <!-- Category Filter Buttons -->
        <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            class="px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl border-2 border-[#1E1B4B] transition-all cursor-pointer"
            :class="selectedCategory === cat 
              ? 'bg-[#7C3AED] text-white shadow-chatter' 
              : 'bg-white text-[#1E1B4B] hover:bg-purple-50'"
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
            class="w-full px-4 py-2.5 pl-10 bg-white border-2 border-[#1E1B4B] rounded-2xl text-xs font-bold placeholder:font-normal placeholder:text-neutral-400 focus:outline-hidden focus:border-[#7C3AED]"
          />
          <svg class="w-4 h-4 text-purple-400 absolute left-3.5 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <div v-else class="text-center py-16 bg-white border-2 border-[#1E1B4B] rounded-3xl p-8 space-y-4 shadow-chatter">
        <div class="text-3xl">🔍</div>
        <h3 class="text-xl font-black text-[#1E1B4B]">Không tìm thấy sản phẩm phù hợp</h3>
        <p class="text-xs text-neutral-500">Hãy thử tìm với từ khóa khác hoặc bấm xem lại tất cả sản phẩm.</p>
        <button
          @click="selectedCategory = 'Tất cả'; searchQuery = ''"
          class="px-6 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-colors cursor-pointer shadow-sm"
        >
          XEM LẠI TẤT CẢ
        </button>
      </div>

    </div>
  </div>
</template>
