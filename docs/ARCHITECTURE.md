# Architecture Overview

This document describes the technical architecture of the VIDDHANA platform.

## Table of Contents

- [System Overview](#system-overview)
- [Frontend Architecture](#frontend-architecture)
- [Component Structure](#component-structure)
- [State Management](#state-management)
- [Web3 Integration](#web3-integration)
- [API Layer](#api-layer)
- [Smart Contracts](#smart-contracts)
- [Design System](#design-system)

---

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        VIDDHANA Platform                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │   Frontend   │  │   Backend    │  │  Blockchain  │           │
│  │   (Next.js)  │  │   (API)      │  │  (Atlas L3)  │           │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘           │
│         │                 │                 │                    │
│         ▼                 ▼                 ▼                    │
│  ┌──────────────────────────────────────────────────┐           │
│  │              Cloudflare Tunnel (CDN)              │           │
│  └──────────────────────────────────────────────────┘           │
│                           │                                      │
│                           ▼                                      │
│  ┌──────────────────────────────────────────────────┐           │
│  │                     Users                         │           │
│  └──────────────────────────────────────────────────┘           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Frontend Architecture

### Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14 | React framework with App Router |
| Language | TypeScript 5 | Type safety |
| Styling | Tailwind CSS | Utility-first CSS |
| Animation | Framer Motion | Smooth animations |
| Charts | Recharts | Data visualization |
| Web3 | wagmi + viem | Blockchain interaction |
| State | Zustand | Global state management |

### Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (routes)/          # Page routes
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
│
├── components/            # React components
│   ├── ui/               # Primitive components
│   ├── layout/           # Layout components
│   ├── dashboard/        # Dashboard widgets
│   ├── marketplace/      # Marketplace components
│   ├── governance/       # Governance components
│   ├── staking/          # Staking components
│   ├── portfolio/        # Portfolio components
│   ├── wealthforge/      # Gamification components
│   ├── charts/           # Chart components
│   └── shared/           # Shared components
│
├── lib/                   # Utilities
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services
│   ├── store/            # Zustand stores
│   ├── types/            # TypeScript types
│   └── utils/            # Helper functions
│
├── providers/            # Context providers
│   ├── ThemeProvider.tsx
│   ├── Web3Provider.tsx
│   └── StoreProvider.tsx
│
└── contracts/            # Smart contracts
    └── src/
```

---

## Component Structure

### Component Hierarchy

```
RootLayout
├── ThemeProvider
│   └── StoreProvider
│       └── Web3Provider
│           └── Page Content
│               ├── Navbar
│               ├── Main Content
│               │   ├── Dashboard
│               │   │   ├── PortfolioCard
│               │   │   ├── StatsGrid
│               │   │   ├── AllocationChart
│               │   │   └── RecentActivity
│               │   ├── Marketplace
│               │   │   ├── AssetFilters
│               │   │   └── AssetCard
│               │   └── ...
│               └── Footer
```

### Component Types

#### 1. UI Primitives (`components/ui/`)

Low-level, reusable UI components:

```typescript
// Button component
interface ButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({ variant, size, children }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }))}>
      {children}
    </button>
  );
}
```

Components:
- `Button` - Action buttons
- `Card` - Container cards
- `Input` - Form inputs
- `Badge` - Status badges
- `Avatar` - User avatars
- `Tooltip` - Hover tooltips
- `Modal` - Dialog modals
- `Dropdown` - Dropdown menus

#### 2. Layout Components (`components/layout/`)

Page structure components:

```typescript
// DashboardLayout
export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:pl-64">
        <Header />
        <main>{children}</main>
      </div>
    </div>
  );
}
```

Components:
- `Navbar` - Main navigation
- `Sidebar` - Dashboard sidebar
- `Footer` - Page footer
- `DashboardLayout` - Dashboard wrapper

#### 3. Feature Components

Domain-specific components organized by feature:

**Dashboard (`components/dashboard/`)**
- `PortfolioCard` - Portfolio value display
- `StatsGrid` - Key metrics grid
- `AllocationChart` - Asset allocation pie chart
- `RecentActivity` - Transaction history
- `AIInsights` - AI recommendations

**Marketplace (`components/marketplace/`)**
- `AssetCard` - RWA asset card
- `AssetFilters` - Filter controls
- `TradingPanel` - Buy/sell interface
- `DePINVerification` - Asset verification

**Staking (`components/staking/`)**
- `StakingPanel` - Stake/unstake interface
- `TierProgress` - Tier progression
- `RewardsHistory` - Rewards tracking

---

## State Management

### Zustand Stores

```typescript
// Portfolio Store
interface PortfolioState {
  assets: Asset[];
  totalValue: number;
  isLoading: boolean;
  fetchAssets: () => Promise<void>;
  updateAsset: (id: string, data: Partial<Asset>) => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  assets: [],
  totalValue: 0,
  isLoading: false,
  fetchAssets: async () => {
    set({ isLoading: true });
    const assets = await fetchPortfolioAssets();
    set({ assets, isLoading: false });
  },
  updateAsset: (id, data) => {
    set((state) => ({
      assets: state.assets.map((a) => 
        a.id === id ? { ...a, ...data } : a
      ),
    }));
  },
}));
```

### Store Organization

```
lib/store/
├── portfolioStore.ts    # Portfolio state
├── stakingStore.ts      # Staking state
├── governanceStore.ts   # DAO governance state
├── userStore.ts         # User profile state
└── uiStore.ts           # UI state (modals, sidebars)
```

### State Flow

```
User Action
    │
    ▼
Component Event Handler
    │
    ▼
Zustand Store Action
    │
    ├── Update Local State
    │
    └── API Call (if needed)
        │
        ▼
    Update Store with Response
        │
        ▼
    React Re-render
```

---

## Web3 Integration

### Provider Setup

```typescript
// providers/Web3Provider.tsx
export function Web3Provider({ children }: { children: ReactNode }) {
  const config = createConfig({
    chains: [mainnet, sepolia],
    transports: {
      [mainnet.id]: http(),
      [sepolia.id]: http(),
    },
  });

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
```

### Wallet Connection

```typescript
// Using RainbowKit
import { ConnectButton } from "@rainbow-me/rainbowkit";

function WalletButton() {
  return <ConnectButton />;
}
```

### Contract Interaction

```typescript
// Using wagmi hooks
import { useReadContract, useWriteContract } from "wagmi";

function StakingComponent() {
  const { data: stakedAmount } = useReadContract({
    address: STAKING_ADDRESS,
    abi: stakingABI,
    functionName: "stakedBalance",
    args: [userAddress],
  });

  const { writeContract } = useWriteContract();

  const stake = async (amount: bigint) => {
    writeContract({
      address: STAKING_ADDRESS,
      abi: stakingABI,
      functionName: "stake",
      args: [amount],
    });
  };
}
```

---

## API Layer

### API Routes

```
/api
├── /prometheus          # AI chat endpoint
├── /portfolio           # Portfolio data
├── /assets              # RWA assets
├── /staking             # Staking data
└── /governance          # DAO proposals
```

### API Route Example

```typescript
// app/api/prometheus/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { message, context } = await request.json();
  
  // Process with AI
  const response = await processWithAI(message, context);
  
  return NextResponse.json({ 
    success: true, 
    data: response 
  });
}
```

### Service Layer

```typescript
// lib/services/prometheus.ts
export class PrometheusService {
  static async chat(message: string, context?: Context) {
    const response = await fetch("/api/prometheus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, context }),
    });
    return response.json();
  }
}
```

---

## Smart Contracts

### Contract Architecture

```
contracts/
├── VDHToken.sol         # BTCD ERC-20 token
├── VDHStaking.sol       # Tiered staking
├── RWAToken.sol         # RWA tokenization
└── RWAFactory.sol       # RWA factory
```

### VDHToken (BTCD)

```solidity
contract VDHToken is ERC20, ERC20Permit, Ownable {
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10**18;
    
    constructor() ERC20("BTC Diamond", "BTCD") ERC20Permit("BTCD") {
        _mint(msg.sender, MAX_SUPPLY);
    }
}
```

### VDHStaking

```solidity
contract VDHStaking {
    struct StakeTier {
        uint256 minStake;
        uint256 apy;
        uint256 lockPeriod;
    }
    
    mapping(address => uint256) public stakedBalance;
    mapping(address => StakeTier) public userTier;
    
    function stake(uint256 amount) external;
    function unstake(uint256 amount) external;
    function claimRewards() external;
}
```

### Staking Tiers

| Tier | Min Stake | APY | Lock Period |
|------|-----------|-----|-------------|
| Bronze | 1,000 BTCD | 8% | 30 days |
| Silver | 10,000 BTCD | 10% | 90 days |
| Gold | 50,000 BTCD | 12% | 180 days |
| Diamond | 100,000 BTCD | 15% | 365 days |

---

## Design System

### Color Palette

```css
:root {
  /* Primary */
  --primary-green: #00C853;
  --primary-green-dark: #00A843;
  
  /* Accent */
  --accent-gold: #FFD700;
  --wealth-purple: #9C27B0;
  
  /* Semantic */
  --success: #00C853;
  --warning: #FFD600;
  --error: #F44336;
  --info: #2196F3;
  
  /* Neutral */
  --background: #0f172a;
  --background-secondary: #1e293b;
  --surface: #334155;
  --foreground: #f8fafc;
  --muted: #94a3b8;
}
```

### Typography

```css
/* Headings */
.heading-1 { @apply text-4xl md:text-5xl lg:text-6xl font-bold; }
.heading-2 { @apply text-3xl md:text-4xl font-bold; }
.heading-3 { @apply text-2xl md:text-3xl font-semibold; }

/* Body */
.body-large { @apply text-lg text-muted; }
.body-base { @apply text-base text-foreground; }
.body-small { @apply text-sm text-muted; }
```

### Spacing

```css
/* Using Tailwind defaults */
/* 4px increments: 1=4px, 2=8px, 4=16px, 6=24px, 8=32px */
```

### Components

```css
/* Card */
.card { @apply rounded-xl border border-border bg-surface p-6; }
.card-hover { @apply card hover:border-primary-green/50 transition-colors; }

/* Button */
.btn-primary { 
  @apply bg-primary-green text-[#0f172a] hover:bg-primary-green-dark 
         px-6 py-3 rounded-lg font-medium transition-colors; 
}
.btn-secondary { 
  @apply border-2 border-primary-green text-primary-green 
         hover:bg-primary-green/10 px-6 py-3 rounded-lg font-medium; 
}
```

---

## Performance Considerations

### Optimization Strategies

1. **Code Splitting** - Automatic with Next.js App Router
2. **Image Optimization** - Using `next/image`
3. **Font Optimization** - Using `next/font`
4. **Static Generation** - Pre-render pages where possible
5. **Client-Side Caching** - React Query for API data

### Bundle Analysis

```bash
# Analyze bundle size
npm run build
npx @next/bundle-analyzer
```

---

## Security

### Best Practices

1. **Input Validation** - Validate all user inputs
2. **XSS Prevention** - React's built-in escaping
3. **CSRF Protection** - Next.js API routes
4. **Secure Headers** - Configured in `next.config.mjs`
5. **Environment Variables** - Server-side secrets

### Web3 Security

1. **Transaction Simulation** - Before signing
2. **Allowance Checks** - Before approvals
3. **Slippage Protection** - In swaps
4. **Contract Verification** - Verified on explorer

---

## Future Architecture

### Planned Improvements

1. **Microservices** - Split API into services
2. **GraphQL** - For complex queries
3. **Real-time** - WebSocket for live updates
4. **Edge Functions** - For global performance
5. **Multi-chain** - Support additional networks

---

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [wagmi Documentation](https://wagmi.sh)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [Framer Motion](https://www.framer.com/motion/)
