<template>
  <div class="p-6 space-y-6">
    <div>
      <h1 class="text-3xl font-bold">Dashboard</h1>
      <p class="text-gray-400 mt-1">Dein AI Trading Overview</p>
    </div>

    <!-- KPI Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p class="text-sm text-gray-500">Portfolio Value</p>
        <p class="text-2xl font-bold mt-1">{{ formatCurrency(portfolio.value) }}</p>
        <p class="text-sm mt-1" :class="portfolio.change >= 0 ? 'text-green-400' : 'text-red-400'">
          {{ portfolio.change >= 0 ? '↑' : '↓' }} {{ Math.abs(portfolio.change) }}%
        </p>
      </div>
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p class="text-sm text-gray-500">Aktive Strategien</p>
        <p class="text-2xl font-bold mt-1">{{ activeStrategies }}</p>
        <p class="text-sm text-gray-500 mt-1">von {{ totalStrategies }} total</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p class="text-sm text-gray-500">Trades Heute</p>
        <p class="text-2xl font-bold mt-1">{{ tradesToday }}</p>
        <p class="text-sm text-gray-500 mt-1">Win Rate: {{ winRate }}%</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <p class="text-sm text-gray-500">Bot Status</p>
        <p class="text-2xl font-bold mt-1" :class="botRunning ? 'text-green-400' : 'text-red-400'">
          {{ botRunning ? '🟢 Aktiv' : '🔴 Inaktiv' }