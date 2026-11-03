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
  <div class="group relative flex flex-col bg-white rounded-lg border-2 border-black hover:shadow-wnrs transition-all duration-200 overflow-hidden">
    
    <!-- Top Box Mockup Visual Link -->
    <RouterLink :to="`/product/${product.id}`" class="relative block h-72 sm:h-80 bg-neutral-100 p-6 flex items-center justify-center border-b-2 border-black overflow-hidden">
      
      <!-- Badge Sticker -->
      <div v-if="product.badge" class="absolute top-3 left-3 z-10">
        <span class="inline-flex items-center px-2.5 py-1 text-[10px] font-black uppercase tracking-widest bg-[#C8102E] text-white rounded-xs shadow-xs">
          {{ product.badge }}
        </span>
      </div>

      <!-- Card Count Tag -->
      <div class="absolute top-3 right-3 z-10">
        <span class="inline-flex items-center px-2 py-0.5 text-[10px] font-mono font-bold bg-black text-white rounded-xs">
          {{ product.cardCount }}
        </span>
      </div>

      <!-- 3D Box Mockup inspired by WNRS packaging -->
      <div class="relative w-44 sm:w-48 h-56 sm:h-60 transform group-hover:scale-105 transition-transform duration-300">
        <!-- Back Depth Shadow -->
        <div class="absolute inset-0 rounded-lg bg-black/30 transform translate-x-2 translate-y-2 blur-[1px]"></div>
        
        <!-- Main Card Box Container -->
        <div class="absolute inset-0 rounded-lg border-2 border-black p-5 flex flex-col justify-between text-white shadow-xl transition-all"
             :class="product.gradient">
          
          <div class="flex justify-between items-center text-[9px] font-mono tracking-widest uppercase opacity-90">
            <span>CHATTERDECK</span>
            <span>WNRS</span>
          </div>

          <div class="text-center my-auto px-1 space-y-2">
            <div class="w-8 h-0.5 bg-white mx-auto"></div>
            <h4 class="text-base sm:text-lg font-black uppercase tracking-tight leading-tight">
              {{ product.name.replace('ChatterDeck - ', '').replace('ChatterDeck ', '') }}
            </h4>
            <div class="inline-block bg-white text-black px-2 py-0.5 text-[8px] font-black uppercase tracking-widest rounded-xs">
              FEELINGS MAY ARISE
            </div>
          </div>

          <div class="pt-2 border-t border-white/30 flex justify-between items-center text-[9px] font-mono uppercase opacity-90">
            <span>{{ product.players }}</span>
            <span>{{ product.age }}</span>
          </div>
        </div>
      </div>

    </RouterLink>

    <!-- Product Info Section -->
    <div class="p-5 flex flex-col flex-1 justify-between bg-white space-y-4">
      <div class="space-y-1.5">
        <div class="flex items-center justify-between text-xs text-neutral-500 font-mono">
          <span class="uppercase font-bold text-[#C8102E]">{{ product.category }}</span>
          <span class="flex items-center gap-1 text-black font-bold">★ {{ product.rating }} ({{ product.reviewCount }})</span>
        </div>

        <RouterLink :to="`/product/${product.id}`" class="block group-hover:text-[#C8102E] transition-colors">
          <h3 class="text-base sm:text-lg font-black text-black tracking-tight uppercase leading-snug">
            {{ product.name }}
          </h3>
        </RouterLink>

        <p class="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
          {{ product.description }}
        </p>
      </div>

      <!-- Price & Add to Cart Action -->
      <div class="pt-3 border-t border-black/10 flex items-center justify-between gap-3">
        <div class="flex flex-col">
          <span class="text-base sm:text-lg font-black text-black tracking-tight">
            {{ formatCurrency(product.price) }}
          </span>
          <span v-if="product.originalPrice" class="text-xs text-neutral-400 line-through">
            {{ formatCurrency(product.originalPrice) }}
          </span>
        </div>

        <button
          @click="handleAddToCart"
          class="px-4 py-2.5 bg-black hover:bg-[#C8102E] text-white text-xs font-black uppercase tracking-wider rounded-xs transition-colors duration-150 flex items-center gap-1.5 cursor-pointer"
        >
          <span>+ THÊM</span>
        </button>
      </div>
    </div>

  </div>
</template>
