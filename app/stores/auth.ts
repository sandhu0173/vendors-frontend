import { defineStore } from 'pinia'

interface User {
  id: number
  name: string
  email: string
  role: 'customer' | 'vendor' | 'admin'
  phone?: string
  avatar?: string
  vendor?: Vendor | null
}

interface Vendor {
  id: number
  store_name: string
  slug: string
  status: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const { token } = useAuth()
  const { api } = useApi()

  const isLoggedIn = computed(() => !!user.value)
  const isVendor = computed(() => user.value?.role === 'vendor')
  const isAdmin = computed(() => user.value?.role === 'admin')

  async function fetchMe() {
    if (!token.value) return
    try {
      user.value = await api<User>('/me')
    } catch {
      token.value = null
      user.value = null
    }
  }

  async function login(email: string, password: string) {
    const res = await api<{ user: User; token: string }>('/login', {
      method: 'POST',
      body: { email, password },
    })
    token.value = res.token
    user.value = res.user
    return res
  }

  async function register(data: Record<string, string>) {
    const res = await api<{ user: User; token: string }>('/register', {
      method: 'POST',
      body: data,
    })
    token.value = res.token
    user.value = res.user
    return res
  }

  async function logout() {
    try {
      await api('/logout', { method: 'POST' })
    } finally {
      token.value = null
      user.value = null
      navigateTo('/')
    }
  }

  return { user, isLoggedIn, isVendor, isAdmin, fetchMe, login, register, logout }
})
