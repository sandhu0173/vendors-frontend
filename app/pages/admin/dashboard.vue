<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'admin' })
useSeoMeta({ title: 'Admin Dashboard' })

const { api } = useApi()
const { data: stats } = await useAsyncData('admin-stats', () => api('/admin/stats'))
const s = computed(() => stats.value as any || {})
</script>

<template>
  <div>
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      <div v-for="stat in [
        { label: 'Total Revenue', value: '$' + Number(s.total_revenue || 0).toFixed(2), color: 'green', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
        { label: 'Total Orders', value: s.total_orders || 0, icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
        { label: 'Pending Orders', value: s.pending_orders || 0, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
        { label: 'Active Vendors', value: s.total_vendors || 0, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
        { label: 'Products', value: s.total_products || 0, icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
        { label: 'Customers', value: s.total_customers || 0, icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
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

    <!-- Quick Links -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <NuxtLink to="/admin/vendors" class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">Manage Vendors</h3>
            <p class="text-sm text-gray-500">Approve and manage vendors</p>
          </div>
        </div>
      </NuxtLink>
      <NuxtLink to="/admin/orders" class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-green-50 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">Manage Orders</h3>
            <p class="text-sm text-gray-500">View and update order statuses</p>
          </div>
        </div>
      </NuxtLink>
      <NuxtLink to="/admin/categories" class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-purple-50 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
            </svg>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">Categories</h3>
            <p class="text-sm text-gray-500">Manage product categories</p>
          </div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
