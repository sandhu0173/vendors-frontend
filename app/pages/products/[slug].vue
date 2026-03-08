<script setup lang="ts">
const { api } = useApi()
const route = useRoute()
const cartStore = useCartStore()
const authStore = useAuthStore()

const { data: product, error } = await useAsyncData(`product-${route.params.slug}`, () =>
  api(`/products/${route.params.slug}`)
)

if (error.value) throw createError({ statusCode: 404, statusMessage: 'Product not found' })

const p = computed(() => product.value as any)

useSeoMeta({
  title: () => p.value?.meta_title || p.value?.name,
  description: () => p.value?.meta_description || p.value?.description,
  ogTitle: () => p.value?.name,
  ogDescription: () => p.value?.meta_description || p.value?.description,
  ogImage: () => p.value?.images?.[0] ?? undefined,
  ogType: 'product',
  twitterCard: 'summary_large_image',
  twitterTitle: () => p.value?.name,
  twitterDescription: () => p.value?.meta_description || p.value?.description,
  twitterImage: () => p.value?.images?.[0] ?? undefined,
})

useHead({
  script: computed(() => p.value ? [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.value.name,
      description: p.value.description,
      image: p.value.images ?? [],
      sku: p.value.sku,
      brand: { '@type': 'Brand', name: p.value.vendor?.store_name },
      offers: {
        '@type': 'Offer',
        price: p.value.price,
        priceCurrency: 'USD',
        availability: p.value.stock_quantity > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      },
      ...(p.value.reviews_count > 0 && {
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: p.value.average_rating,
          reviewCount: p.value.reviews_count,
        },
      }),
    }),
  }] : []),
})

const quantity = ref(1)
const selectedImage = ref(0)
const adding = ref(false)

function addToCart() {
  cartStore.addItem(p.value.id, quantity.value, {
    name: p.value.name,
    price: p.value.price,
    image: p.value.images?.[0] ?? null,
    slug: p.value.slug,
    vendor_id: p.value.vendor_id,
  })
}
</script>

<template>
  <div v-if="p" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <!-- Breadcrumbs -->
    <nav class="flex items-center gap-2 text-sm text-gray-500 mb-8">
      <NuxtLink to="/" class="hover:text-primary-600">Home</NuxtLink>
      <span>/</span>
      <NuxtLink to="/products" class="hover:text-primary-600">Products</NuxtLink>
      <span v-if="p.category">/</span>
      <NuxtLink v-if="p.category" :to="`/products?category=${p.category.slug}`" class="hover:text-primary-600">{{ p.category.name }}</NuxtLink>
      <span>/</span>
      <span class="text-gray-900 dark:text-white font-medium truncate">{{ p.name }}</span>
    </nav>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
      <!-- Images -->
      <div class="space-y-4">
        <div class="aspect-square bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden">
          <img v-if="p.images?.[selectedImage]" :src="p.images[selectedImage]" :alt="p.name" class="w-full h-full object-cover"/>
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-24 h-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
          </div>
        </div>
        <div v-if="p.images?.length > 1" class="flex gap-3">
          <button v-for="(img, i) in p.images" :key="i" @click="selectedImage = Number(i)"
            class="w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors"
            :class="selectedImage === Number(i) ? 'border-primary-500' : 'border-gray-200 dark:border-gray-700'">
            <img :src="img" :alt="`Image ${Number(i)+1}`" class="w-full h-full object-cover"/>
          </button>
        </div>
      </div>

      <!-- Product Info -->
      <div>
        <div class="flex items-start justify-between mb-3">
          <div>
            <span v-if="p.category" class="text-sm text-primary-600 dark:text-primary-400 font-medium">{{ p.category.name }}</span>
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white mt-1">{{ p.name }}</h1>
          </div>
          <span :class="p.stock_quantity > 0 ? 'badge-success' : 'badge-danger'">
            {{ p.stock_quantity > 0 ? 'In Stock' : 'Out of Stock' }}
          </span>
        </div>

        <!-- Vendor -->
        <NuxtLink v-if="p.vendor" :to="`/store/${p.vendor.slug}`"
          class="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-4">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
          by {{ p.vendor.store_name }}
        </NuxtLink>

        <!-- Rating -->
        <div class="flex items-center gap-3 mb-6">
          <div class="flex">
            <svg v-for="i in 5" :key="i"
              :class="i <= Math.round(p.average_rating) ? 'text-yellow-400' : 'text-gray-200 dark:text-gray-600'"
              class="w-5 h-5 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <span class="text-sm text-gray-500">{{ p.average_rating }} ({{ p.reviews_count }} reviews)</span>
        </div>

        <!-- Price -->
        <div class="flex items-center gap-4 mb-6">
          <span class="text-4xl font-extrabold text-gray-900 dark:text-white">${{ p.price }}</span>
          <span v-if="p.compare_price" class="text-xl text-gray-400 line-through">${{ p.compare_price }}</span>
          <span v-if="p.compare_price" class="badge-danger text-sm">
            Save {{ Math.round((1 - p.price / p.compare_price) * 100) }}%
          </span>
        </div>

        <!-- Description -->
        <p class="text-gray-600 dark:text-gray-400 mb-8">{{ p.description }}</p>

        <!-- Add to cart -->
        <div class="flex items-center gap-4 mb-6">
          <div class="flex items-center border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
            <button @click="quantity = Math.max(1, quantity - 1)" class="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400">−</button>
            <span class="px-4 py-3 font-semibold text-gray-900 dark:text-white min-w-[50px] text-center">{{ quantity }}</span>
            <button @click="quantity = Math.min(p.stock_quantity, quantity + 1)" class="px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400">+</button>
          </div>
          <button @click="addToCart" :disabled="adding || p.stock_quantity === 0" class="btn-primary flex-1 py-3 text-base">
            <svg v-if="!adding" class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
            {{ adding ? 'Adding...' : 'Add to Cart' }}
          </button>
        </div>

        <!-- Stock info -->
        <p v-if="p.stock_quantity > 0 && p.stock_quantity <= 10" class="text-orange-600 dark:text-orange-400 text-sm font-medium">
          Only {{ p.stock_quantity }} left in stock!
        </p>
      </div>
    </div>

    <!-- Full Description -->
    <div v-if="p.full_description" class="card p-8 mb-12">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Product Details</h2>
      <div class="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400" v-html="p.full_description"></div>
    </div>

    <!-- Reviews -->
    <div>
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Customer Reviews</h2>
      <div v-if="p.reviews?.length" class="space-y-4">
        <div v-for="review in p.reviews" :key="review.id" class="card p-6">
          <div class="flex items-start justify-between mb-3">
            <div>
              <div class="flex items-center gap-2 mb-1">
                <div class="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                  <span class="text-primary-700 dark:text-primary-300 font-semibold text-xs">{{ review.user?.name?.charAt(0) }}</span>
                </div>
                <span class="font-semibold text-gray-900 dark:text-white">{{ review.user?.name }}</span>
                <span v-if="review.is_verified" class="badge-success">Verified Purchase</span>
              </div>
              <div class="flex">
                <svg v-for="i in 5" :key="i"
                  :class="i <= review.rating ? 'text-yellow-400' : 'text-gray-200 dark:text-gray-600'"
                  class="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <span class="text-sm text-gray-400">{{ new Date(review.created_at).toLocaleDateString() }}</span>
          </div>
          <h4 v-if="review.title" class="font-semibold text-gray-900 dark:text-white mb-1">{{ review.title }}</h4>
          <p class="text-gray-600 dark:text-gray-400">{{ review.comment }}</p>
        </div>
      </div>
      <UIEmptyState v-else title="No reviews yet" description="Be the first to review this product!" />
    </div>
  </div>
</template>
