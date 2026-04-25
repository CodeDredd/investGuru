<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Trade History</h1>
        <p class="text-gray-400 mt-1">Alle ausgeführten Trades</p>
      </div>
      <div class="flex gap-2">
        <select v-model="filter" class="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm">
          <option value="all">Alle</option>
          <option value="buy">Käufe</option>
          <option value="sell">Verkäufe</option>
        </select>
      </div>
    </div>

    <div class="bg-gray-900 border rounded-xl overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-gray-800 text-gray-500">
            <th class="text-left p-4">Datum</th>
            <th class="text-left p-4">Typ</th>
            <th class="text-left p-4">Pair</th>
            <th class="text-right p-4">Preis</th>
            <th class="text-right p-4">Menge</th>
            <th class="text-right p-4">Total</th>
            <th class="text-right p-4">Strategy</th>
            <th class="text-right p-4">P&L</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="trade in filteredTrades"
            :key="trade.id"
            class="border-b border-gray-800/50 hover:bg-gray-800/30"
          >
            <td class="p-4 text-gray-400">{{ trade.date }}</td>
            <td class="p-4">
              <span class="px-2 py-1 text-xs rounded-full" :class="trade.type === 'buy' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'">
                {{ trade.type === 'buy' ? 'BUY' : 'SELL' }}
              </span>
            </td>
            <td class="p-4 font-semibold">{{ trade.pair }}</td>
            <td class="p-4 text-right">{{ formatCurrency(trade.price) }}</td>
            <td class="p-4 text-right">{{ trade.amount }}</td>
            <td class="p-4 text-right">{{ formatCurrency(trade.total) }}</td>
            <td class="p-4 text-right text-gray-400">{{ trade.strategy }}</td>
            <td class="p-4 text-right font-semibold" :class="trade.pnl >= 0 ? 'text-green-400' : 'text-red-400'">
              {{ trade.closed ? (trade.pnl >= 0 ? '+' : '') + formatCurrency(trade.pnl) : '—' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const filter = ref('all')

const trades = ref([
  { id: 1, date: '2026-04-25 10:23', type: 'buy', pair: 'BTC/USDT', price: 95234.50, amount: 0.05, total: 4761.73, strategy: 'Trend Following', pnl: 0, closed: false },
  { id: 2, date: '2026-04-24 14:12', type: 'sell', pair: 'ETH/USDT', price: 3580.20, amount: 1.5, total: 5370.30, strategy: 'News Sentiment', pnl: 420.00, closed: true },
  { id: 3, date: '2026-04-24 09:00', type: 'buy', pair: 'SOL/USDT', price: 165.20, amount: 30, total: 4956.00, strategy: 'Trend Following', pnl: 0, closed: false },
])

const filteredTrades = computed(() => {
  if (filter.value === 'all') return trades.value
  return trades.value.filter(t => t.type === filter.value)
})

function formatCurrency(n: number) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
</script>
