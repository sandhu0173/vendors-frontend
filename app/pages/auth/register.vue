<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({
  title: 'Register',
  description: 'Create a MarketHub account to start shopping or become a vendor and sell your products.',
  robots: 'noindex, nofollow',
})

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
  role: (route.query.role as string) || 'customer',
  store_name: '',
  phone: '',
})
const loading = ref(false)
const error = ref('')

async function submit() {
  if (form.password !== form.password_confirmation) {
    error.value = 'Passwords do not match.'
    return
  }
  loading.value = true
  error.value = ''
  try {
    await authStore.register(form)
    if (authStore.isVendor) {
      router.push('/vendor/dashboard')
    } else {
      router.push('/account')
    }
  } catch (e: any) {
    const errors = e?.data?.errors
    if (errors) {
      error.value = Object.values(errors).flat().join(' ')
    } else {
      error.value = e?.data?.message || 'Registration failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="inline-flex items-center gap-2">
          <div class="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
            </svg>
          </div>
          <span class="text-2xl font-bold text-gray-900 dark:text-white">MarketHub</span>
        </NuxtLink>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mt-6">Create an account</h1>
        <p class="text-gray-500 dark:text-gray-400 mt-2">Join thousands of shoppers and vendors</p>
      </div>

      <div class="card p-8">
        <!-- Role toggle -->
        <div class="flex bg-gray-100 dark:bg-gray-700 rounded-xl p-1 mb-6">
          <button v-for="r in ['customer', 'vendor']" :key="r" @click="form.role = r" type="button"
            class="flex-1 py-2 text-sm font-medium rounded-lg transition-all"
            :class="form.role === r ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'">
            {{ r === 'customer' ? 'Customer' : 'Vendor' }}
          </button>
        </div>

        <form @submit.prevent="submit" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
            <input v-model="form.name" type="text" required class="input" placeholder="John Doe"/>
          </div>
          <div v-if="form.role === 'vendor'">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Store Name</label>
            <input v-model="form.store_name" type="text" required class="input" placeholder="My Awesome Store"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email</label>
            <input v-model="form.email" type="email" required class="input" placeholder="you@example.com"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
            <input v-model="form.password" type="password" required minlength="8" class="input" placeholder="Min 8 characters"/>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Confirm Password</label>
            <input v-model="form.password_confirmation" type="password" required class="input" placeholder="Repeat your password"/>
          </div>

          <div v-if="error" class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
            {{ error }}
          </div>

          <button type="submit" :disabled="loading" class="btn-primary w-full justify-center py-3 mt-2">
            {{ loading ? 'Creating account...' : 'Create Account' }}
          </button>
        </form>

        <div class="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 text-center">
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Already have an account?
            <NuxtLink to="/auth/login" class="text-primary-600 hover:text-primary-700 font-semibold ml-1">Sign in</NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
