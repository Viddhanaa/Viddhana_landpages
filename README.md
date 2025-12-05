# VIDDHANA Platform

<div align="center">

![VIDDHANA Logo](public/icon.svg)

**Personal Wealth Operating System (PWOS)**

*Democratizing Wealth through AI, L3 Blockchain & Real-World Assets*

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Website](https://viddhana.com) | [Documentation](https://viddhana.com/docs) | [Tokenomics](https://viddhana.com/tokenomics) | [Roadmap](https://viddhana.com/roadmap)

</div>

---

## Overview

VIDDHANA is a revolutionary Web3 platform that combines:

- **AI Prometheus** - AI-powered wealth optimization engine
- **Atlas Chain** - Purpose-built Layer 3 blockchain infrastructure  
- **DeFi & RWA** - Tokenized real-world assets accessible from $100
- **DePIN Oracle** - Decentralized infrastructure for trustless verification

### Key Metrics

| Metric | Target |
|--------|--------|
| AUM | $100B by 2030 |
| Users | 10M+ |
| TX Finality | <1 second |
| Primary Market | Southeast Asia |

### Token: $BTCD (BTC Diamond)

- **Total Supply**: 1,000,000,000 BTCD
- **Network**: Atlas Chain (L3)
- **Launch**: Q4 2025

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3.4 |
| Animation | Framer Motion |
| Charts | Recharts |
| Web3 | wagmi, viem, RainbowKit |
| State | Zustand |
| Theme | next-themes |

---

## Project Structure

```
viddhana-platform/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/                # API routes
│   │   │   └── prometheus/     # AI Prometheus API
│   │   ├── dashboard/          # Dashboard preview
│   │   ├── docs/               # Whitepaper/Documentation
│   │   ├── governance/         # DAO governance
│   │   ├── marketplace/        # RWA marketplace
│   │   ├── portfolio/          # Portfolio management
│   │   ├── profile/            # User profile
│   │   ├── roadmap/            # Project roadmap
│   │   ├── staking/            # BTCD staking
│   │   ├── tokenomics/         # Token economics
│   │   ├── wealthforge/        # Gamification system
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Landing page
│   │
│   ├── components/
│   │   ├── charts/             # Chart components (PieChart, etc.)
│   │   ├── dashboard/          # Dashboard widgets
│   │   ├── governance/         # Governance components
│   │   ├── layout/             # Layout components
│   │   │   ├── DashboardLayout.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── marketplace/        # Marketplace components
│   │   ├── portfolio/          # Portfolio components
│   │   ├── shared/             # Shared/common components
│   │   ├── staking/            # Staking components
│   │   ├── ui/                 # UI primitives (Button, Card, etc.)
│   │   └── wealthforge/        # WealthForge components
│   │
│   ├── contracts/              # Smart contracts (Solidity)
│   │   └── src/
│   │       ├── RWAFactory.sol
│   │       ├── RWAToken.sol
│   │       ├── VDHStaking.sol
│   │       └── VDHToken.sol
│   │
│   ├── lib/                    # Utilities & hooks
│   │   ├── hooks/              # Custom React hooks
│   │   ├── services/           # API services
│   │   ├── store/              # Zustand stores
│   │   └── utils/              # Utility functions
│   │
│   └── providers/              # React context providers
│       ├── StoreProvider.tsx
│       ├── ThemeProvider.tsx
│       └── Web3Provider.tsx
│
├── public/                     # Static assets
├── .env.local                  # Environment variables
├── next.config.mjs             # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/viddhana/viddhana-platform.git
cd viddhana-platform

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file:

```env
# WalletConnect Project ID (get from https://cloud.walletconnect.com)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id

# API Keys (optional for development)
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key
NEXT_PUBLIC_INFURA_API_KEY=your_infura_key

# AI Prometheus API (optional)
PROMETHEUS_API_KEY=your_prometheus_key
```

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start

# Or with custom port
PORT=3200 npm run start
```

### Linting

```bash
npm run lint
```

---

## Deployment

### Cloudflare Tunnel (Recommended)

The platform is deployed via Cloudflare Tunnel for security and performance.

```yaml
# /etc/cloudflared/config.yml
tunnel: your-tunnel-name
credentials-file: /etc/cloudflared/tunnel.json
protocol: quic

ingress:
  - hostname: viddhana.com
    service: http://localhost:3200
  - hostname: www.viddhana.com
    service: http://localhost:3200
  - service: http_status:404
```

```bash
# Restart tunnel after config changes
sudo systemctl restart cloudflared
```

### Vercel

```bash
# Deploy to Vercel
npx vercel
```

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000
CMD ["node", "server.js"]
```

---

## Pages & Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, roadmap |
| `/docs` | Whitepaper & documentation |
| `/tokenomics` | $BTCD token economics |
| `/roadmap` | Development roadmap (5 phases) |
| `/dashboard` | Portfolio dashboard (preview mode) |
| `/marketplace` | RWA marketplace |
| `/staking` | BTCD staking interface |
| `/governance` | DAO proposals & voting |
| `/portfolio` | Portfolio management |
| `/profile` | User profile & achievements |
| `/wealthforge` | Gamification & challenges |

---

## Key Features

### 1. AI Prometheus
- 24/7 AI-powered portfolio optimization
- Predictive analytics & risk assessment
- Auto-rebalancing strategies
- Natural language chat interface

### 2. Atlas Chain (L3)
- Sub-second transaction finality
- Near-zero fees ($0.001)
- 100K+ TPS capacity
- EVM compatible

### 3. RWA Marketplace
- Fractional real estate ownership
- Tokenized commodities
- Revenue-generating assets
- Starting from $100

### 4. DePIN Oracle
- Real-time asset verification
- Decentralized data feeds
- Trustless valuations
- IoT sensor integration

### 5. WealthForge
- Gamified wealth building
- Weekly challenges
- Leaderboards & rewards
- Achievement badges

---

## Smart Contracts

Located in `src/contracts/src/`:

| Contract | Description |
|----------|-------------|
| `VDHToken.sol` | BTCD ERC-20 token |
| `VDHStaking.sol` | Staking with tiered rewards |
| `RWAToken.sol` | RWA tokenization standard |
| `RWAFactory.sol` | Factory for creating RWA tokens |

---

## API Routes

### `/api/prometheus`

AI Prometheus chat endpoint.

```typescript
POST /api/prometheus
Content-Type: application/json

{
  "message": "Analyze my portfolio risk",
  "context": {
    "portfolio": [...],
    "riskTolerance": "moderate"
  }
}
```

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Links

- **Website**: https://viddhana.com
- **Documentation**: https://viddhana.com/docs
- **Twitter**: [@viddhana](https://twitter.com/viddhana)
- **Discord**: [Join our community](https://discord.gg/viddhana)
- **Telegram**: [t.me/viddhana](https://t.me/viddhana)

---

## Team

VIDDHANA is built by a team of experienced blockchain developers, AI engineers, and fintech professionals passionate about democratizing wealth.

---

<div align="center">

**Built with love for the future of finance**

Copyright 2024-2025 VIDDHANA. All rights reserved.

</div>
