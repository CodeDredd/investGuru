<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-3xl font-bold">News & Sentiment</h1>
      <p class="text-gray-400 mt-1">AI-analysierte Marktnachrichten</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div
        v-for="news in newsItems"
        :key="news.id"
        class="bg-gray-900 border rounded-xl p-5 hover:border-gray-700 transition-colors cursor-pointer"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-2">
            <span class="text-xs px-2 py-1 rounded-full" :class="getSentimentClass(news.sentiment)">
              {{ news.source }}
            </span>
            <span class="text-xs text-gray-500">{{ news.time }}</span>
          </div>
          <span class="text-2xl">{{ getSentimentIcon(news.sentiment) }}</span>
        </div>
        <h3 class="font-semibold mb-2">{{ news.title }}</h3>
        <p class="text-sm text-gray-400 line-clamp-2">{{ news.summary }}</p>
        <div class="mt-3 flex gap-2">
          <span v-for="tag in news.tags" :key="tag" class="text-xs text-gray-500">#{{ tag }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const newsItems = ref([
  {
    id: 1,
    title: 'Bitcoin ETF inflows reach new monthly high',
    summary: 'Spot Bitcoin ETFs saw significant inflows this week, with BlackRock\'s IBIT leading the charge...',
    source: 'CoinDesk',
    time: 'vor 2 Std',
    sentiment: 'bullish',
    tags: ['BTC', 'ETF'],
  },
  {
    id: 2,
    title: 'Ethereum Dencun upgrade reduces L2 fees by 90%',
    summary: 'Layer 2 transaction costs plummet after the latest Ethereum network upgrade...',
    source: 'The Block',
    time: 'vor 4 Std',
    sentiment: 'bullish',
    tags: ['ETH', 'L2'],
  },
  {
    id: 3,
    title: 'SEC delays decision on Ethereum options ETF',
    summary: 'The US Securities and Exchange Commission has once again postponed its decision...',
    source: 'Bloomberg',
    time: 'vor 6 Std',
    sentiment: 'bearish',
    tags: ['ETH', 'Regulation'],
  },
])

function getSentimentIcon(s: string) {
  return s === 'bullish' ? '🟢' : s === 'bearish' ? '🔴' : '🟡'
}

function getSentimentClass(s: string) {
  return s === 'bullish' ? 'bg-green-500/20 text-green-400' : s === 'bearish' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
}
</script>
