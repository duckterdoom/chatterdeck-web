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
  <div class="group relative flex flex-col bg-white rounded-3xl border-2 border-[#1E1B4B] hover:shadow-chatter transition-all duration-200 overflow-hidden">
    
    <!-- Top Box Mockup Visual Link -->
    <RouterLink :to="`/product/${product.id}`" class="relative block h-72 sm:h-80 bg-gradient-to-b from-[#F5F3FF] to-[#FAF8FF] p-4 flex items-center justify-center border-b-2 border-[#1E1B4B] overflow-hidden group/img">
      
      <!-- Badge Sticker -->
      <div v-if="product.badge" class="absolute top-3 left-3 z-10">
        <span class="inline-flex items-center px-3 py-1 text-[10px] font-black uppercase tracking-wider bg-[#7C3AED] text-white rounded-full shadow-sm">
          {{ product.badge }}
        </span>
      </div>

      <!-- Card Count Tag -->
      <div class="absolute top-3 right-3 z-10">
        <span class="inline-flex items-center px-2.5 py-1 text-[10px] font-bold bg-[#1E1B4B] text-white rounded-full">
          {{ product.cardCount }}
        </span>
      </div>

      <!-- Real Product Photograph -->
      <div v-if="product.image" class="relative w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-white">
        <img
          :src="product.image"
          :alt="product.name"
          class="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-purple-950/20 via-transparent to-transparent pointer-events-none rounded-2xl"></div>
      </div>

      <!-- Fallback 3D Box Mockup for ChatterDeck packaging -->
      <div v-else class="relative w-44 sm:w-48 h-56 sm:h-60 transform group-hover:scale-105 transition-transform duration-300">
        <!-- Back Depth Shadow -->
        <div class="absolute inset-0 rounded-2xl bg-purple-900/20 transform translate-x-2 translate-y-2 blur-[1px]"></div>
        
        <!-- Main Card Box Container -->
        <div class="absolute inset-0 rounded-2xl border-2 border-[#1E1B4B] p-5 flex flex-col justify-between text-white shadow-xl transition-all"
             :class="product.gradient">
          
          <div class="flex justify-between items-center text-[9px] font-mono tracking-widest uppercase opacity-90">
            <span>CHATTERDECK</span>
            <span>MỖI LÁ BÀI</span>
          </div>

          <div class="text-center my-auto px-1 space-y-2">
            <img
              src="/logo.jpg"
              alt="ChatterDeck Logo"
              class="w-10 h-10 mx-auto rounded-xl object-cover border border-white/50 shadow-xs bg-white"
            />
            <h4 class="text-base sm:text-lg font-black tracking-tight leading-tight">
              {{ product.name.replace('ChatterDeck - ', '') }}
            </h4>
            <div class="inline-block bg-white text-[#7C3AED] px-2 py-0.5 text-[8px] font-black uppercase tracking-wider rounded-full shadow-xs">
              MỞ NGÀN CÂU CHUYỆN
            </div>
          </div>

          <div class="pt-2 border-t border-white/30 flex justify-between items-center text-[9px] font-mono uppercase opacity-90">
            <span>👥 {{ product.players }}</span>
            <span>⏱️ {{ product.duration }}</span>
          </div>
        </div>
      </div>

    </RouterLink>

    <!-- Product Info Section -->
    <div class="p-5 flex flex-col flex-1 justify-between bg-white space-y-4">
      <div class="space-y-2">
        <div class="flex items-center justify-between text-xs text-neutral-500">
          <span class="uppercase font-extrabold tracking-wide text-[#7C3AED]">{{ product.category }}</span>
          <span class="flex items-center gap-1 text-[#1E1B4B] font-bold tabular-nums">★ {{ product.rating }} ({{ product.reviewCount }})</span>
        </div>

        <RouterLink :to="`/product/${product.id}`" class="block group-hover:text-[#7C3AED] transition-colors">
          <h3 class="text-base sm:text-lg font-black text-[#1E1B4B] tracking-tight leading-snug line-clamp-2 min-h-[3.1rem]">
            {{ product.name }}
          </h3>
        </RouterLink>

        <p class="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
          {{ product.description }}
        </p>
      </div>

      <!-- Price & Add to Cart Action -->
      <div class="pt-3 border-t border-purple-100 flex items-center justify-between gap-2">
        <div class="flex flex-col shrink-0">
          <span class="text-base sm:text-lg font-black text-[#1E1B4B] tracking-tight tabular-nums">
            {{ formatCurrency(product.price) }}
          </span>
          <span v-if="product.originalPrice" class="text-xs text-neutral-400 line-through tabular-nums">
            {{ formatCurrency(product.originalPrice) }}
          </span>
        </div>

        <button
          @click="handleAddToCart"
          class="px-3.5 sm:px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-[11px] sm:text-xs font-black uppercase tracking-wide rounded-xl shadow-sm hover:shadow-chatter transition-all cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <span>+ THÊM VÀO GIỎ</span>
        </button>
      </div>
    </div>

  </div>
</template>
