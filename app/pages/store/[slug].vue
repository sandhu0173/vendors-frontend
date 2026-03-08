<script setup lang="ts">
const route = useRoute()
const { api } = useApi()

const { data: vendor, error } = await useAsyncData(`vendor-${route.params.slug}`, () =>
  api(`/vendors/${route.params.slug}`)
)

if (error.value) throw createError({ statusCode: 404, statusMessage: 'Store not found' })
const v = computed(() => vendor.value as any)

useSeoMeta({
  title: () => `${v.value?.store_name} - Store`,
  description: () => v.value?.description || `Shop verified products from ${v.value?.store_name} on MarketHub.`,
  ogTitle: () => `${v.value?.store_name} | MarketHub`,
  ogDescription: () => v.value?.description || `Shop verified products from ${v.value?.store_name} on MarketHub.`,
  ogType: 'website',
  twitterCard: 'summary',
  twitterTitle: () => `${v.value?.store_name} | MarketHub`,
  twitterDescription: () => v.value?.description || `Shop verified products from ${v.value?.store_name}.`,
})
</script>

<template>
  <div v-if="v">
    <!-- Store Banner -->
    <div class="h-48 bg-gradient-to-r from-primary-600 to-indigo-700 relative overflow-hidden">
      <img v-if="v.banner" :src="v.banner" alt="Store banner" class="w-full h-full object-cover opacity-50"/>
      <div class="absolute inset-0 flex items-end">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-0 w-full">
          <div class="flex items-end gap-6 translate-y-8">
            <div class="w-24 h-24 bg-white rounded-2xl shadow-lg overflow-hidden flex-shrink-0 border-4 border-white">
              <img v-if="v.logo" :src="v.logo" :alt="v.store_name" class="w-full h-full object-cover"/>
              <div v-else class="w-full h-full flex items-center justify-center bg-primary-50">
                <span class="text-3xl font-bold text-primary-600">{{ v.store_name?.charAt(0) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
      <div class="flex items-start justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 dark:text-white">{{ v.store_name }}</h1>
          <p class="text-gray-500 dark:text-gray-400 mt-2 max-w-2xl">{{ v.description }}</p>
          <div class="flex items-center gap-4 mt-3 text-sm text-gray-500">
            <span>{{ v.products?.length || 0 }} Products</span>
          </div>
        </div>
        <span class="badge-success">Verified Store</span>
      </div>

      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-6">Products</h2>
      <UIEmptyState v-if="!v.products?.length" title="No products yet" description="This store hasn't listed any products yet."/>
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <ProductCard v-for="product in v.products" :key="product.id" :product="product"/>
      </div>
    </div>
  </div>
</template>
