<script setup>
import { RouterLink } from 'vue-router'
import { formatCurrency } from '../data/products'
import { useCart } from '../composables/useCart'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const { addToCart } = useCart()

const handleAddToCart = (e) => {
  e.preventDefault()
  e.stopPropagation()
  addToCart(props.product, 1)
}
</script>

<template>
  <div class="group relative flex flex-col bg-white rounded-3xl border border-purple-100/80 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1.5">
    
    <!-- Top Visual / Stylized CSS Card Representation -->
    <RouterLink :to="`/product/${product.id}`" class="relative block h-64 sm:h-72 overflow-hidden bg-slate-50 p-6 flex items-center justify-center">
      
      <!-- Subtle Background Pattern -->
      <div class="absolute inset-0 bg-radial from-violet-100/40 to-transparent"></div>

      <!-- Badge (if available) -->
      <div v-if="product.badge" class="absolute top-4 left-4 z-10">
        <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-pink-500 text-white shadow-sm">
          {{ product.badge }}
        </span>
      </div>

      <!-- Category Tag -->
      <div class="absolute top-4 right-4 z-10">
        <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/90 backdrop-blur-xs text-slate-700 shadow-xs border border-slate-100">
          {{ product.category }}
        </span>
      </div>

      <!-- CSS Stylized Deck Visual -->
      <div class="relative w-40 sm:w-44 h-52 sm:h-56 transform group-hover:scale-105 transition-transform duration-500">
        <!-- Back Stacked Shadow Card -->
        <div class="absolute inset-0 rounded-2xl bg-slate-800/20 transform rotate-6 translate-y-2 translate-x-2 blur-[1px]"></div>
        
        <!-- Second Stacked Card -->
        <div class="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-80 transform -rotate-4 translate-y-1 -translate-x-1 border border-white/40"
             :class="product.gradient">
        </div>

        <!-- Main Card Face -->
        <div class="absolute inset-0 rounded-2xl bg-gradient-to-br shadow-xl p-5 flex flex-col justify-between text-white border-2 border-white/30"
             :class="product.gradient">
          <div class="flex justify-between items-center text-[10px] font-mono tracking-widest opacity-90 uppercase">
            <span>ChatterDeck</span>
            <span>{{ product.cardCount }}</span>
          </div>

          <div class="text-center my-auto">
            <div class="w-10 h-10 mx-auto rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-lg mb-2 shadow-inner">
              🎴
            </div>
            <p class="text-sm font-black tracking-tight leading-tight line-clamp-2">
              {{ product.name }}
            </p>
          </div>

          <div class="pt-2 border-t border-white/20 flex justify-between items-center text-[10px] font-medium opacity-90">
            <span>{{ product.players }}</span>
            <span>{{ product.age }}</span>
          </div>
        </div>
      </div>

    </RouterLink>

    <!-- Product Info Section -->
    <div class="p-6 flex flex-col flex-1 justify-between bg-white">
      <div>
        <div class="flex items-center gap-1.5 text-xs text-amber-500 mb-1 font-semibold">
          <span>★</span>
          <span>{{ product.rating }}</span>
          <span class="text-slate-400 font-normal">({{ product.reviewCount }} đánh giá)</span>
        </div>

        <RouterLink :to="`/product/${product.id}`" class="block group-hover:text-violet-600 transition-colors">
          <h3 class="text-lg font-bold text-slate-900 tracking-tight leading-snug">
            {{ product.name }}
          </h3>
        </RouterLink>

        <p class="text-xs sm:text-sm text-slate-500 mt-2 line-clamp-2 leading-relaxed">
          {{ product.description }}
        </p>
      </div>

      <!-- Price & Actions -->
      <div class="pt-5 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <div class="text-lg sm:text-xl font-black text-violet-700">
            {{ formatCurrency(product.price) }}
          </div>
          <div v-if="product.originalPrice" class="text-xs text-slate-400 line-through">
            {{ formatCurrency(product.originalPrice) }}
          </div>
        </div>

        <button
          @click="handleAddToCart"
          class="px-4 py-2.5 rounded-full bg-violet-600 hover:bg-violet-700 active:scale-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-violet-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
          title="Thêm vào giỏ hàng"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          <span>Thêm</span>
        </button>
      </div>

    </div>

  </div>
</template>

