# SolRouter Private Trading Agent 🔐

A private AI-powered trading research agent built on [SolRouter](https://solrouter.com) — the first cryptographically private AI infrastructure layer on Solana.

Prompts encrypted client-side via **Arcium RescueCipher** (X25519 key exchange), routed blindly through SolRouter backend, processed inside **AWS Nitro TEE**. Nobody reads your queries — not even SolRouter.

## How Encryption Works

```
You (CLI)
    │
    ├── Arcium RescueCipher encrypts prompt client-side
    ▼
SolRouter Backend (cannot decrypt, routes blindly)
    ▼
AWS Nitro TEE (hardware-isolated decryption + AI inference)
    ▼
SolRouter Backend (still can't see anything)
    ▼
You (CLI) — decrypt with ephemeral private key
```

## Setup

```bash
git clone https://github.com/YOUR_USERNAME/solrouter-private-agent.git
cd solrouter-private-agent
npm install
cp .env.example .env
# Add your sk_solrouter_... key to .env
```

## Usage

```bash
# Token research (encrypted)
node src/agent.js research "What is the current price of JUP?"

# Portfolio risk analysis (encrypted)
node src/agent.js analyze-risk "500 SOL Marinade, 2000 USDC Raydium LP"

# Trading strategy (encrypted)
node src/agent.js strategy "DCA levels for SOL at $140 over 30 days"

# List models
node src/agent.js models

# Run demo
node src/agent.js demo
```

## Built-in Tools (Auto-selected by Agent)

| Tool | Description |
|------|-------------|
| `web_search` | Brave Search API for real-time info |
| `token_price` | Price, volume, liquidity via DexScreener + Jupiter |
| `swap_quote` | DEX swap quotes from Jupiter aggregator |
| `solana_balance` | SOL and SPL token balances |
| `trending_tokens` | Trending tokens from DexScreener |
| `scrape_url` | Extract content from any URL |
| `crawl_url` | Full site crawl with JS rendering |
| `deepwiki` | AI-powered GitHub repo research |

## Models

| Model | Provider | Note |
|-------|----------|------|
| `gpt-oss:20b` | Nosana | Decentralized GPU — default, free tier |
| `gpt-4o` | OpenAI | |
| `gpt-5` | OpenAI | |
| `claude-4.5-sonnet` | Anthropic | |
| `claude-3.5-haiku` | Anthropic | |

## API Reference

```bash
# Direct API call
curl -X POST "https://api.solrouter.com/agent" \
  -H "Authorization: Bearer sk_solrouter_..." \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Compare Marginfi vs Kamino","model":"gpt-oss:20b","useTools":true}'

# SDK (auto-encryption)
npm install @solrouter/sdk@latest
```

```javascript
const { SolRouter } = require('@solrouter/sdk');
const client = new SolRouter({ apiKey: 'sk_solrouter_...' });
const response = await client.chat('What are the risks of this DeFi protocol?');
```

## MCP Server

```json
{
  "mcpServers": {
    "solrouter": {
      "command": "npx",
      "args": ["@solrouter/mcp-server"],
      "env": { "SOLROUTER_API_KEY": "sk_solrouter_..." }
    }
  }
}
```

## Why Private Inference?

Every AI query you make reveals your research. At scale, aggregated queries = alpha leak. SolRouter encrypts everything client-side — backend literally cannot see your prompts. Not policy, math.

## Project Structure

```
├── src/
│   ├── agent.js          # CLI entry point
│   ├── solrouter.js      # SDK wrapper + raw API client
│   ├── commands/
│   │   ├── research.js   # Token research
│   │   ├── risk.js       # Portfolio risk
│   │   └── strategy.js   # Trading strategy
│   └── utils/
│       ├── formatter.js  # Terminal formatting
│       └── solana.js     # Solana helpers
├── .env.example
├── package.json
└── README.md
```

## License

MIT

## Links

- [@SolRouterAI](https://x.com/SolRouterAI)
- [Docs](https://solrouter.com/docs)
- [Telegram](https://t.me/+uEgTRV5CivVmYTRi)
- [Circle USDC Faucet](https://faucet.circle.com)
