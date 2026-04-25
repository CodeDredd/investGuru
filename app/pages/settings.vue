<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-3xl font-bold">Einstellungen</h1>
      <p class="text-gray-400 mt-1">API Keys, Bot-Konfiguration & Präferenzen</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- API Configuration -->
      <div class="bg-gray-900 border rounded-xl p-5 space-y-4">
        <h3 class="font-semibold text-lg">🔑 API Configuration</h3>
        <div>
          <label class="block text-sm text-gray-400 mb-1">OpenAI API Key</label>
          <UInput v-model="settings.openaiKey" type="password" placeholder="sk-..." class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">CoinGecko API Key</label>
          <UInput v-model="settings.coinGeckoKey" type="password" placeholder="Pro key (optional)" class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Binance API Key</label>
          <UInput v-model="settings.binanceKey" type="password" placeholder="Trading API" class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Binance Secret</label>
          <UInput v-model="settings.binanceSecret" type="password" placeholder="API Secret" class="w-full" />
        </div>
      </div>

      <!-- Bot Settings -->
      <div class="bg-gray-900 border rounded-xl p-5 space-y-4">
        <h3 class="font-semibold text-lg">🤖 Bot Konfiguration</h3>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">Trading Bot aktiv</p>
            <p class="text-sm text-gray-500">Automatisch trades ausführen</p>
          </div>
          <UToggle v-model="settings.botActive" />
        </div>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">Paper Trading Mode</p>
            <p class="text-sm text-gray-500">Kein echtes Geld riskieren</p>
          </div>
          <UToggle v-model="settings.paperMode" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Max Investment pro Trade</label>
          <UInput v-model="settings.maxPerTrade" type="number" placeholder="1000" class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Check-Interval (Minuten)</label>
          <UInput v-model="settings.checkInterval" type="number" placeholder="5" class="w-full" />
        </div>
      </div>

      <!-- Telegram Notifications -->
      <div class="bg-gray-900 border rounded-xl p-5 space-y-4">
        <h3 class="font-semibold text-lg">📱 Telegram Notifications</h3>
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">Benachrichtigungen</p>
            <p class="text-sm text-gray-500">Trades & Alerts via Telegram</p>
          </div>
          <UToggle v-model="settings.telegramEnabled" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Telegram Bot Token</label>
          <UInput v-model="settings.telegramToken" type="password" placeholder="Botfather Token" class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Telegram Chat ID</label>
          <UInput v-model="settings.telegramChatId" placeholder="Deine Chat ID" class="w-full" />
        </div>
      </div>

      <!-- Risk Management -->
      <div class="bg-gray-900 border rounded-xl p-5 space-y-4">
        <h3 class="font-semibold text-lg">🛡️ Risikomanagement</h3>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Max Portfolio Risk (%)</label>
          <UInput v-model="settings.maxRisk" type="number" placeholder="2" class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Default Stop Loss (%)</label>
          <UInput v-model="settings.stopLoss" type="number" placeholder="5" class="w-full" />
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">Default Take Profit (%)</label>
          <UInput v-model="settings.takeProfit" type="number" placeholder="10" class="w-full" />
        </div>
      </div>
    </div>

    <div class="flex justify-end">
      <UButton label="Speichern" color="blue" size="lg" />
    </div>
  </div>
</template>

<script setup lang="ts">
const settings = ref({
  openaiKey: '',
  coinGeckoKey: '',
  binanceKey: '',
  binanceSecret: '',
  botActive: false,
  paperMode: true,
  maxPerTrade: 1000,
  checkInterval: 5,
  telegramEnabled: true,
  telegramToken: '8558526118:AAHn4Hz26survK59D06MP73J7CbpIXom11Q',
  telegramChatId: '7499027612',
  maxRisk: 2,
  stopLoss: 5,
  takeProfit: 10,
})
</script>
