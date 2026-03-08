<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({
  title: 'Login',
  description: 'Sign in to your MarketHub account to shop, manage orders, and more.',
  robots: 'noindex, nofollow',
})

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const form = reactive({ email: '', password: '' })
const loading = ref(false)
const error = ref('')

async function submit() {
  loading.value = true
  error.value = ''
  try {
    await authStore.login(form.email, form.password)
    const redirect = route.query.redirect as string
    if (redirect) {
      router.push(redirect)
    } else if (authStore.isAdmin) {
      router.push('/admin/dashboard')
    } else if (authStore.isVendor) {
      router.push('/vendor/dashboard')
    } else {
      router.push('/account')
    }
  } catch (e: any) {
    error.value = e?.data?.message || 'Invalid credentials. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2">
          <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
          </div>
          <span class="text-2xl font-bold text-gray-900 dark:text-white">MarketHub</span>
        </NuxtLink>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mt-6">Welcome back</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-2">Sign in to your account</p>
      </div>

      <div class="card p-8">
        <form @submit.prevent="submit" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
            <input v-model="form.email" type="email" required autocomplete="email" class="input" placeholder="you@example.com"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
            <input v-model="form.password" type="password" required autocomplete="current-password" class="input" placeholder="••••••••"/>
          </div>

          <div v-if="error" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
            {{ error }}
          </div>

          <button type="submit" :disabled="loading" class="btn-primary w-full justify-center py-3">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?
            <NuxtLink to="/auth/register" class="text-primary-600 hover:text-primary-700 font-semibold ml-1">Sign up</NuxtLink>
          </p>
        </div>

        <!-- Demo credentials -->
        <div class="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
          <p class="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-2">Demo Accounts:</p>
          <p class="text-xs text-blue-600 dark:text-blue-400">Admin: admin@marketplace.com / password</p>
          <p class="text-xs text-blue-600 dark:text-blue-400">Vendor: vendor1@marketplace.com / password</p>
          <p class="text-xs text-blue-600 dark:text-blue-400">Customer: customer@marketplace.com / password</p>
        </div>
      </div>
    </div>
  </div>
</template>
