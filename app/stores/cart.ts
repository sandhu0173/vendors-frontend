import { defineStore } from 'pinia'

interface CartItem {
  product_id: number
  name: string
  price: number
  quantity: number
  image: string | null
  slug: string
  vendor_id: number
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const total = computed(() =>
    Math.round(items.value.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100
  )

  const count = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  function load() {
    if (import.meta.client) {
      const saved = localStorage.getItem('cart')
      if (saved) items.value = JSON.parse(saved)
    }
  }

  function _save() {
    if (import.meta.client) {
      localStorage.setItem('cart', JSON.stringify(items.value))
    }
  }

  function addItem(productId: number, quantity = 1, meta?: Partial<CartItem>) {
    const existing = items.value.find(i => i.product_id === productId)
    if (existing) {
      existing.quantity += quantity
    } else if (meta) {
      items.value.push({
        product_id: productId,
        name: meta.name ?? '',
        price: meta.price ?? 0,
        quantity,
        image: meta.image ?? null,
        slug: meta.slug ?? '',
        vendor_id: meta.vendor_id ?? 0,
      })
    }
    _save()
  }

  function updateItem(productId: number, quantity: number) {
    const item = items.value.find(i => i.product_id === productId)
    if (item) {
      item.quantity = quantity
      _save()
    }
  }

  function removeItem(productId: number) {
    items.value = items.value.filter(i => i.product_id !== productId)
    _save()
  }

  function clearCart() {
    items.value = []
    _save()
  }

  return { items, total, count, load, addItem, updateItem, removeItem, clearCart }
})
