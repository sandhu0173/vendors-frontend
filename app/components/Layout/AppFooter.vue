<template>
  <footer class="bg-gray-900 dark:bg-gray-950 text-gray-400 mt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div class="col-span-1">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
              </svg>
            </div>
            <span class="text-xl font-bold text-white">MarketHub</span>
          </div>
          <p class="text-sm">Your trusted multi-vendor marketplace for quality products from verified sellers.</p>
        </div>

        <div>
          <h3 class="text-white font-semibold mb-4">Shop</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/products" class="hover:text-white transition-colors">All Products</NuxtLink></li>
            <li><NuxtLink to="/products?sort=average_rating&dir=desc" class="hover:text-white transition-colors">Top Rated</NuxtLink></li>
            <li><NuxtLink to="/stores" class="hover:text-white transition-colors">Stores</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-semibold mb-4">Sell</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/auth/register?role=vendor" class="hover:text-white transition-colors">Become a Vendor</NuxtLink></li>
            <li><NuxtLink to="/vendor/dashboard" class="hover:text-white transition-colors">Vendor Dashboard</NuxtLink></li>
          </ul>
        </div>

        <div>
          <h3 class="text-white font-semibold mb-4">Account</h3>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/account" class="hover:text-white transition-colors">My Account</NuxtLink></li>
            <li><NuxtLink to="/account/orders" class="hover:text-white transition-colors">My Orders</NuxtLink></li>
            <li><NuxtLink to="/auth/login" class="hover:text-white transition-colors">Login</NuxtLink></li>
          </ul>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-sm">&copy; {{ new Date().getFullYear() }} MarketHub. All rights reserved.</p>
        <div class="flex gap-4 text-sm">
          <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>
