<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'admin' })
useSeoMeta({ title: 'Manage Vendors' })

const { api } = useApi()
const { data: vendors, refresh } = await useAsyncData('admin-vendors', () => api('/admin/vendors'))

async function approve(id: number) {
  await api(`/admin/vendors/${id}/approve`, { method: 'PUT' })
  refresh()
}

async function suspend(id: number) {
  await api(`/admin/vendors/${id}/suspend`, { method: 'PUT' })
  refresh()
}
</script>

<template>
  <div class="card overflow-hidden">
    <div class="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
      <p class="text-sm text-gray-500">{{ (vendors as any)?.total || 0 }} vendors</p>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 dark:bg-gray-700/50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Vendor</th>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Store</th>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Products</th>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Commission</th>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
          <tr v-for="vendor in (vendors as any)?.data" :key="vendor.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/30">
            <td class="px-6 py-4">
              <p class="font-medium text-gray-900 dark:text-white">{{ vendor.user?.name }}</p>
              <p class="text-xs text-gray-500">{{ vendor.user?.email }}</p>
            </td>
            <td class="px-6 py-4 text-gray-700 dark:text-gray-300">{{ vendor.store_name }}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">{{ vendor.products_count }}</td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-400">{{ vendor.commission_rate }}%</td>
            <td class="px-6 py-4">
              <span :class="{
                'badge-success': vendor.status === 'approved',
                'badge-warning': vendor.status === 'pending',
                'badge-danger': vendor.status === 'suspended',
              }">{{ vendor.status }}</span>
            </td>
            <td class="px-6 py-4">
              <div class="flex gap-2">
                <button v-if="vendor.status !== 'approved'" @click="approve(vendor.id)"
                  class="text-green-600 hover:text-green-700 font-medium text-xs">Approve</button>
                <button v-if="vendor.status !== 'suspended'" @click="suspend(vendor.id)"
                  class="text-red-600 hover:text-red-700 font-medium text-xs">Suspend</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <UIEmptyState v-if="!(vendors as any)?.data?.length" title="No vendors" description="No vendors registered yet."/>
    </div>
  </div>
</template>
