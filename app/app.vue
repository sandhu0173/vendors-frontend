<script setup lang="ts">
const authStore = useAuthStore()
const cartStore = useCartStore()

onMounted(async () => {
  cartStore.load()
  await authStore.fetchMe()
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
