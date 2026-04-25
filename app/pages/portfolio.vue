<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Portfolio</h1>
        <p class="text-gray-400 mt-1">Deine aktuellen Positionen</p>
      </div>
      <UButton label="+ Position hinzufügen" icon="plus" />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Holdings Table -->
      <div class="lg:col-span-2 bg-gray-900 border rounded-xl overflow-hidden">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-800 text-gray-500">
              <th class="text-left p-4">Asset</th>
              <th class="text-right p-4">Preis</th>
              <th class="text-right p-4">Holding</th>
              <th class="text-right p-4">Wert</th>
              <th class="text-right p-4">P&L</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="hold in holdings"
              :key="hold.symbol"
              class="border-b border-gray-800/50 hover:bg-gray-800/50"
            >
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <span class="text-lg">{{ hold.icon }}</span>
                  <div>
                    <p class="font-semibold">{{ hold.name }}</p>
                    <p class="text-gray-500">{{ hold.symbol }}</p>
                  </div>
                </div>
              </td>
              <td class="p-4 text-right">{{ formatCurrency(hold.price) }}</td>
              <td class="p-4 text-right">{{ hold.amount }} {{ hold.symbol }}</td>
              <td class="p-4 text-right font-semibold">{{ formatCurrency(hold.value) }}</td>
              <td class="p-4 text-right" :class="hold.pnl >= 0 ? 'text-green-400' : 'text-red-400'">
                {{ hold.pnl >= 0 ? '+' : '' }}{{ formatCurrency(hold.pnl) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Allocation -->
      <div class="bg-gray-900 border rounded-xl p-5">
        <h3 class="font-semibold mb-4">Allokation</h3>
        <div class="space-y-3">
          <div
            v-for="alloc in allocation"
            :key="alloc.symbol"
            class="flex items-center gap-3"
          >
            <div class="w-3 h-3 rounded-full" :style="{ background: alloc.color }" />
            <span class="text-sm flex-1">{{ alloc.symbol }}</span>
            <span class="text-sm font-semibold">{{ alloc.percent }}%</span>
            <div class="w-24 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div class="h-full rounded-full" :style="{ width: alloc.percent + '%', background: alloc.color }" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const holdings = ref([
  { icon: '₿', name: 'Bitcoin', symbol: 'BTC', price: 97234.50, amount: 0.15, value: 14585.18, pnl: 1234.50 },
  { icon: 'Ξ', name: 'Ethereum', symbol: 'ETH', price: 3456.20, amount: 2.5, value: 8640.50, pnl: -320.00 },
  { icon: '◎', name: 'Solana', symbol: 'SOL', price: 172.40, amount: 50, value: 8620.00, pnl: 1450.00 },
])

const allocation = ref([
  { symbol: 'BTC', percent: 48, color: '#f7931a' },
  { symbol: 'ETH', percent: 31, color: '#627eea' },
  { symbol: 'SOL', percent: 21, color: '#9945ff' },
])

function formatCurrency(n: number) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
</script>
