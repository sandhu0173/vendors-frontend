export default defineNuxtRouteMiddleware((to) => {
  const { token } = useAuth()
  const authStore = useAuthStore()

  if (!token.value) {
    return navigateTo(`/auth/login?redirect=${to.fullPath}`)
  }

  if (authStore.user && !authStore.isVendor) {
    return navigateTo('/')
  }
})
