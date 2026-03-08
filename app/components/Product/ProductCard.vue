<script setup lang="ts">
interface Product {
  id: number
  name: string
  slug: string
  price: number
  compare_price?: number
  images?: string[]
  average_rating: number
  reviews_count: number
  stock_quantity: number
  vendor?: { store_name: string; slug: string }
  category?: { name: string }
}

const props = defineProps<{ product: Product }>()

const cartStore = useCartStore()
const adding = ref(false)

async function addToCart() {
  adding.value = true
  try {
    cartStore.addItem(props.product.id, 1, {
      name: props.product.name,
      price: props.product.price,
      image: props.product.images?.[0] ?? null,
      slug: props.product.slug,
      vendor_id: (props.product as any).vendor_id,
    })
  } finally {
    adding.value = false
  }
}

const discount = computed(() => {
  if (props.product.compare_price && props.product.compare_price > props.product.price) {
    return Math.round((1 - props.product.price / props.product.compare_price) * 100)
  }
  return 0
})
</script>

<template>
  <div class="card group overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
    <!-- Image -->
    <div class="relative overflow-hidden bg-gray-100 dark:bg-gray-700 aspect-square">
      <NuxtLink :to="`/products/${product.slug}`">
        <img
          v-if="product.images?.[0]"
          :src="product.images[0]"
          :alt="product.name"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div v-else class="w-full h-full flex items-center justify-center">
          <svg class="w-16 h-16 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
          </svg>
        </div>
      </NuxtLink>

      <!-- Discount badge -->
      <div v-if="discount > 0" class="absolute top-3 left-3">
        <span class="badge bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">-{{ discount }}%</span>
      </div>

      <!-- Out of stock overlay -->
      <div v-if="product.stock_quantity === 0"
        class="absolute inset-0 bg-black/50 flex items-center justify-center">
        <span class="text-white font-semibold text-sm bg-black/70 px-3 py-1 rounded-lg">Out of Stock</span>
      </div>
    </div>

    <!-- Content -->
    <div class="p-4">
      <!-- Category & Vendor -->
      <div class="flex items-center justify-between mb-2">
        <span v-if="product.category" class="text-xs text-primary-600 dark:text-primary-400 font-medium">
          {{ product.category.name }}
        </span>
        <NuxtLink v-if="product.vendor" :to="`/store/${product.vendor.slug}`"
          class="text-xs text-gray-500 hover:text-primary-600 truncate max-w-[120px]">
          {{ product.vendor.store_name }}
        </NuxtLink>
      </div>

      <!-- Product name -->
      <NuxtLink :to="`/products/${product.slug}`">
        <h3 class="font-semibold text-gray-900 dark:text-white line-clamp-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-2">
          {{ product.name }}
        </h3>
      </NuxtLink>

      <!-- Rating -->
      <div class="flex items-center gap-1 mb-3">
        <div class="flex">
          <svg v-for="i in 5" :key="i" :class="i <= Math.round(product.average_rating) ? 'text-yellow-400' : 'text-gray-200 dark:text-gray-600'"
            class="w-4 h-4 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
          </svg>
        </div>
        <span class="text-xs text-gray-500">({{ product.reviews_count }})</span>
      </div>

      <!-- Price & Add to cart -->
      <div class="flex items-center justify-between">
        <div>
          <span class="text-xl font-bold text-gray-900 dark:text-white">${{ product.price }}</span>
          <span v-if="discount > 0" class="text-sm text-gray-400 line-through ml-2">${{ product.compare_price }}</span>
        </div>
        <button
          @click="addToCart"
          :disabled="adding || product.stock_quantity === 0"
          class="p-2.5 bg-primary-600 text-white rounded-xl hover:bg-primary-700 active:bg-primary-800 transition-colors disabled:opacity-50"
        >
          <svg v-if="!adding" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/>
          </svg>
          <svg v-else class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
