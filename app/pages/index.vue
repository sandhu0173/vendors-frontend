<script setup lang="ts">
const { api } = useApi()

useSeoMeta({
  title: 'MarketHub - Multi-Vendor Marketplace',
  description: 'Discover thousands of products from verified vendors. Shop electronics, fashion, books, home & garden and more with the best deals on MarketHub.',
  ogTitle: 'MarketHub - Multi-Vendor Marketplace',
  ogDescription: 'Discover thousands of products from verified vendors. Best deals on electronics, fashion, books and more.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'MarketHub - Multi-Vendor Marketplace',
  twitterDescription: 'Discover thousands of products from verified vendors. Best deals every day.',
})

const { data: products, pending: loadingProducts } = await useAsyncData('featured-products', () =>
  api('/products?sort=created_at&dir=desc&per_page=8')
)

const { data: categories } = await useAsyncData('categories', () => api('/categories'))
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary-600 via-primary-700 to-indigo-800 overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div class="absolute bottom-10 right-10 w-96 h-96 bg-indigo-300 rounded-full blur-3xl"></div>
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div class="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          1000+ Products from 50+ Verified Vendors
        </div>
        <h1 class="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Your Ultimate<br/>
          <span class="text-primary-200">Shopping Destination</span>
        </h1>
        <p class="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
          Discover millions of products from verified vendors. Get the best deals on electronics, fashion, home goods and more.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/products" class="bg-white text-primary-700 hover:bg-primary-50 font-bold px-8 py-4 rounded-2xl text-lg transition-all hover:shadow-lg">
            Browse Products
          </NuxtLink>
          <NuxtLink to="/auth/register?role=vendor" class="bg-primary-500/30 backdrop-blur-sm text-white hover:bg-primary-500/50 font-bold px-8 py-4 rounded-2xl text-lg border border-white/20 transition-all">
            Start Selling
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div v-for="stat in [
            { value: '10K+', label: 'Products' },
            { value: '500+', label: 'Vendors' },
            { value: '50K+', label: 'Customers' },
            { value: '99%', label: 'Satisfaction' },
          ]" :key="stat.label">
            <div class="text-3xl font-extrabold text-primary-600 mb-1">{{ stat.value }}</div>
            <div class="text-sm text-gray-500 dark:text-gray-400">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Shop by Category</h2>
          <p class="text-gray-500 dark:text-gray-400 mt-1">Find what you're looking for</p>
        </div>
        <NuxtLink to="/products" class="text-primary-600 hover:text-primary-700 font-medium text-sm">View all →</NuxtLink>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        <NuxtLink
          v-for="cat in (categories as any[])"
          :key="cat.id"
          :to="`/products?category=${cat.slug}`"
          class="card p-6 flex flex-col items-center gap-3 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-md transition-all group cursor-pointer"
        >
          <div class="w-14 h-14 bg-primary-50 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-900/50 transition-colors">
            <svg class="w-7 h-7 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
            </svg>
          </div>
          <span class="text-sm font-semibold text-gray-700 dark:text-gray-200 text-center">{{ cat.name }}</span>
        </NuxtLink>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Latest Products</h2>
          <p class="text-gray-500 dark:text-gray-400 mt-1">Freshly added to our marketplace</p>
        </div>
        <NuxtLink to="/products" class="text-primary-600 hover:text-primary-700 font-medium text-sm">View all →</NuxtLink>
      </div>

      <UILoadingSpinner v-if="loadingProducts" />

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard
          v-for="product in (products as any)?.data"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>

    <!-- CTA - Become Vendor -->
    <section class="bg-gradient-to-r from-gray-900 to-primary-900 py-16">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">Start Selling Today</h2>
        <p class="text-gray-300 text-lg mb-8">Join hundreds of vendors earning on MarketHub. Easy setup, powerful tools.</p>
        <NuxtLink to="/auth/register?role=vendor" class="bg-primary-500 hover:bg-primary-400 text-white font-bold px-10 py-4 rounded-2xl text-lg transition-all hover:shadow-xl inline-block">
          Become a Vendor
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
