# Market Tracker (Paper Trading, Live)

Goal: A hybrid workflow for Oruga.
- App logs updates every 10 minutes (crypto + stocks)
- Alerts are sent in Discord when criteria match
- If Oruga doesn't respond: 10 minutes later send a voice note (ElevenLabs)

## Data sources (free defaults)
- Crypto: CoinGecko (no API key)
- Stocks: to be configured (we'll recommend a provider that supports intraday + volume)

## Env vars (planned)
- DATABASE_URL (Neon Postgres)
- GROQ_API_KEY (optional for "AI supply chain" reasoning)
- ELEVENLABS_API_KEY (for voice escalation)

This repo is a scaffold.
