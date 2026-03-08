<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'vendor' })
useSeoMeta({ title: 'Vendor Dashboard' })

const { api } = useApi()
const { data: stats } = await useAsyncData('vendor-stats', () => api('/vendor/stats'))
const { data: orders } = await useAsyncData('vendor-orders', () => api('/vendor/orders?per_page=5'))

const s = computed(() => stats.value as any || {})
</script>

<template>
  <div>
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div v-for="stat in [
        { label: 'Total Orders', value: s.total_orders || 0, color: 'blue', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        { label: 'Revenue', value: '$' + (s.total_revenue || 0), color: 'green', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
        { label: 'Products', value: s.total_products || 0, color: 'purple', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
        { label: 'Pending Orders', value: s.pending_orders || 0, color: 'orange', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
      ]" :key="stat.label" class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{ stat.label }}</p>
          <div class="p-2 bg-primary-50 dark:bg-primary-900/30 rounded-xl">
            <svg class="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stat.icon"/>
            </svg>
          </div>
        </div>
        <p class="text-3xl font-extrabold text-gray-900 dark:text-white">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Recent Orders -->
    <div class="card overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <h2 class="font-bold text-gray-900 dark:text-white">Recent Orders</h2>
        <NuxtLink to="/vendor/orders" class="text-sm text-primary-600 hover:text-primary-700">View all →</NuxtLink>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 dark:bg-gray-700/50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Product</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Qty</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Earnings</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-700">
            <tr v-for="item in (orders as any)?.data" :key="item.id" class="hover:bg-gray-50 dark:hover:bg-gray-700/30">
              <td class="px-6 py-4 text-gray-900 dark:text-white font-medium">{{ item.product_name }}</td>
              <td class="px-6 py-4 text-gray-600 dark:text-gray-400">{{ item.order?.user?.name }}</td>
              <td class="px-6 py-4 text-gray-600 dark:text-gray-400">{{ item.quantity }}</td>
              <td class="px-6 py-4 text-green-600 font-semibold">${{ item.vendor_earnings }}</td>
              <td class="px-6 py-4">
                <span :class="{
                  'badge-success': item.order?.order_status === 'delivered',
                  'badge-info': item.order?.order_status === 'processing',
                  'badge-warning': item.order?.order_status === 'pending',
                  'badge-danger': item.order?.order_status === 'cancelled',
                }">{{ item.order?.order_status }}</span>
              </td>
            </tr>
          </tbody>
        </table>
        <UIEmptyState v-if="!(orders as any)?.data?.length" title="No orders yet" description="Your first order will appear here."/>
      </div>
    </div>
  </div>
</template>
