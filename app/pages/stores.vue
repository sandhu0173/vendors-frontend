<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({
  title: 'All Stores',
  description: 'Browse all verified vendor stores on MarketHub. Discover unique products from hundreds of trusted sellers.',
  ogTitle: 'All Stores | MarketHub',
  ogDescription: 'Browse all verified vendor stores on MarketHub. Discover unique products from hundreds of trusted sellers.',
  ogType: 'website',
  twitterCard: 'summary',
})

const { api } = useApi()
const { data: vendors, pending } = await useAsyncData('vendors', () => api('/vendors'))
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">All Stores</h1>
      <p class="text-gray-500 dark:text-gray-400 mt-1">Discover verified vendors on MarketHub</p>
    </div>

    <UILoadingSpinner v-if="pending"/>
    <UIEmptyState v-else-if="!(vendors as any)?.data?.length" title="No stores found" description="No approved vendors yet."/>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink v-for="vendor in (vendors as any).data" :key="vendor.id" :to="`/store/${vendor.slug}`"
        class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
        <div class="flex items-center gap-4 mb-4">
          <div class="w-16 h-16 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex-shrink-0 overflow-hidden">
            <img v-if="vendor.logo" :src="vendor.logo" :alt="vendor.store_name" class="w-full h-full object-cover"/>
            <div v-else class="w-full h-full flex items-center justify-center">
              <span class="text-2xl font-bold text-primary-600">{{ vendor.store_name?.charAt(0) }}</span>
            </div>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">{{ vendor.store_name }}</h3>
            <p class="text-sm text-gray-500">{{ vendor.products_count }} products</p>
          </div>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{{ vendor.description || 'Quality products from verified vendor.' }}</p>
        <div class="mt-4 flex items-center text-primary-600 dark:text-primary-400 text-sm font-medium">
          Visit Store
          <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
          </svg>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
