<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
useSeoMeta({ title: 'My Orders' })

const { api } = useApi()
const { data: orders, pending } = await useAsyncData('my-orders', () => api('/orders'))

const statusColors: Record<string, string> = {
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-info',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
  refunded: 'badge-danger',
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Orders</h1>

    <UILoadingSpinner v-if="pending"/>
    <UIEmptyState v-else-if="!(orders as any)?.data?.length" title="No orders yet" description="Start shopping to see your orders here.">
      <NuxtLink to="/products" class="btn-primary mt-4">Browse Products</NuxtLink>
    </UIEmptyState>

    <div v-else class="space-y-4">
      <div v-for="order in (orders as any).data" :key="order.id" class="card p-6">
        <div class="flex items-start justify-between mb-4">
          <div>
            <p class="font-bold text-gray-900 dark:text-white">{{ order.order_number }}</p>
            <p class="text-sm text-gray-500 mt-0.5">{{ new Date(order.created_at).toLocaleDateString() }}</p>
          </div>
          <div class="text-right">
            <span :class="statusColors[order.order_status] || 'badge-info'">{{ order.order_status }}</span>
            <p class="text-sm font-bold text-gray-900 dark:text-white mt-1">${{ order.total_amount }}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <div v-for="item in order.items" :key="item.id" class="flex items-center gap-2 bg-gray-50 dark:bg-gray-700 px-3 py-2 rounded-xl">
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ item.product_name }}</span>
            <span class="text-xs text-gray-500">×{{ item.quantity }}</span>
            <span class="text-xs text-primary-600 font-semibold">${{ item.total }}</span>
          </div>
        </div>
        <div class="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-sm">
          <span :class="order.payment_status === 'paid' ? 'text-green-600' : 'text-yellow-600'">
            Payment: {{ order.payment_status }}
          </span>
          <NuxtLink :to="`/account/orders/${order.id}`" class="text-primary-600 hover:text-primary-700 font-medium">
            View Details →
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
