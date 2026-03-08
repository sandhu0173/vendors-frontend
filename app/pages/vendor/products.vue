<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'vendor' })
useSeoMeta({ title: 'My Products' })

const { api } = useApi()
const { data: products, pending, refresh } = await useAsyncData('vendor-products', () => api('/vendor/products'))
const showModal = ref(false)
const editProduct = ref<any>(null)

function openCreate() {
  editProduct.value = null
  showModal.value = true
}

function openEdit(p: any) {
  editProduct.value = { ...p }
  showModal.value = true
}

async function deleteProduct(id: number) {
  if (!confirm('Deactivate this product?')) return
  await api(`/vendor/products/${id}`, { method: 'DELETE' })
  refresh()
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <p class="text-gray-500 dark:text-gray-400 text-sm">{{ (products as any)?.total || 0 }} products</p>
      <button @click="openCreate" class="btn-primary text-sm py-2">+ Add Product</button>
    </div>

    <UILoadingSpinner v-if="pending"/>

    <div v-else class="card overflow-hidden">
      <UIEmptyState v-if="!(products as any)?.data?.length" title="No products yet" description="Add your first product to start selling.">
        <button @click="openCreate" class="btn-primary mt-4">Add Product</button>
      </UIEmptyState>
      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Product</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="p in (products as any).data" :key="p.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/30">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                    <img v-if="p.images?.[0]" :src="p.images[0]" :alt="p.name" class="w-full h-full object-cover"/>
                  </div>
                  <div>
                    <p class="font-medium text-gray-900 dark:text-white">{{ p.name }}</p>
                    <p class="text-xs text-gray-500">{{ p.category?.name }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 text-gray-900 dark:text-white font-semibold">${{ p.price }}</td>
              <td class="px-6 py-4">
                <span :class="p.stock_quantity > 0 ? 'badge-success' : 'badge-danger'">{{ p.stock_quantity }}</span>
              </td>
              <td class="px-6 py-4">
                <span :class="{
                  'badge-success': p.status === 'active',
                  'badge-warning': p.status === 'draft',
                  'badge-danger': p.status === 'inactive',
                }">{{ p.status }}</span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <button @click="openEdit(p)" class="text-primary-600 hover:text-primary-700 font-medium text-sm">Edit</button>
                  <button @click="deleteProduct(p.id)" class="text-red-600 hover:text-red-700 font-medium text-sm">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Product Modal -->
    <VendorProductModal v-if="showModal" :product="editProduct" @close="showModal = false; refresh()"/>
  </div>
</template>
