<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
useSeoMeta({ title: 'My Account' })
const authStore = useAuthStore()
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Account</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Profile card -->
      <div class="card p-6 text-center">
        <div class="w-20 h-20 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <span class="text-3xl font-bold text-primary-600 dark:text-primary-400">{{ authStore.user?.name?.charAt(0) }}</span>
        </div>
        <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ authStore.user?.name }}</h2>
        <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">{{ authStore.user?.email }}</p>
        <span class="badge-info mt-3 inline-block capitalize">{{ authStore.user?.role }}</span>
      </div>

      <!-- Quick links -->
      <div class="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <NuxtLink to="/account/orders" class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
          <svg class="w-8 h-8 text-primary-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
          <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">My Orders</h3>
          <p class="text-sm text-gray-500 mt-1">View and track your orders</p>
        </NuxtLink>
        <NuxtLink to="/cart" class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group">
          <svg class="w-8 h-8 text-primary-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
          <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">My Cart</h3>
          <p class="text-sm text-gray-500 mt-1">Continue shopping</p>
        </NuxtLink>
        <NuxtLink v-if="authStore.isVendor" to="/vendor/dashboard" class="card p-6 hover:shadow-md hover:-translate-y-0.5 transition-all group sm:col-span-2">
          <svg class="w-8 h-8 text-primary-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          <h3 class="font-bold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">Vendor Dashboard</h3>
          <p class="text-sm text-gray-500 mt-1">Manage your store and products</p>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
