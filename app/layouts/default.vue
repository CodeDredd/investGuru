<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="w-64 bg-gray-900 border-r border-gray-800 flex flex-col">
      <!-- Logo -->
      <div class="p-4 border-b border-gray-800">
        <div class="flex items-center gap-2">
          <span class="text-2xl">🐉</span>
          <span class="font-bold text-lg text-blue-400">InvestGuru</span>
        </div>
        <p class="text-xs text-gray-500 mt-1">AI-Powered Trading</p>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 p-3 space-y-1">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors"
          active-class="bg-blue-600/20 text-blue-400"
          inactive-class="text-gray-400 hover:bg-gray-800 hover:text-white"
        >
          <span>{{ item.icon }}</span>
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Status -->
      <div class="p-3 border-t border-gray-800">
        <div class="flex items-center gap-2 text-xs text-gray-500">
          <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>Bot {{ botStatus }}</span>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-auto">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const navItems = [
  { to: '/', label: 'Dashboard', icon: '📊' },
  { to: '/markets', label: 'Märkte', icon: '📈' },
  { to: '/strategies', label: 'Strategien', icon: '🧠' },
  { to: '/portfolio', label: 'Portfolio', icon: '💰' },
  { to: '/trades', label: 'Trades', icon: '📋' },
  { to: '/news', label: 'News & Sentiment', icon: '📰' },
  { to: '/settings', label: 'Einstellungen', icon: '⚙️' },
]

const botStatus = ref('inactive')
</script>
