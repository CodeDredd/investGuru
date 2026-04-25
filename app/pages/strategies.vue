<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-bold">Strategien</h1>
        <p class="text-gray-400 mt-1">Konfiguriere deine Trading-Strategien</p>
      </div>
      <UButton label="+ Neue Strategie" icon="plus" @click="showNewStrategy = true" />
    </div>

    <!-- Strategy Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div
        v-for="strategy in strategies"
        :key="strategy.id"
        class="bg-gray-900 border rounded-xl p-5 hover:border-gray-700 transition-colors"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-3">
            <span class="text-2xl">{{ strategy.icon }}</span>
            <div>
              <h3 class="font-semibold">{{ strategy.name }}</h3>
              <p class="text-sm text-gray-500">{{ strategy.type }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span
              class="px-2 py-1 text-xs rounded-full"
              :class="strategy.active
                ? 'bg-green-500/20 text-green-400'
                : 'bg-gray-700 text-gray-400'"
            >
              {{ strategy.active ? 'Aktiv' : 'Inaktiv' }}
            </span>
            <UButton
              size="xs"
              icon="play"
              variant="ghost"
              @click="toggleStrategy(strategy.id)"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span class="text-gray-500">Pairs:</span>
            <span class="ml-2">{{ strategy.pairs.join(', ') }}</span>
          </div>
          <div>
            <span class="text-gray-500">P&L:</span>
            <span :class="strategy.pnl >= 0 ? 'text-green-400' : 'text-red-400'">
              {{ formatCurrency(strategy.pnl) }}
            </span>
          </div>
        </div>

        <!-- Indicators -->
        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="ind in strategy.indicators"
            :key="ind"
            class="px-2 py-0.5 bg-gray-800 text-gray-400 text-xs rounded-md"
          >
            {{ ind }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const showNewStrategy = ref(false)

const strategies = ref([
  {
    id: 1,
    name: 'Trend Following',
    type: 'Trend',
    icon: '📈',
    active: true,
    pairs: ['BTC/USDT', 'ETH/USDT'],
    pnl: 2340.50,
    indicators: ['SMA 50/200', 'MACD', 'RSI'],
  },
  {
    id: 2,
    name: 'Mean Reversion',
    type: 'Mean Reversion',
    icon: '🔄',
    active: false,
    pairs: ['BTC/USDT'],
    pnl: -120.00,
    indicators: ['Bollinger Bands', 'RSI', 'Stochastic'],
  },
  {
    id: 3,
    name: 'News Sentiment',
    type: 'Sentiment',
    icon: '🧠',
    active: true,
    pairs: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'],
    pnl: 567.80,
    indicators: ['LLM Sentiment', 'Social Volume'],
  },
  {
    id: 4,
    name: 'Grid Trading',
    type: 'Market Making',
    icon: '🔲',
    active: false,
    pairs: ['BTC/USDT', 'ETH/USDT'],
    pnl: 89.20,
    indicators: ['Grid Levels', 'Volatility'],
  },
])

function toggleStrategy(id: number) {
  const s = strategies.value.find(s => s.id === id)
  if (s) s.active = !s.active
}

function formatCurrency(n: number) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
}
</script>
