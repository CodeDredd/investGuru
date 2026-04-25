<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Märkte</h1>
        <p class="text-gray-400 mt-1">Live-Kurse & Charts</p>
      </div>
      <div class="flex items-center gap-2">
        <UInput v-model="search" placeholder="Suche..." icon="search" class="w-48" />
      </div>
    </div>

    <!-- Market Table -->
    <div class="bg-gray-900 border rounded-xl overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-800 text-gray-500">
            <th class="text-left p-4">#</th>
            <th class="text-left p-4">Name</th>
            <th class="text-right p-4">Preis</th>
            <th class="text-right p-4">24h %</th>
            <th class="text-right p-4">Market Cap</th>
            <th class="text-right p-4">7T</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="coin in coins"
            :key="coin.id"
            class="border-b border-gray-800/50 hover:bg-gray-800/30 cursor-pointer"
          >
            <td class="p-4 text-gray-500">{{ coin.rank }}</td>
            <td class="p-4">
              <div class="flex items-center gap-3">
                <span class="text-lg">{{ coin.icon }}</span>
                <div>
                  <p class="font-semibold">{{ coin.name }}</p>
                  <p class="text-gray-500">{{ coin.symbol.toUpperCase() }}</p>
                </div>
              </div>
            </td>
            <td class="p-4 text-right">{{ formatCurrency(coin.price) }}</td>
            <td class="p-4 text-right" :class="coin.change24h >= 0 ? 'text-green-400' : 'text-red-400'">
              {{ coin.change24h >= 0 ? '+' : '' }}{{ coin.change24h }}%
            </td>
            <td class="p-4 text-right text-gray-400">{{ coin.marketCap }}</td>
            <td class="p-4 text-right">
              <div class="flex justify-end gap-0.5">
                <div
                  v-for="d in 7"
                  :key="d"
                  class="w-1 rounded"
                  :style="{
                    height: (coin.weekly[d - 1] * 40) + 'px',
                    background: coin.weekly[d - 1] >= 0 ? '#22c55e' : '#ef4444',
                    opacity: 0.3 + coin.weekly[d - 1] * 0.7,
                  }"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const search = ref('')

const coins = ref([
  { id: 'btc', rank: 1, icon: '₿', name: 'Bitcoin', symbol: 'btc', price: 97234.50, change24h: 2.34, marketCap: '$1.91T', weekly: [0.02, -0.01, 0.03, 0.01, 0.02, -0.005, 0.023] },
  { id: 'eth', rank: 2, icon: 'Ξ', name: 'Ethereum', symbol: 'eth', price: 3456.20, change24h: -1.12, marketCap: '$416B', weekly: [-0.02, 0.01, -0.03, 0.02, 0.01, -0.01, -0.011] },
  { id: 'sol', rank: 5, icon: '◎', name: 'Solana', symbol: 'sol', price: 172.40, change24h: 5.67, marketCap: '$83B', weekly: [0.05, 0.03, 0.08, -0.02, 0.04, 0.02, 0.057] },
])

function formatCurrency(n: number) {
  if (n >= 1000) return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  return `$${n.toFixed(4)}`
}
</script>
