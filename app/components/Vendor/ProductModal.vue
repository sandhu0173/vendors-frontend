<script setup lang="ts">
const props = defineProps<{ product: any | null }>()
const emit = defineEmits(['close'])
const { api } = useApi()

const { data: categories } = await useAsyncData('cats-modal', () => api('/categories'))

const form = reactive({
  name: props.product?.name || '',
  description: props.product?.description || '',
  price: props.product?.price || '',
  compare_price: props.product?.compare_price || '',
  stock_quantity: props.product?.stock_quantity || 0,
  category_id: props.product?.category_id || '',
  status: props.product?.status || 'draft',
  meta_title: props.product?.meta_title || '',
  meta_description: props.product?.meta_description || '',
})

const loading = ref(false)
const error = ref('')

async function submit() {
  loading.value = true
  error.value = ''
  try {
    if (props.product) {
      await api(`/vendor/products/${props.product.id}`, { method: 'PUT', body: form })
    } else {
      await api('/vendor/products', { method: 'POST', body: form })
    }
    emit('close')
  } catch (e: any) {
    const errors = e?.data?.errors
    error.value = errors ? Object.values(errors).flat().join(' ') : (e?.data?.message || 'Failed to save product.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center px-4">
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="emit('close')"></div>
    <div class="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      <div class="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-800">
        <h2 class="text-lg font-bold text-gray-900 dark:text-white">{{ product ? 'Edit Product' : 'Add Product' }}</h2>
        <button @click="emit('close')" class="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <form @submit.prevent="submit" class="p-6 space-y-5">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Product Name *</label>
            <input v-model="form.name" type="text" required class="input" placeholder="Awesome Product"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Price ($) *</label>
            <input v-model="form.price" type="number" step="0.01" required class="input" placeholder="29.99"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Compare Price ($)</label>
            <input v-model="form.compare_price" type="number" step="0.01" class="input" placeholder="49.99"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Stock Quantity *</label>
            <input v-model="form.stock_quantity" type="number" min="0" required class="input"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category *</label>
            <select v-model="form.category_id" required class="input">
              <option value="">Select category</option>
              <option v-for="cat in (categories as any[])" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
            </select>
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
            <textarea v-model="form.description" rows="3" class="input" placeholder="Product description..."></textarea>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Status</label>
            <select v-model="form.status" class="input">
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Meta Title</label>
            <input v-model="form.meta_title" type="text" class="input" placeholder="SEO title"/>
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Meta Description</label>
            <textarea v-model="form.meta_description" rows="2" class="input" placeholder="SEO description..."></textarea>
          </div>
        </div>

        <div v-if="error" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
          {{ error }}
        </div>

        <div class="flex gap-3 pt-2">
          <button type="button" @click="emit('close')" class="btn-secondary flex-1">Cancel</button>
          <button type="submit" :disabled="loading" class="btn-primary flex-1">
            {{ loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>
