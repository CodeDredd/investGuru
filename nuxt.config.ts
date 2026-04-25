export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  devtools: { enabled: true },
  compatibilityDate: '2025-01-01',
  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    // Private: nur Server-seitig
    openaiApiKey: '',
    coingeckoApiKey: '',
    binanceApiKey: '',
    binanceSecret: '',
    // Public: auch im Browser
    public: {
      appVersion: '0.1.0',
    },
  },

  nitro: {
    compressPublicAssets: true,
  },

  typescript: {
    strict: true,
  },

  ui: {
    icons: ['heroicons', 'lucide'],
  },
})
