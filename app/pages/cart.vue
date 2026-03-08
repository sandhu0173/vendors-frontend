<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({ title: 'Shopping Cart' })

const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()

onMounted(() => cartStore.load())
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">Shopping Cart</h1>

    <UIEmptyState v-if="!cartStore.items.length" title="Your cart is empty" description="Browse our products and add something you love!">
      <NuxtLink to="/products" class="btn-primary mt-4">Continue Shopping</NuxtLink>
    </UIEmptyState>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Cart items -->
      <div class="lg:col-span-2 space-y-4">
        <div v-for="item in cartStore.items" :key="item.product_id" class="card p-4 flex items-center gap-4">
          <div class="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-xl flex-shrink-0 overflow-hidden">
            <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover"/>
            <div v-else class="w-full h-full flex items-center justify-center">
              <svg class="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
          </div>

          <div class="flex-1 min-w-0">
            <NuxtLink :to="`/products/${item.slug}`" class="font-semibold text-gray-900 dark:text-white hover:text-primary-600 line-clamp-1">
              {{ item.name }}
            </NuxtLink>
            <p class="text-primary-600 font-bold mt-1">${{ item.price }}</p>
          </div>

          <div class="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
            <button @click="cartStore.updateItem(item.product_id, item.quantity - 1)" :disabled="item.quantity <= 1"
              class="px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 disabled:opacity-30">−</button>
            <span class="px-3 py-2 font-semibold text-gray-900 dark:text-white min-w-[40px] text-center">{{ item.quantity }}</span>
            <button @click="cartStore.updateItem(item.product_id, item.quantity + 1)"
              class="px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600">+</button>
          </div>

          <p class="font-bold text-gray-900 dark:text-white w-20 text-right">${{ (item.price * item.quantity).toFixed(2) }}</p>

          <button @click="cartStore.removeItem(item.product_id)" class="p-2 text-gray-400 hover:text-red-500 transition-colors ml-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Order summary -->
      <div class="lg:col-span-1">
        <div class="card p-6 sticky top-24">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>
          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal ({{ cartStore.count }} items)</span>
              <span>${{ cartStore.total }}</span>
            </div>
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Shipping</span>
              <span :class="cartStore.total >= 100 ? 'text-green-600' : ''">
                {{ cartStore.total >= 100 ? 'Free' : '$10.00' }}
              </span>
            </div>
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Tax (10%)</span>
              <span>${{ (cartStore.total * 0.1).toFixed(2) }}</span>
            </div>
            <div class="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between font-bold text-gray-900 dark:text-white text-lg">
              <span>Total</span>
              <span>${{ (cartStore.total + (cartStore.total >= 100 ? 0 : 10) + cartStore.total * 0.1).toFixed(2) }}</span>
            </div>
          </div>

          <NuxtLink v-if="authStore.isLoggedIn" to="/checkout" class="btn-primary w-full justify-center py-3">
            Proceed to Checkout
          </NuxtLink>
          <NuxtLink v-else to="/auth/login?redirect=/checkout" class="btn-primary w-full justify-center py-3">
            Login to Checkout
          </NuxtLink>

          <NuxtLink to="/products" class="btn-secondary w-full justify-center py-3 mt-3 text-sm">
            Continue Shopping
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
