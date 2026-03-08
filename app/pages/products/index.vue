<script setup lang="ts">
definePageMeta({ layout: 'default' })

const { api } = useApi()
const route = useRoute()
const router = useRouter()

const search = ref((route.query.search as string) || '')
const category = ref((route.query.category as string) || '')
const minPrice = ref((route.query.min_price as string) || '')
const maxPrice = ref((route.query.max_price as string) || '')
const sort = ref((route.query.sort as string) || 'created_at')
const page = ref(Number(route.query.page) || 1)

useSeoMeta({
  title: 'All Products',
  description: 'Browse thousands of products from verified vendors. Filter by category, price, and rating. Find the best deals on MarketHub.',
  ogTitle: 'All Products | MarketHub',
  ogDescription: 'Browse thousands of products from verified vendors. Filter by category, price, and rating.',
  ogType: 'website',
  twitterCard: 'summary',
  twitterTitle: 'All Products | MarketHub',
  twitterDescription: 'Browse thousands of products from verified vendors on MarketHub.',
})

const { data: categories } = await useAsyncData('cats', () => api('/categories'))

const queryParams = computed(() => ({
  ...(search.value && { search: search.value }),
  ...(category.value && { category: category.value }),
  ...(minPrice.value && { min_price: minPrice.value }),
  ...(maxPrice.value && { max_price: maxPrice.value }),
  sort: sort.value,
  page: page.value,
}))

const { data: products, pending, refresh } = await useAsyncData(
  'products',
  () => api('/products', { params: queryParams.value }),
  { watch: [queryParams] }
)

function applyFilters() {
  page.value = 1
  router.push({ query: queryParams.value })
}

function clearFilters() {
  search.value = ''
  category.value = ''
  minPrice.value = ''
  maxPrice.value = ''
  sort.value = 'created_at'
  page.value = 1
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white">All Products</h1>
      <p class="text-gray-500 dark:text-gray-400 mt-1">
        {{ (products as any)?.total || 0 }} products available
      </p>
    </div>

    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Sidebar Filters -->
      <aside class="lg:w-64 flex-shrink-0">
        <div class="card p-6 space-y-6 sticky top-24">
          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Search</h3>
            <input v-model="search" type="text" placeholder="Search products..." class="input" @input="applyFilters"/>
          </div>

          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Category</h3>
            <select v-model="category" class="input" @change="applyFilters">
              <option value="">All Categories</option>
              <option v-for="cat in (categories as any[])" :key="cat.id" :value="cat.slug">{{ cat.name }}</option>
            </select>
          </div>

          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Price Range</h3>
            <div class="flex gap-2">
              <input v-model="minPrice" type="number" placeholder="Min" class="input text-sm" @change="applyFilters"/>
              <input v-model="maxPrice" type="number" placeholder="Max" class="input text-sm" @change="applyFilters"/>
            </div>
          </div>

          <div>
            <h3 class="font-semibold text-gray-900 dark:text-white mb-3">Sort By</h3>
            <select v-model="sort" class="input" @change="applyFilters">
              <option value="created_at">Newest</option>
              <option value="price">Price: Low to High</option>
              <option value="average_rating">Top Rated</option>
            </select>
          </div>

          <button @click="clearFilters" class="btn-secondary w-full text-sm">Clear Filters</button>
        </div>
      </aside>

      <!-- Products Grid -->
      <div class="flex-1">
        <UILoadingSpinner v-if="pending" />

        <UIEmptyState
          v-else-if="!(products as any)?.data?.length"
          title="No products found"
          description="Try adjusting your filters or search query."
        />

        <template v-else>
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            <ProductCard v-for="product in (products as any).data" :key="product.id" :product="product"/>
          </div>

          <!-- Pagination -->
          <div class="flex items-center justify-between">
            <p class="text-sm text-gray-500">
              Page {{ (products as any).current_page }} of {{ (products as any).last_page }}
            </p>
            <div class="flex gap-2">
              <button
                @click="page--; applyFilters()"
                :disabled="(products as any).current_page === 1"
                class="btn-secondary text-sm py-2 px-4 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                @click="page++; applyFilters()"
                :disabled="(products as any).current_page === (products as any).last_page"
                class="btn-primary text-sm py-2 px-4 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
