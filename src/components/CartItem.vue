<script setup>
import { RouterLink } from 'vue-router'
import { formatCurrency } from '../data/products'

const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['updateQuantity', 'remove'])

const increment = () => {
  emit('updateQuantity', props.item.product.id, props.item.quantity + 1)
}

const decrement = () => {
  if (props.item.quantity > 1) {
    emit('updateQuantity', props.item.product.id, props.item.quantity - 1)
  } else {
    emit('remove', props.item.product.id)
  }
}

const removeItem = () => {
  emit('remove', props.item.product.id)
}
</script>

<template>
  <div class="py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-100 last:border-0">
    
    <!-- Product Info & Mini Visual -->
    <div class="flex items-center gap-4 flex-1">
      <RouterLink
        :to="`/product/${item.product.id}`"
        class="w-16 h-20 sm:w-18 sm:h-24 rounded-2xl border-2 border-[#1E1B4B] p-2 flex flex-col justify-between text-white shrink-0 shadow-sm transition-transform hover:scale-105"
        :class="item.product.gradient"
      >
        <span class="text-[8px] font-mono tracking-widest uppercase opacity-80">CD</span>
        <div class="text-[9px] font-black uppercase text-center line-clamp-2 leading-tight">
          {{ item.product.name.replace('ChatterDeck - ', '') }}
        </div>
        <span class="text-[8px] text-right font-mono uppercase">PASTEL</span>
      </RouterLink>

      <div class="space-y-1">
        <span class="text-[10px] font-black text-[#7C3AED] uppercase tracking-wider">
          {{ item.product.category }}
        </span>
        <RouterLink
          :to="`/product/${item.product.id}`"
          class="block text-sm sm:text-base font-black text-[#1E1B4B] hover:text-[#7C3AED] transition-colors"
        >
          {{ item.product.name }}
        </RouterLink>
        <div class="text-xs font-bold text-neutral-500 tabular-nums">
          {{ formatCurrency(item.product.price) }}
        </div>
      </div>
    </div>

    <!-- Controls: Quantity & Actions -->
    <div class="flex items-center justify-between w-full sm:w-auto gap-6 sm:gap-8 self-end sm:self-center">
      
      <!-- Quantity Incrementer -->
      <div class="flex items-center border-2 border-[#1E1B4B] bg-white rounded-xl">
        <button
          @click="decrement"
          class="w-8 h-8 flex items-center justify-center text-[#1E1B4B] hover:bg-purple-50 font-black cursor-pointer"
          title="Giảm số lượng"
        >
          -
        </button>
        <span class="w-8 text-center text-xs font-black text-[#1E1B4B] select-none">
          {{ item.quantity }}
        </span>
        <button
          @click="increment"
          class="w-8 h-8 flex items-center justify-center text-[#1E1B4B] hover:bg-purple-50 font-black cursor-pointer"
          title="Tăng số lượng"
        >
          +
        </button>
      </div>

      <!-- Item Total Price -->
      <div class="text-right min-w-[100px]">
        <div class="text-sm sm:text-base font-black text-[#1E1B4B]">
          {{ formatCurrency(item.product.price * item.quantity) }}
        </div>
        <div class="text-[10px] text-neutral-400 tabular-nums">
          {{ item.quantity }} x {{ formatCurrency(item.product.price) }}
        </div>
      </div>

      <!-- Remove Button -->
      <button
        @click="removeItem"
        class="p-2 text-neutral-400 hover:text-rose-500 transition-colors cursor-pointer"
        title="Xóa khỏi giỏ hàng"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>

    </div>

  </div>
</template>
