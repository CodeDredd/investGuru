# 🐉 InvestGuru

AI-powered cryptocurrency trading bot with live dashboard.

## Architecture

```
┌─────────────────────────────────────────────┐
│              Nuxt 3 Dashboard               │
│  (Nuxt UI dark theme, charts, controls)     │
├─────────────────────────────────────────────┤
│         Nitro Server (API Layer)            │
│  ┌──────────┬──────────┬─────────────────┐  │
│  │ Crypto   │ News     │ Trading         │  │
│  │ API      │ API      │ Signal Engine   │  │
│  │          │          │                 │  │
│  │ CoinGecko│ NewsAPI  │ Strategies:     │  │
│  │ Binance  │ RSS      │ • Trend Follow  │  │
│  └──────────┴──────────┴─────────────────┘  │
├─────────────────────────────────────────────┤
│           Data Layer                         │
│  SQLite (trades, config) • Redis (cache)    │
└─────────────────────────────────────────────┘
```

## Strategy Types

| Type | Description | Indicators |
|------|-------------|------------|
| **Trend Following** | Catches big moves with MA crossovers | SMA 50/200, MACD, RSI |
| **Mean Reversion** | Buys oversold, sells overbought | Bollinger Bands, RSI |
| **Sentiment Analysis** | AI-driven news/social sentiment | LLM Score, Social Volume |
| **Grid Trading** | Automated buy-sell at price levels | Grid Steps, Volatility |

## Getting Started

```bash
# Install dependencies
pnpm install

# Copy env file
cp .env.example .env
# Edit .env with your API keys

# Start development server
pnpm dev
```

## API Keys Needed

1. **OpenAI** — Sentiment analysis (optional for V1)
2. **CoinGecko** — Crypto prices (free tier works)
3. **Binance** — Live trading (optional for V1)
4. **Telegram** — Notifications (already configured!)

## Development Roadmap

- [x] Dashboard skeleton with pages
- [x] Trading engine with 4 strategy types
- [x] Market data API integration
- [x] News & sentiment API
- [ ] Live chart components (Lightweight Charts)
- [ ] SQLite database for trades
- [ ] Binance exchange integration
- [ ] Telegram notifications
- [ ] Backtesting module
- [ ] Paper trading mode
- [ ] Stock market support (Phase 2)

## Tech Stack

- **Frontend:** Nuxt 3 + Nuxt UI + Tailwind CSS
- **Backend:** Nitro (server routes)
- **Charts:** lightweight-charts
- **Database:** SQLite (drizzle-orm)
- **Cache:** Redis
- **AI:** OpenAI API (sentiment analysis)
- **Logging:** Winston
