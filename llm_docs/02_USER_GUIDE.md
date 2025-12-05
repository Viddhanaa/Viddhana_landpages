# VIDDHANA Blueprint: Getting Started (User Guide)

## Document Overview
- **Section**: 2 - Getting Started
- **Purpose**: Reduce friction for non-technical users, enable smooth onboarding
- **Target Audience**: New users, especially non-crypto natives
- **Priority**: Critical - User conversion funnel

---

## 2.1 Onboarding & Digital Identity (DID)

### 2.1.1 Creating Your Wealth ID

#### Design Principle
> "Blockchain security without blockchain complexity"

#### Traditional Wallet vs VIDDHANA Wealth ID

| Aspect | Traditional Crypto Wallet | VIDDHANA Wealth ID |
|--------|--------------------------|-------------------|
| Setup Time | 10-15 minutes | 2-3 minutes |
| Seed Phrase | 12-24 words to backup | None (MPC-secured) |
| Recovery | Lost phrase = lost funds | Social/biometric recovery |
| User Experience | Technical knowledge required | Familiar app experience |
| Security | Single point of failure | Distributed key management |

#### Wallet Technology: Multi-Party Computation (MPC)

**How It Works**
```
Traditional Wallet:
[Full Private Key] -> Single device = Single point of failure

MPC Wallet (VIDDHANA):
[Key Shard 1] + [Key Shard 2] + [Key Shard 3] = Transaction
    User          VIDDHANA         Backup
   Device         Servers          Recovery
```

**Technical Implementation**
- **Key Generation**: Threshold signature scheme (2-of-3)
- **User Shard**: Stored on user's device (encrypted)
- **Platform Shard**: Stored on VIDDHANA secure enclaves
- **Recovery Shard**: Encrypted backup (user's choice of method)

#### Social Login Options

| Login Method | Security Level | Best For |
|--------------|----------------|----------|
| Google OAuth | Standard | Quick onboarding |
| Apple ID | Enhanced | iOS users |
| Email + OTP | Standard | Universal access |
| Passkey/WebAuthn | High | Security-conscious users |
| Hardware Key (YubiKey) | Maximum | Power users |

#### Onboarding Flow Specification

```
Step 1: Welcome Screen
├── "Get Started" button
├── "I have a wallet" (import option)
└── Language selector

Step 2: Account Creation
├── Social login buttons (Google, Apple)
├── Email signup option
└── Phone number option (SE Asia preference)

Step 3: Identity Verification Prompt
├── "Verify Now" (full access)
├── "Skip for Now" (limited access: $100/month)
└── Explain benefits of verification

Step 4: Security Setup
├── Biometric enrollment (fingerprint/face)
├── PIN backup creation (6 digits)
└── Recovery method selection

Step 5: Wealth ID Created
├── Show wallet address
├── Explain non-custodial nature
├── First action prompt (fund/explore)
```

#### Content Requirements
- [ ] Animated explainer: "Your Keys, Your Control"
- [ ] MPC technology simplified video (60 sec)
- [ ] Step-by-step onboarding screenshots
- [ ] FAQ: "What if I lose my phone?"
- [ ] Security comparison infographic

---

### 2.1.2 KYC/KYB Process: Decentralized Identity

#### DID (Decentralized Identity) Concept

**The Problem with Traditional KYC**
```
Traditional KYC:
[User Data] -> [Company Database] -> [Breach Risk] -> [Data Sold]

VIDDHANA DID:
[User Data] -> [Encrypted Credential] -> [User Controls] -> [Selective Disclosure]
```

#### Privacy-Preserving Verification

**Zero-Knowledge Proofs in Action**
| Verification Need | Traditional Approach | VIDDHANA DID Approach |
|-------------------|---------------------|----------------------|
| Age verification | Submit full ID | Prove "over 18" without revealing DOB |
| Income verification | Submit pay stubs | Prove "income > $X" without exact amount |
| Residency | Submit utility bills | Prove "resides in [country]" only |
| Accreditation | Full financial disclosure | Prove "qualified investor" status |

#### KYC Tiers

| Tier | Verification Required | Limits | Features |
|------|----------------------|--------|----------|
| **Tier 0** | Email only | $100/month | Explore, learn, testnet |
| **Tier 1** | Phone + Basic ID | $10,000/month | Full DeFi, RWA up to $1K |
| **Tier 2** | Full KYC + Liveness | $100,000/month | All features, higher limits |
| **Tier 3** | Enhanced Due Diligence | Unlimited | Institutional features |

#### Verification Flow

```
Document Verification:
├── ID Type Selection
│   ├── Passport
│   ├── National ID
│   ├── Driver's License
│   └── Residence Permit
│
├── Document Capture
│   ├── Front side photo
│   ├── Back side photo (if applicable)
│   └── AI quality check (blur, glare, corners)
│
├── Liveness Check
│   ├── Face match to document
│   ├── Active liveness (blink, turn head)
│   └── Passive liveness (AI detection)
│
├── Data Extraction
│   ├── OCR processing
│   ├── User confirmation of data
│   └── Discrepancy handling
│
└── Credential Issuance
    ├── DID credential created
    ├── Stored in user's wallet
    └── Selective disclosure enabled
```

#### Regional Considerations (SE Asia)

| Country | Primary ID | Notes |
|---------|-----------|-------|
| Vietnam | CCCD (Citizen ID) | 12-digit format, chip-enabled |
| Indonesia | KTP (National ID) | NIK number, provincial codes |
| Thailand | Thai ID Card | 13-digit citizen ID |
| Philippines | PhilSys ID | Recently introduced, backup: Passport |
| Malaysia | MyKad | Smart card with biometric |
| Singapore | NRIC | Well-established system |

#### Content Requirements
- [ ] KYC process walkthrough video
- [ ] Privacy explainer: "Your data stays yours"
- [ ] Tier comparison infographic
- [ ] Document preparation guide by country
- [ ] FAQ: Common verification issues

---

## 2.2 Funding Your Account

### 2.2.1 Fiat On-Ramp: Local Bank Connections

#### Supported Methods by Region

**Vietnam**
| Method | Provider | Fees | Speed | Limits |
|--------|----------|------|-------|--------|
| Bank Transfer | VietQR | 0% | Instant | $10 - $50,000 |
| E-Wallet | MoMo | 1% | Instant | $10 - $2,000 |
| E-Wallet | ZaloPay | 1% | Instant | $10 - $2,000 |
| Card | Visa/MC | 2.5% | Instant | $10 - $5,000 |

**Indonesia**
| Method | Provider | Fees | Speed | Limits |
|--------|----------|------|-------|--------|
| Bank Transfer | QRIS | 0% | Instant | $10 - $50,000 |
| E-Wallet | GoPay | 1% | Instant | $10 - $2,000 |
| E-Wallet | OVO | 1% | Instant | $10 - $2,000 |
| E-Wallet | DANA | 1% | Instant | $10 - $2,000 |
| Card | Visa/MC | 2.5% | Instant | $10 - $5,000 |

**Thailand**
| Method | Provider | Fees | Speed | Limits |
|--------|----------|------|-------|--------|
| Bank Transfer | PromptPay | 0% | Instant | $10 - $50,000 |
| E-Wallet | TrueMoney | 1% | Instant | $10 - $3,000 |
| Card | Visa/MC | 2.5% | Instant | $10 - $5,000 |

**Philippines**
| Method | Provider | Fees | Speed | Limits |
|--------|----------|------|-------|--------|
| Bank Transfer | InstaPay | 0.5% | Instant | $10 - $10,000 |
| E-Wallet | GCash | 1.5% | Instant | $10 - $2,000 |
| E-Wallet | Maya | 1.5% | Instant | $10 - $2,000 |
| Card | Visa/MC | 2.5% | Instant | $10 - $5,000 |

#### Open Banking Integration

**Technical Flow**
```
User                    VIDDHANA                  Bank
  |                        |                        |
  |-- Select Bank -------->|                        |
  |                        |-- OAuth Redirect ----->|
  |<---------------------- Bank Login Screen -------|
  |-- Enter Credentials ---|----------------------->|
  |<------------------- Auth Token -----------------|
  |                        |<-- Account Access -----|
  |<-- Show Balance -------|                        |
  |-- Confirm Transfer --->|                        |
  |                        |-- Initiate Transfer -->|
  |                        |<-- Confirmation -------|
  |<-- Funds Credited -----|                        |
```

#### User Interface Flow

```
Funding Screen
├── "Add Money" button
│
├── Amount Input
│   ├── Preset amounts: $10, $50, $100, $500
│   ├── Custom amount field
│   └── Currency selector (local fiat)
│
├── Payment Method Selection
│   ├── Saved methods (if any)
│   ├── Bank Transfer (recommended)
│   ├── E-Wallets
│   ├── Card payment
│   └── Crypto deposit (link to 2.2.2)
│
├── Review Screen
│   ├── Amount
│   ├── Fees breakdown
│   ├── Estimated arrival
│   └── Exchange rate (if applicable)
│
└── Confirmation
    ├── Success animation
    ├── Updated balance
    └── Next steps suggestion
```

#### Content Requirements
- [ ] Payment method comparison by country
- [ ] Bank connection tutorial video
- [ ] Fee calculator widget
- [ ] FAQ: Failed transactions, refunds
- [ ] Troubleshooting guide

---

### 2.2.2 Crypto Deposits: Bridge to Atlas Chain

#### Supported Networks for Bridging

| Source Network | Token Support | Bridge Time | Fees |
|----------------|---------------|-------------|------|
| Ethereum | ETH, USDC, USDT, DAI | 10-15 min | $5-20 |
| Arbitrum | ETH, USDC, ARB | 2-5 min | $0.50-2 |
| Optimism | ETH, USDC, OP | 2-5 min | $0.50-2 |
| Base | ETH, USDC | 2-5 min | $0.50-2 |
| Polygon | MATIC, USDC, USDT | 5-10 min | $0.10-1 |
| Solana | SOL, USDC | 1-3 min | $0.01-0.50 |
| BNB Chain | BNB, USDC, USDT | 3-5 min | $0.20-1 |

#### Bridge Architecture

```
Source Chain                VIDDHANA Bridge               Atlas Chain (L3)
     |                            |                            |
     |-- Lock Assets ------------>|                            |
     |                            |-- Verify Lock ----------->|
     |                            |                            |
     |                            |-- Mint Wrapped ---------->|
     |                            |                            |
     |<-- Confirmation -----------|<-- Confirmation -----------|
```

#### Bridge User Flow

```
Crypto Deposit Screen
├── Network Selection
│   ├── Show supported networks
│   ├── "More networks coming soon"
│   └── Network recommendation based on balance
│
├── Token Selection
│   ├── Native tokens
│   ├── Stablecoins
│   └── Other supported tokens
│
├── Amount Input
│   ├── Max button
│   ├── Available balance display
│   └── Network fee estimation
│
├── Bridge Options
│   ├── Standard (lowest fees)
│   ├── Fast (priority processing)
│   └── Fee comparison
│
├── Wallet Connection
│   ├── WalletConnect
│   ├── MetaMask
│   ├── Coinbase Wallet
│   ├── Phantom (Solana)
│   └── Other popular wallets
│
├── Transaction Confirmation
│   ├── Amount
│   ├── Bridge fees
│   ├── You will receive (net)
│   └── Estimated time
│
└── Bridge Progress
    ├── Step 1: Transaction submitted
    ├── Step 2: Confirmations (X/Y)
    ├── Step 3: Bridge processing
    ├── Step 4: Funds received
    └── View on explorer links
```

#### Security Measures

| Security Layer | Description |
|----------------|-------------|
| Multi-sig validators | 7-of-11 validator threshold |
| Time-locks | Large transfers have delay |
| Rate limits | Prevent bridge draining |
| Insurance | Bridge insurance fund |
| Monitoring | 24/7 anomaly detection |

#### Content Requirements
- [ ] Bridge explainer video
- [ ] Network comparison guide
- [ ] Step-by-step bridging tutorial
- [ ] FAQ: "Where are my funds?"
- [ ] Bridge status dashboard

---

## 2.3 The "WealthForge Challenge"

### 2.3.1 Concept Overview

#### Challenge Description
> A risk-free 30-day trial for new users to experience AI-powered investing without downside risk.

#### Value Proposition
```
User Risk: $0
Potential Gain: Keep 100% of profits
Protection: VIDDHANA covers losses up to $100
Duration: 30 days
AI Access: Full Prometheus capabilities
```

#### Challenge Terms

| Parameter | Value |
|-----------|-------|
| Eligibility | New users, verified Tier 1+ |
| Starting Capital | User deposits $50-$100 |
| Loss Coverage | Up to $100 (VIDDHANA absorbs) |
| Profit Split | User keeps 100% |
| Duration | 30 days from activation |
| AI Strategy | Conservative growth profile |
| One-time offer | Cannot be repeated |

### 2.3.2 How It Works

#### Mechanics Breakdown

```
Day 0: User Setup
├── Complete Tier 1 KYC
├── Deposit $50-$100
└── Activate WealthForge Challenge

Days 1-30: AI Trading Period
├── Prometheus manages portfolio
├── Conservative strategy applied
├── User can observe all trades
├── Daily performance updates
└── Educational content delivered

Day 31: Settlement
├── Calculate total return
├── If Profit: User keeps all gains + principal
├── If Loss: VIDDHANA covers loss, user gets principal back
└── Challenge completion badge awarded
```

#### User Journey

```
[Signup] --> [KYC] --> [Deposit $50-100]
                             |
                             v
                   [Activate Challenge]
                             |
                             v
                    [30-Day AI Trading]
                             |
              +--------------+--------------+
              |                             |
              v                             v
        [Profit Made]                  [Loss Incurred]
              |                             |
              v                             v
    [User Keeps 100%]           [VIDDHANA Covers Up to $100]
              |                             |
              +--------------+--------------+
                             |
                             v
                   [Challenge Complete]
                             |
                             v
                    [Continue as User]
                             |
              +--------------+--------------+
              |              |              |
              v              v              v
         [Premium]      [Standard]     [Withdraw]
```

### 2.3.3 Step-by-Step Tutorial

#### Pre-Challenge Checklist
- [ ] Account created
- [ ] Email verified
- [ ] Phone verified
- [ ] Tier 1 KYC complete
- [ ] Bank/wallet connected
- [ ] Initial deposit ready

#### Tutorial Steps

**Step 1: Access the Challenge**
```
Navigation: Home > WealthForge Challenge
- Located prominently on dashboard for new users
- Banner showing "Risk-Free Trial Available"
- "Start Challenge" button
```

**Step 2: Review Terms**
```
Challenge Agreement Screen:
├── Summary of how it works
├── Terms and conditions
├── FAQ quick links
├── Risk disclosure
└── "I Understand, Continue" button
```

**Step 3: Fund the Challenge**
```
Funding Screen:
├── Minimum: $50 | Maximum: $100
├── Recommended: $100 (maximize learning)
├── Payment method selection
├── Deposit confirmation
└── Funds credited notification
```

**Step 4: Confirm Activation**
```
Activation Screen:
├── 30-day countdown preview
├── AI strategy overview
├── What to expect
├── Final confirmation
└── "Activate WealthForge Challenge"
```

**Step 5: Monitor Progress**
```
Challenge Dashboard:
├── Days remaining counter
├── Current portfolio value
├── Profit/Loss display
├── AI activity log
├── Educational tips carousel
└── "Learn More" links
```

**Step 6: Challenge Completion**
```
Results Screen:
├── Final performance summary
├── Trades made during period
├── Strategy insights
├── Profit withdrawal option
├── "Continue Investing" CTA
└── Achievement badge awarded
```

### 2.3.4 Marketing & Gamification

#### Challenge Badges

| Badge | Requirement | Benefit |
|-------|-------------|---------|
| WealthForge Graduate | Complete challenge | Profile badge |
| Profit Pioneer | Finish with >5% gain | Fee discount (0.20% vs 0.25%) |
| Steady Hand | Finish with >0% gain | Priority support |
| Risk Taker | Chose aggressive AI mode | Community recognition |

#### Social Sharing

```
Share Templates:
├── "I just completed the WealthForge Challenge!"
├── "30 days, X% return, zero risk. Try VIDDHANA"
├── Shareable performance card (no sensitive data)
└── Referral link embedding
```

#### Leaderboard (Optional)
- Anonymous rankings
- Daily/weekly/monthly views
- Opt-in only
- No real amounts shown (percentages only)

### 2.3.5 Content Requirements

#### Tutorial Content
- [ ] Video: "What is the WealthForge Challenge?" (2 min)
- [ ] Interactive walkthrough overlay
- [ ] FAQ section
- [ ] Terms and conditions page
- [ ] Success story testimonials

#### Educational Content During Challenge
- [ ] Day 1: "Welcome to AI Investing"
- [ ] Day 3: "Understanding Your Portfolio"
- [ ] Day 7: "How Prometheus Makes Decisions"
- [ ] Day 14: "Reading Your Performance"
- [ ] Day 21: "Advanced Features Preview"
- [ ] Day 28: "What's Next After the Challenge"

#### Support Content
- [ ] "My challenge isn't working" troubleshooting
- [ ] "Can I add more money?" FAQ
- [ ] "Can I withdraw during challenge?" FAQ
- [ ] Contact support flow

---

## Design Specifications

### Visual Identity for Section 2
- **Primary Color**: Yellow (#FFD600) - Action, Energy
- **Secondary Color**: Blue (#2196F3) - Trust, Clarity
- **Typography**: Friendly, approachable, clear
- **Imagery**: Diverse SE Asian users, simple illustrations

### Interactive Elements
1. **Onboarding Progress Bar**
   - Shows completion percentage
   - Estimated time remaining
   - Skip/continue options

2. **KYC Document Guide**
   - Camera overlay with document frame
   - Real-time quality feedback
   - Tips for common issues

3. **Funding Calculator**
   - Compare payment methods
   - Show fees in real-time
   - Recommend best option

4. **Challenge Progress Tracker**
   - 30-day visual timeline
   - Daily milestone markers
   - Performance graph overlay

### Accessibility Requirements
- WCAG 2.1 AA compliance
- Screen reader compatible
- High contrast mode
- Font size adjustments
- Voice input support (future)

### Localization Requirements
- English (Primary)
- Vietnamese
- Indonesian (Bahasa)
- Thai
- Filipino (future)

---

## Technical Requirements

### Integration Points

| Feature | Integration | Priority |
|---------|-------------|----------|
| MPC Wallet | Fireblocks / Fordefi | P0 |
| Social Login | Auth0 / Firebase | P0 |
| KYC Provider | Sumsub / Jumio | P0 |
| Fiat On-Ramp | MoonPay / Transak | P0 |
| Open Banking | Brick (SE Asia) | P1 |
| Bridge | LayerZero / Wormhole | P0 |

### Security Requirements
- End-to-end encryption for all user data
- Biometric data stored on-device only
- KYC data encrypted at rest
- Bridge audited by CertiK

### Performance Requirements
- Onboarding < 3 minutes (happy path)
- KYC verification < 24 hours (90th percentile)
- Fiat deposit confirmation < 1 minute
- Bridge completion < 15 minutes

---

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Onboarding Completion Rate | >80% | Funnel analytics |
| KYC Pass Rate | >90% | Verification provider |
| First Deposit Rate | >60% | Event tracking |
| Challenge Activation Rate | >50% | Event tracking |
| Challenge Completion Rate | >85% | Event tracking |
| Post-Challenge Retention | >70% | Cohort analysis |
| Time to First Investment | <10 minutes | Event tracking |

---

## Dependencies
- MPC wallet provider contract
- KYC provider contract
- Fiat payment processor agreements
- Bridge protocol integration
- Localization team
- Tutorial video production

## Related Documents
- [01_INTRODUCTION_VISION.md](./01_INTRODUCTION_VISION.md) - Previous
- [03_TECHNOLOGY_ARCHITECTURE.md](./03_TECHNOLOGY_ARCHITECTURE.md) - Next
