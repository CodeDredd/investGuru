// Trading Engine - Core strategy execution engine
// This is the brain of InvestGuru

import logger from '../server/utils/logger'

export interface TradeSignal {
  timestamp: string
  pair: string
  direction: 'BUY' | 'SELL'
  confidence: number // 0-1
  strategy: string
  price: number
  stopLoss?: number
  takeProfit?: number
  reason: string
  indicators: Record<string, number>
}

export interface StrategyConfig {
  id: string
  name: string
  type: 'trend' | 'mean-reversion' | 'sentiment' | 'grid'
  pairs: string[]
  active: boolean
  params: Record<string, any>
}

export class TradingEngine {
  private strategies: StrategyConfig[] = []
  private signals: TradeSignal[] = []

  registerStrategy(config: StrategyConfig) {
    this.strategies.push(config)
    logger.info(`Strategy registered: ${config.name}`)
  }

  evaluateSignal(
    pair: string,
    price: number,
    indicators: Record<string, number>,
    sentimentScore: number,
  ): TradeSignal | null {
    for (const strategy of this.strategies) {
      if (!strategy.active) continue
      if (!strategy.pairs.includes(pair)) continue

      const signal = this.evaluateStrategy(strategy, pair, price, indicators, sentimentScore)
      if (signal) {
        this.signals.push(signal)
        logger.info(`Trade signal generated: ${signal.direction} ${pair} (${strategy.name})`)
        return signal
      }
    }
    return null
  }

  private evaluateStrategy(
    strategy: StrategyConfig,
    pair: string,
    price: number,
    indicators: Record<string, number>,
    sentiment: number,
  ): TradeSignal | null {
    switch (strategy.type) {
      case 'trend':
        return this.evaluateTrend(strategy, pair, price, indicators, sentiment)
      case 'mean-reversion':
        return this.evaluateMeanReversion(strategy, pair, price, indicators, sentiment)
      case 'sentiment':
        return this.evaluateSentiment(strategy, pair, price, indicators, sentiment)
      case 'grid':
        return this.evaluateGrid(strategy, pair, price, indicators, sentiment)
      default:
        return null
    }
  }

  private evaluateTrend(config: StrategyConfig, pair: string, price: number, indicators: Record<string, number>, sentiment: number): TradeSignal | null {
    const sma50 = indicators.sma50 || 0
    const sma200 = indicators.sma200 || 0
    const macd = indicators.macd || 0
    const rsi = indicators.rsi || 50

    let confidence = 0
    let direction: 'BUY' | 'SELL' = 'BUY'
    let reason = ''

    // Golden Cross
    if (sma50 > sma200 && rsi < 70) {
      confidence += 0.4
      reason += 'Golden Cross detected'
    }
    // Bearish Cross
    if (sma50 < sma200 && rsi > 30) {
      confidence += 0.4
      direction = 'SELL'
      reason += 'Death Cross detected'
    }

    // MACD confirmation
    if (macd > 0) confidence += 0.2
    if (macd < 0) { confidence += 0.2; direction = 'SELL' }

    // Sentiment boost
    if (sentiment > 0.5) confidence += 0.2
    if (sentiment < -0.5) { confidence += 0.2; direction = 'SELL' }

    if (confidence < 0.6) return null

    return {
      timestamp: new Date().toISOString(),
      pair,
      direction,
      confidence: Math.min(confidence, 1),
      strategy: config.name,
      price,
      stopLoss: direction === 'BUY' ? price * 0.95 : price * 1.05,
      takeProfit: direction === 'BUY' ? price * 1.10 : price * 0.90,
      reason,
      indicators,
    }
  }

  private evaluateMeanReversion(config: StrategyConfig, pair: string, price: number, indicators: Record<string, number>, sentiment: number): TradeSignal | null {
    const rsi = indicators.rsi || 50
    const upperBand = indicators.bbUpper || 0
    const lowerBand = indicators.bbLower || 0

    if (rsi < 30 || price <= lowerBand) {
      return {
        timestamp: new Date().toISOString(),
        pair,
        direction: 'BUY',
        confidence: Math.min(0.5 + (30 - rsi) * 0.02, 0.9),
        strategy: config.name,
        price,
        stopLoss: price * 0.95,
        takeProfit: (upperBand + lowerBand) / 2,
        reason: `Oversold (RSI: ${rsi.toFixed(1)}, Price at lower Bollinger Band)`,
        indicators,
      }
    }

    if (rsi > 70 || price >= upperBand) {
      return {
        timestamp: new Date().toISOString(),
        pair,
        direction: 'SELL',
        confidence: Math.min(0.5 + (rsi - 70) * 0.02, 0.9),
        strategy: config.name,
        price,
        stopLoss: price * 1.05,
        takeProfit: (upperBand + lowerBand) / 2,
        reason: `Overbought (RSI: ${rsi.toFixed(1)}, Price at upper Bollinger Band)`,
        indicators,
      }
    }

    return null
  }

  private evaluateSentiment(config: StrategyConfig, pair: string, price: number, indicators: Record<string, number>, sentiment: number): TradeSignal | null {
    if (sentiment > 0.6) {
      return {
        timestamp: new Date().toISOString(),
        pair,
        direction: 'BUY',
        confidence: Math.min(sentiment * 0.8, 0.85),
        strategy: config.name,
        price,
        stopLoss: price * 0.95,
        takeProfit: price * 1.10,
        reason: `Positive sentiment (${(sentiment * 100).toFixed(0)}%)`,
        indicators,
      }
    }

    if (sentiment < -0.6) {
      return {
        timestamp: new Date().toISOString(),
        pair,
        direction: 'SELL',
        confidence: Math.min(Math.abs(sentiment) * 0.8, 0.85),
        strategy: config.name,
        price,
        stopLoss: price * 1.05,
        takeProfit: price * 0.90,
        reason: `Negative sentiment (${(sentiment * 100).toFixed(0)}%)`,
        indicators,
      }
    }

    return null
  }

  private evaluateGrid(config: StrategyConfig, pair: string, price: number, indicators: Record<string, number>, sentiment: number): TradeSignal | null {
    const params = config.params as any
    const gridLevels = params.gridLevels || 10
    const gridRange = params.gridRange || 0.1 // 10% range

    const minPrice = price * (1 - gridRange / 2)
    const maxPrice = price * (1 + gridRange / 2)
    const step = (maxPrice - minPrice) / gridLevels
    const position = (price - minPrice) / step

    if (position < 1 && params.lastAction !== 'buy_at_current') {
      return {
        timestamp: new Date().toISOString(),
        pair,
        direction: 'BUY',
        confidence: 0.7,
        strategy: config.name,
        price,
        stopLoss: price * 0.97,
        takeProfit: price + step,
        reason: `Grid buy at level ${Math.floor(position)} of ${gridLevels}`,
        indicators,
      }
    }

    if (position > gridLevels - 1 && params.lastAction !== 'sell_at_current') {
      return {
        timestamp: new Date().toISOString(),
        pair,
        direction: 'SELL',
        confidence: 0.7,
        strategy: config.name,
        price,
        stopLoss: price * 1.03,
        takeProfit: price - step,
        reason: `Grid sell at level ${Math.floor(position)} of ${gridLevels}`,
        indicators,
      }
    }

    return null
  }

  getSignals(count = 50): TradeSignal[] {
    return this.signals.slice(-count)
  }

  getStrategies(): StrategyConfig[] {
    return this.strategies
  }
}

// Singleton instance
export const engine = new TradingEngine()
