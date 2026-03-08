<script setup lang="ts">
definePageMeta({ layout: 'default', middleware: 'auth' })
useSeoMeta({ title: 'Checkout' })

const { api } = useApi()
const cartStore = useCartStore()
const router = useRouter()

const form = reactive({
  name: '',
  address: '',
  city: '',
  state: '',
  zip: '',
  country: 'US',
  payment_method: 'stripe',
  notes: '',
})

const loading = ref(false)
const error = ref('')

onMounted(() => cartStore.load())

async function placeOrder() {
  if (!form.name || !form.address || !form.city || !form.state || !form.zip) {
    error.value = 'Please fill in all required fields.'
    return
  }

  loading.value = true
  error.value = ''
  try {
    await api('/checkout', {
      method: 'POST',
      body: {
        shipping_address: {
          name: form.name,
          address: form.address,
          city: form.city,
          state: form.state,
          zip: form.zip,
          country: form.country,
        },
        payment_method: form.payment_method,
        notes: form.notes,
        items: cartStore.items.map(i => ({ product_id: i.product_id, quantity: i.quantity })),
      },
    })
    cartStore.clearCart()
    router.push(`/account/orders`)
  } catch (e: any) {
    error.value = e?.data?.message || 'Failed to place order. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-8">Checkout</h1>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Checkout form -->
      <div class="lg:col-span-2 space-y-6">
        <div class="card p-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-6">Shipping Address</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name *</label>
              <input v-model="form.name" type="text" class="input" placeholder="John Doe"/>
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address *</label>
              <input v-model="form.address" type="text" class="input" placeholder="123 Main Street"/>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">City *</label>
              <input v-model="form.city" type="text" class="input" placeholder="New York"/>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State *</label>
              <input v-model="form.state" type="text" class="input" placeholder="NY"/>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">ZIP Code *</label>
              <input v-model="form.zip" type="text" class="input" placeholder="10001"/>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Country</label>
              <select v-model="form.country" class="input">
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="GB">United Kingdom</option>
                <option value="AU">Australia</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card p-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-6">Payment Method</h2>
          <div class="space-y-3">
            <label v-for="method in [
              { value: 'stripe', label: 'Credit / Debit Card', icon: '💳' },
              { value: 'paypal', label: 'PayPal', icon: '🅿️' },
              { value: 'cod', label: 'Cash on Delivery', icon: '💵' },
            ]" :key="method.value"
              class="flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-colors"
              :class="form.payment_method === method.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'">
              <input type="radio" v-model="form.payment_method" :value="method.value" class="accent-primary-600"/>
              <span class="text-lg">{{ method.icon }}</span>
              <span class="font-medium text-gray-900 dark:text-white">{{ method.label }}</span>
            </label>
          </div>
        </div>

        <div class="card p-6">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Order Notes</h2>
          <textarea v-model="form.notes" rows="3" class="input" placeholder="Any special instructions..."></textarea>
        </div>
      </div>

      <!-- Order summary -->
      <div>
        <div class="card p-6 sticky top-24">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white mb-4">Order Summary</h2>

          <div class="space-y-3 mb-4">
            <div v-for="item in cartStore.items" :key="item.product_id" class="flex items-center gap-3">
              <div class="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex-shrink-0 overflow-hidden">
                <img v-if="item.image" :src="item.image" :alt="item.name" class="w-full h-full object-cover"/>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.name }}</p>
                <p class="text-xs text-gray-500">Qty: {{ item.quantity }}</p>
              </div>
              <p class="text-sm font-semibold">${{ (item.price * item.quantity).toFixed(2) }}</p>
            </div>
          </div>

          <div class="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2 text-sm">
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal</span><span>${{ cartStore.total }}</span>
            </div>
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Shipping</span>
              <span>{{ cartStore.total >= 100 ? 'Free' : '$10.00' }}</span>
            </div>
            <div class="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Tax (10%)</span><span>${{ (cartStore.total * 0.1).toFixed(2) }}</span>
            </div>
            <div class="flex justify-between font-bold text-gray-900 dark:text-white text-base border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
              <span>Total</span>
              <span>${{ (cartStore.total + (cartStore.total >= 100 ? 0 : 10) + cartStore.total * 0.1).toFixed(2) }}</span>
            </div>
          </div>

          <div v-if="error" class="mt-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
            {{ error }}
          </div>

          <button @click="placeOrder" :disabled="loading || !cartStore.items.length" class="btn-primary w-full justify-center py-3 mt-6">
            {{ loading ? 'Placing Order...' : 'Place Order' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
