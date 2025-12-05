# VIDDHANA Blueprint: $VDH Tokenomics

## Document Overview
- **Section**: 5 - Tokenomics
- **Purpose**: Explain the economic model and token utility
- **Target Audience**: Investors, Token Holders, Community
- **Priority**: Critical - Investment decision content

---

## 5.1 Token Utility

### 5.1.1 Overview: The $VDH Token

#### Token Identity

| Attribute | Value |
|-----------|-------|
| **Token Name** | VIDDHANA |
| **Symbol** | $VDH |
| **Network** | Atlas Chain (L3) |
| **Standard** | ERC-20 compatible |
| **Decimals** | 18 |
| **Total Supply** | 1,000,000,000 (1 Billion) |
| **Supply Type** | Fixed (Deflationary via burns) |

#### Utility Summary

```
$VDH TOKEN UTILITY MATRIX

┌─────────────────────────────────────────────────────────────────┐
│                        $VDH TOKEN                                │
├──────────────────┬──────────────────┬───────────────────────────┤
│   GOVERNANCE     │     STAKING      │        ACCESS             │
│                  │                  │                           │
│ • DAO voting     │ • Fee reduction  │ • AI Prometheus Pro       │
│ • Protocol       │ • Yield boost    │ • Priority features       │
│   upgrades       │ • Validator      │ • Exclusive RWA           │
│ • Treasury       │   rewards        │ • Beta access             │
│   allocation     │ • LP incentives  │ • Premium support         │
└──────────────────┴──────────────────┴───────────────────────────┘
```

### 5.1.2 Governance Utility

#### Voting Power

**DAO Governance Structure**
```
VIDDHANA DAO

┌─────────────────────────────────────────────────────────────┐
│                     TOKEN HOLDERS                            │
│              (1 $VDH = 1 Base Vote)                         │
└─────────────────────────────┬───────────────────────────────┘
                              │
              ┌───────────────┼───────────────┐
              │               │               │
              ▼               ▼               ▼
┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐
│   PROTOCOL      │ │   TREASURY      │ │   COMMUNITY     │
│   GOVERNANCE    │ │   ALLOCATION    │ │   GOVERNANCE    │
│                 │ │                 │ │                 │
│ • Fee changes   │ │ • Grant funding │ │ • Feature votes │
│ • New features  │ │ • Investments   │ │ • Partnership   │
│ • Upgrades      │ │ • Burn events   │ │   approvals     │
│ • Parameters    │ │ • Team budget   │ │ • Content       │
└─────────────────┘ └─────────────────┘ └─────────────────┘
```

#### Voting Mechanics

| Mechanism | Description | Use Case |
|-----------|-------------|----------|
| **Simple Voting** | 1 token = 1 vote | Standard proposals |
| **Quadratic Voting** | Sqrt(tokens) = votes | Major decisions |
| **Conviction Voting** | Votes strengthen over time | Long-term proposals |
| **Delegation** | Assign votes to delegate | Passive participation |

#### Proposal Types

| Type | Quorum | Passing Threshold | Voting Period |
|------|--------|-------------------|---------------|
| **Parameter Change** | 5% of supply | >50% | 3 days |
| **Feature Addition** | 10% of supply | >60% | 7 days |
| **Treasury Spend (Small)** | 5% of supply | >50% | 5 days |
| **Treasury Spend (Large)** | 15% of supply | >66% | 14 days |
| **Protocol Upgrade** | 20% of supply | >66% | 21 days |
| **Emergency Action** | 30% of supply | >75% | 1 day |

#### Governance Participation Rewards

| Activity | Reward |
|----------|--------|
| Voting on proposal | 0.01% of stake (per vote) |
| Creating passing proposal | 100-1000 $VDH |
| Delegation (delegator) | 50% of delegate rewards |
| Delegation (delegate) | 0.1% of delegated votes |

---

### 5.1.3 Staking Utility

#### Staking Benefits

```
STAKING TIERS

┌────────────────────────────────────────────────────────────────┐
│ TIER      │ STAKE REQ    │ FEE DISC │ YIELD BOOST │ PERKS     │
├────────────────────────────────────────────────────────────────┤
│ Bronze    │ 1,000 VDH    │ 5%       │ +0.5%       │ Basic     │
│ Silver    │ 10,000 VDH   │ 15%      │ +1.0%       │ Priority  │
│ Gold      │ 50,000 VDH   │ 25%      │ +2.0%       │ Premium   │
│ Platinum  │ 250,000 VDH  │ 40%      │ +3.0%       │ VIP       │
│ Diamond   │ 1,000,000 VDH│ 50%      │ +5.0%       │ Elite     │
└────────────────────────────────────────────────────────────────┘
```

#### Staking Mechanics

**Lock Periods and Multipliers**
| Lock Period | Base APY | Multiplier | Effective APY* |
|-------------|----------|------------|----------------|
| Flexible | 5% | 1.0x | 5% |
| 30 Days | 5% | 1.2x | 6% |
| 90 Days | 5% | 1.5x | 7.5% |
| 180 Days | 5% | 2.0x | 10% |
| 365 Days | 5% | 3.0x | 15% |

*Effective APY = Base APY × Multiplier

#### Staking Rewards Distribution

```
STAKING REWARD SOURCES

Protocol Revenue
      │
      ├── Platform Fees ────────────┐
      │   (0.25% per trade)         │
      │                             │
      ├── Performance Fees ─────────┤
      │   (10% of profits)          │
      │                             │
      ├── Bridge Fees ──────────────┤
      │   (0.1% per bridge)         │
      │                             │
      └── Protocol Fees ────────────┤
          (Various services)        │
                                    │
              ┌─────────────────────┘
              │
              ▼
     ┌─────────────────────┐
     │  REVENUE ALLOCATION │
     ├─────────────────────┤
     │ 40% → Staking Pool  │
     │ 25% → Buyback/Burn  │
     │ 20% → Treasury      │
     │ 10% → Team          │
     │  5% → Insurance     │
     └─────────────────────┘
```

---

### 5.1.4 Access Utility

#### AI Prometheus Pro Features

| Feature | Free Tier | Pro Tier (Stake Required) |
|---------|-----------|---------------------------|
| Risk Assessment | Basic | Advanced + Custom |
| Rebalancing | Monthly | Real-time |
| Market Alerts | Daily digest | Instant push |
| Portfolio Analysis | Basic metrics | Full analytics |
| Tax Reports | None | Automated generation |
| Strategy Backtesting | None | Historical testing |
| Private AI Sessions | None | Dedicated capacity |

**Pro Tier Stake Requirement**: 5,000 $VDH minimum

#### Priority Access Benefits

| Benefit | Description | Stake Required |
|---------|-------------|----------------|
| Early RWA Access | First access to new assets | 10,000 $VDH |
| Beta Features | Test new features first | 25,000 $VDH |
| Priority Support | <1 hour response time | 50,000 $VDH |
| Exclusive Events | AMAs, meetups, insights | 100,000 $VDH |
| Advisory Input | Direct feedback channel | 250,000 $VDH |

---

## 5.2 Supply & Distribution

### 5.2.1 Total Supply

```
FIXED SUPPLY: 1,000,000,000 $VDH

┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│  No additional tokens will ever be minted.                      │
│  Supply can only decrease through burns.                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 5.2.2 Allocation Chart

```
TOKEN ALLOCATION

┌────────────────────────────────────────────────────────────────┐
│                                                                 │
│    Community & Ecosystem    ████████████████████    40%        │
│    (400,000,000 VDH)                                           │
│                                                                 │
│    Team & Advisors          ██████████            20%          │
│    (200,000,000 VDH)                                           │
│                                                                 │
│    Treasury                 ███████████           18%          │
│    (180,000,000 VDH)                                           │
│                                                                 │
│    Investors (Seed + Series)███████               15%          │
│    (150,000,000 VDH)                                           │
│                                                                 │
│    Liquidity                ████                   7%          │
│    (70,000,000 VDH)                                            │
│                                                                 │
└────────────────────────────────────────────────────────────────┘
```

### 5.2.3 Allocation Details

#### Community & Ecosystem (40% - 400M VDH)

| Sub-Allocation | Percentage | Amount | Purpose |
|----------------|------------|--------|---------|
| Staking Rewards | 15% | 150M | Staker incentives |
| Liquidity Mining | 10% | 100M | LP incentives |
| User Rewards | 8% | 80M | Activity rewards |
| Grants | 5% | 50M | Developer grants |
| Airdrops | 2% | 20M | Community airdrops |

**Vesting**: Released over 4 years per emission schedule

#### Team & Advisors (20% - 200M VDH)

| Sub-Allocation | Percentage | Amount | Cliff | Vesting |
|----------------|------------|--------|-------|---------|
| Founders | 12% | 120M | 12 months | 36 months |
| Core Team | 6% | 60M | 12 months | 24 months |
| Advisors | 2% | 20M | 6 months | 18 months |

**Lock Details**:
- No tokens released before cliff
- Linear vesting after cliff
- Subject to continued service

#### Treasury (18% - 180M VDH)

| Usage | Description |
|-------|-------------|
| Strategic Investments | Ecosystem acquisitions |
| Partnership Deals | Token grants to partners |
| Emergency Reserve | Crisis management |
| Operational Expenses | Platform operations |

**Governance**: All treasury spending requires DAO approval

#### Investors (15% - 150M VDH)

| Round | Percentage | Amount | Cliff | Vesting |
|-------|------------|--------|-------|---------|
| Seed | 5% | 50M | 6 months | 24 months |
| Strategic | 5% | 50M | 6 months | 18 months |
| Series A | 5% | 50M | 3 months | 12 months |

#### Liquidity (7% - 70M VDH)

| Usage | Amount | Purpose |
|-------|--------|---------|
| Initial DEX Liquidity | 40M | CEX/DEX market making |
| Bridge Liquidity | 20M | Cross-chain bridges |
| Reserve | 10M | Emergency liquidity |

---

### 5.2.4 Vesting Schedules

```
VESTING TIMELINE

                Year 1    Year 2    Year 3    Year 4
                ├─────────┼─────────┼─────────┼─────────┤
                
Community       ████████████████████████████████████████
(Linear)        25%       50%       75%       100%

Team            ░░░░░░░░░░████████████████████████░░░░░░
(Cliff+Linear)  0%        33%       67%       100%

Seed Investors  ░░░░░░░███████████████████░░░░░░░░░░░░░░
(Cliff+Linear)  0%        50%       100%      

Strategic       ░░░░░░██████████████████░░░░░░░░░░░░░░░░
(Cliff+Linear)  0%        67%       100%

Series A        ░░░░██████████████░░░░░░░░░░░░░░░░░░░░░░
(Cliff+Linear)  0%        100%

████ = Released   ░░░ = Locked
```

### 5.2.5 Circulating Supply Projection

| Time Point | Circulating Supply | % of Total |
|------------|-------------------|------------|
| TGE | 70,000,000 | 7% |
| Month 3 | 120,000,000 | 12% |
| Month 6 | 180,000,000 | 18% |
| Year 1 | 300,000,000 | 30% |
| Year 2 | 550,000,000 | 55% |
| Year 3 | 800,000,000 | 80% |
| Year 4 | 1,000,000,000 | 100% |

---

## 5.3 Deflationary Mechanics

### 5.3.1 Buyback & Burn

#### Mechanism Overview

```
BUYBACK & BURN CYCLE

Protocol Revenue
      │
      │ 25% allocated to buyback
      ▼
┌─────────────────────┐
│   BUYBACK ENGINE    │
│                     │
│ • Market purchases  │
│ • OTC deals         │
│ • Strategic timing  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│    BURN ADDRESS     │
│                     │
│ 0x000...000dead     │
│                     │
│ Tokens permanently  │
│ removed from supply │
└─────────────────────┘
```

#### Buyback Allocation

| Revenue Source | Buyback Allocation |
|----------------|-------------------|
| Platform Trading Fees | 25% |
| Performance Fees | 30% |
| Bridge Fees | 20% |
| Premium Subscriptions | 25% |

#### Burn Schedule

| Frequency | Execution |
|-----------|-----------|
| Weekly | Small burns from fees |
| Monthly | Major scheduled burn |
| Quarterly | Public burn event |

#### Burn Transparency

All burns are:
- Publicly announced before execution
- Executed via verified smart contract
- Recorded on-chain with proof
- Reported in monthly transparency reports

---

### 5.3.2 Revenue Model

#### Platform Fee Structure

| Fee Type | Rate | Applied To |
|----------|------|-----------|
| **Trading Fee** | 0.25% | All trades |
| **Performance Fee** | 10% | Profits only |
| **Withdrawal Fee** | 0% | Standard withdrawals |
| **Bridge Fee** | 0.1% | Cross-chain transfers |
| **RWA Issuance Fee** | 1% | New asset tokenization |

#### Fee Distribution

```
TOTAL PLATFORM REVENUE

           ┌────────────────────────────────────┐
           │         REVENUE BREAKDOWN          │
           ├────────────────────────────────────┤
           │                                    │
           │  40%  Staking Rewards Pool         │
           │  ████████████████                  │
           │                                    │
           │  25%  Buyback & Burn               │
           │  ██████████                        │
           │                                    │
           │  20%  Treasury                     │
           │  ████████                          │
           │                                    │
           │  10%  Team Operations              │
           │  ████                              │
           │                                    │
           │   5%  Insurance Fund               │
           │  ██                                │
           │                                    │
           └────────────────────────────────────┘
```

#### Revenue Projections

| Metric | Year 1 | Year 2 | Year 3 |
|--------|--------|--------|--------|
| TVL | $50M | $500M | $2B |
| Trading Volume | $500M | $5B | $20B |
| Trading Fees | $1.25M | $12.5M | $50M |
| Performance Fees | $500K | $5M | $20M |
| Total Revenue | $2M | $20M | $80M |
| Buyback Amount | $500K | $5M | $20M |

---

### 5.3.3 Deflationary Projections

#### Supply Reduction Model

```
SUPPLY OVER TIME (with burns)

Starting Supply: 1,000,000,000 VDH

Year 1: ~995,000,000 VDH (-0.5%)
Year 2: ~980,000,000 VDH (-2.0%)
Year 3: ~950,000,000 VDH (-5.0%)
Year 5: ~900,000,000 VDH (-10%)
Year 10: ~750,000,000 VDH (-25%)

*Projections based on revenue assumptions
```

#### Burn Rate Scenarios

| Scenario | Annual Burn Rate | 5-Year Supply |
|----------|-----------------|---------------|
| Conservative | 1% | 950M VDH |
| Moderate | 3% | 858M VDH |
| Aggressive | 5% | 774M VDH |

---

## Token Economics Summary

### Key Highlights

| Aspect | Detail |
|--------|--------|
| Supply | Fixed 1B, deflationary |
| Primary Utility | Governance, Staking, Access |
| Value Accrual | Fee revenue, Burns, Scarcity |
| Distribution | Community-first (40%) |
| Vesting | Long-term aligned (2-4 years) |

### Value Drivers

```
$VDH VALUE DRIVERS

┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│  DEMAND DRIVERS              │    SUPPLY CONSTRAINTS            │
│                              │                                   │
│  • Staking for rewards       │    • Fixed total supply          │
│  • Governance participation  │    • Buyback & burn              │
│  • Fee discounts             │    • Long vesting periods        │
│  • Premium access            │    • Staking locks               │
│  • LP incentives             │    • Validator requirements      │
│                              │                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Content Requirements

### Documentation
- [ ] Full tokenomics whitepaper
- [ ] Vesting schedule visual
- [ ] Staking calculator tool
- [ ] Governance guide
- [ ] Revenue model explainer

### Interactive Elements
- [ ] Token allocation pie chart (interactive)
- [ ] Vesting timeline visualization
- [ ] Staking reward calculator
- [ ] Burn tracker dashboard
- [ ] Supply projection tool

### Legal
- [ ] Token sale terms
- [ ] Utility token disclaimer
- [ ] Jurisdiction restrictions
- [ ] Risk disclosures

---

## Design Specifications

### Visual Identity for Section 5
- **Primary Color**: Blue (#2196F3) - Trust, Finance
- **Secondary Color**: Gold (#FFD700) - Value, Premium
- **Typography**: Professional, financial
- **Imagery**: Charts, graphs, financial data

### Key Visualizations
1. Token allocation pie chart
2. Vesting timeline graphic
3. Supply curve projection
4. Revenue breakdown sankey diagram
5. Burn tracker with historical data

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Staking Ratio | >50% of supply | On-chain data |
| Governance Participation | >20% of holders | Vote data |
| Burn Rate | >2% annually | Contract events |
| Token Price Stability | <20% monthly volatility | Market data |
| Documentation Clarity | >90% satisfaction | User surveys |

---

## Dependencies
- Legal review of token structure
- Smart contract audits
- Exchange listings (for liquidity)
- Market maker partnerships
- Governance platform implementation

## Related Documents
- [04_ECOSYSTEM_PRODUCTS.md](./04_ECOSYSTEM_PRODUCTS.md) - Previous
- [06_SECURITY_RISK.md](./06_SECURITY_RISK.md) - Next
