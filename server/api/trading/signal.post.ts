// POST /api/trading/signal
// Evaluates market data and generates trade signals

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const { pair, price, indicators = {}, sentiment = 0 } = body

  if (!pair || !price) {
    throw createError({ statusCode: 400, message: 'pair and price are required' })
  }

  const { engine } = await import('../../lib/tradingEngine')

  const signal = engine.evaluateSignal(pair, price, indicators, sentiment)

  if (signal) {
    // TODO: If bot active, execute trade via exchange API
    // TODO: Send Telegram notification

    return {
      success: true,
      signal,
      action: signal.confidence > 0.7 ? 'EXECUTE' : 'MONITOR',
    }
  }

  return {
    success: true,
    signal: null,
    action: 'HOLD',
  }
})
