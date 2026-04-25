// GET /api/crypto/prices
// Fetches live crypto prices from CoinGecko

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const ids = query.ids as string || 'bitcoin,ethereum,solana'
  const currencies = query.currencies as string || 'usd'

  try {
    const url = new URL('https://api.coingecko.com/api/v3/simple/price')
    url.searchParams.set('ids', ids)
    url.searchParams.set('vs_currencies', currencies)
    url.searchParams.set('include_24hr_change', 'true')
    url.searchParams.set('include_market_cap', 'true')
    url.searchParams.set('include_24hr_vol', 'true')

    if (query.api_key) {
      url.searchParams.set('x-cg-pro-api-key', query.api_key as string)
    }

    const config = useRuntimeConfig()
    const headers: Record<string, string> = {}
    if (config.coingeckoApiKey) {
      headers['x-cg-pro-api-key'] = config.coingeckoApiKey
    }

    const prices = await $fetch(url.toString(), { headers })
    return prices
  } catch (err: any) {
    throw createError({
      statusCode: 500,
      message: `Failed to fetch crypto prices: ${err.message}`,
    })
  }
})
