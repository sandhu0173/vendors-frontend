<script setup lang="ts">
const authStore = useAuthStore()
const title = computed(() => {
  const route = useRoute()
  const parts = route.path.split('/').filter(Boolean)
  return parts[parts.length - 1]?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Dashboard'
})
</script>

<template>
  <header class="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 flex items-center justify-between">
    <h1 class="text-xl font-bold text-gray-900 dark:text-white capitalize">{{ title }}</h1>
    <div class="flex items-center gap-4">
      <NuxtLink to="/" class="text-sm text-gray-500 hover:text-primary-600 transition-colors">
        ← Back to Store
      </NuxtLink>
      <div class="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
        <span class="text-primary-700 dark:text-primary-300 font-semibold text-sm">{{ authStore.user?.name?.charAt(0) }}</span>
      </div>
    </div>
  </header>
</template>
