import { Coins, TrendingUp, Lock, Users, Flame, ArrowRight, PieChart, Wallet, Building2, Code, Diamond } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Tokenomics | VIDDHANA",
  description: "$BTCD (BTC Diamond) - The native utility and governance token powering the VIDDHANA ecosystem.",
};

export default function TokenomicsPage() {
  const distribution = [
    { label: "Public Sale", percentage: 20, color: "bg-primary-green", description: "Token Generation Event & DEX liquidity" },
    { label: "Ecosystem & Rewards", percentage: 25, color: "bg-blue-500", description: "Staking rewards, WealthForge, airdrops" },
    { label: "Team & Advisors", percentage: 15, color: "bg-purple-500", description: "4-year vesting with 1-year cliff" },
    { label: "Treasury", percentage: 15, color: "bg-orange-500", description: "Protocol development & operations" },
    { label: "Private Sale", percentage: 10, color: "bg-pink-500", description: "Early investors with vesting" },
    { label: "Liquidity", percentage: 10, color: "bg-cyan-500", description: "DEX & CEX market making" },
    { label: "Reserve", percentage: 5, color: "bg-yellow-500", description: "Emergency fund & future initiatives" },
  ];

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="container-custom mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-green/10 border border-primary-green/20 mb-6">
            <Diamond className="w-4 h-4 text-primary-green" />
            <span className="text-sm font-medium text-primary-green">Tokenomics</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-primary-green">$BTCD</span>
            <br />
            <span className="text-foreground">BTC Diamond</span>
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            The native utility and governance token powering the VIDDHANA ecosystem. 
            Stake, vote, and earn while building your wealth.
          </p>
        </div>
      </section>

      {/* Token Stats */}
      <section className="container-custom mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-green mb-2">1B</div>
              <div className="text-sm text-muted">Total Supply</div>
            </div>
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-green mb-2">BTCD</div>
              <div className="text-sm text-muted">Token Symbol</div>
            </div>
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-green mb-2">18</div>
              <div className="text-sm text-muted">Decimals</div>
            </div>
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-green mb-2">L3</div>
              <div className="text-sm text-muted">Atlas Chain</div>
            </div>
          </div>
        </div>
      </section>

      {/* Token Distribution */}
      <section className="container-custom mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Token Distribution</h2>
            <p className="text-muted max-w-2xl mx-auto">
              Carefully designed allocation to ensure long-term sustainability, 
              fair distribution, and ecosystem growth.
            </p>
          </div>

          {/* Distribution Bar */}
          <div className="bg-surface-elevated border border-border rounded-2xl p-8 mb-8">
            <div className="flex h-8 rounded-lg overflow-hidden mb-8">
              {distribution.map((item, i) => (
                <div
                  key={i}
                  className={`${item.color} relative group cursor-pointer transition-all hover:opacity-80`}
                  style={{ width: `${item.percentage}%` }}
                >
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-surface text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                    {item.label}: {item.percentage}%
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {distribution.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-4 h-4 rounded ${item.color} mt-0.5 flex-shrink-0`} />
                  <div>
                    <div className="font-medium text-foreground">
                      {item.label} <span className="text-muted">({item.percentage}%)</span>
                    </div>
                    <div className="text-xs text-muted">{item.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Token Utility */}
      <section className="container-custom mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Token Utility</h2>
            <p className="text-muted max-w-2xl mx-auto">
              $BTCD is designed with multiple utility functions to drive value and ecosystem participation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-surface-elevated border border-border rounded-xl p-6">
              <div className="w-12 h-12 rounded-lg bg-primary-green/20 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary-green" />
              </div>
              <h3 className="text-lg font-bold mb-2">Governance</h3>
              <p className="text-sm text-muted">
                Vote on protocol upgrades, fee structures, new asset listings, 
                and treasury allocations. 1 BTCD = 1 Vote.
              </p>
            </div>

            <div className="bg-surface-elevated border border-border rounded-xl p-6">
              <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">Staking Rewards</h3>
              <p className="text-sm text-muted">
                Stake BTCD to earn protocol fees, bonus yields on RWA investments, 
                and exclusive access to premium features.
              </p>
            </div>

            <div className="bg-surface-elevated border border-border rounded-xl p-6">
              <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                <Wallet className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">Fee Discounts</h3>
              <p className="text-sm text-muted">
                Hold BTCD to receive up to 50% discount on platform fees, 
                including trading, RWA management, and AI services.
              </p>
            </div>

            <div className="bg-surface-elevated border border-border rounded-xl p-6">
              <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">WealthForge Access</h3>
              <p className="text-sm text-muted">
                Required for participation in premium DeFi challenges, 
                exclusive tournaments, and earning multipliers.
              </p>
            </div>

            <div className="bg-surface-elevated border border-border rounded-xl p-6">
              <div className="w-12 h-12 rounded-lg bg-pink-500/20 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">RWA Priority</h3>
              <p className="text-sm text-muted">
                BTCD stakers get priority access to new RWA listings, 
                exclusive investment opportunities, and whitelist spots.
              </p>
            </div>

            <div className="bg-surface-elevated border border-border rounded-xl p-6">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold mb-2">AI Prometheus</h3>
              <p className="text-sm text-muted">
                Unlock advanced AI features, personalized strategies, 
                and priority access to new AI capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Deflationary Mechanism */}
      <section className="container-custom mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-orange-500/20 flex items-center justify-center">
                <Flame className="w-8 h-8 text-orange-400" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">Buyback & Burn</h2>
                <p className="text-muted">Deflationary Token Mechanism</p>
              </div>
            </div>
            <p className="text-muted mb-6">
              VIDDHANA implements a sustainable buyback and burn mechanism to reduce circulating supply 
              over time, creating deflationary pressure on the BTCD token.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-surface/50 p-4 rounded-xl">
                <div className="text-2xl font-bold text-orange-400 mb-1">30%</div>
                <div className="text-sm text-muted">Of protocol fees used for buybacks</div>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl">
                <div className="text-2xl font-bold text-orange-400 mb-1">Weekly</div>
                <div className="text-sm text-muted">Burn events with on-chain proof</div>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl">
                <div className="text-2xl font-bold text-orange-400 mb-1">500M</div>
                <div className="text-sm text-muted">Target supply after burns</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Revenue Model */}
      <section className="container-custom mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-surface-elevated border border-border rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <PieChart className="w-8 h-8 text-primary-green" />
              Revenue Model
            </h2>
            <p className="text-muted mb-8">
              VIDDHANA generates sustainable revenue through multiple streams, ensuring long-term protocol health.
            </p>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface rounded-xl">
                <div>
                  <div className="font-medium">Protocol Fees</div>
                  <div className="text-sm text-muted">Trading, swaps, and transfers</div>
                </div>
                <div className="text-primary-green font-bold">0.1% - 0.3%</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface rounded-xl">
                <div>
                  <div className="font-medium">RWA Management</div>
                  <div className="text-sm text-muted">Asset tokenization and custody</div>
                </div>
                <div className="text-primary-green font-bold">1% - 2% AUM</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface rounded-xl">
                <div>
                  <div className="font-medium">Yield Spread</div>
                  <div className="text-sm text-muted">DeFi strategy performance fees</div>
                </div>
                <div className="text-primary-green font-bold">10% of yield</div>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface rounded-xl">
                <div>
                  <div className="font-medium">AI Premium</div>
                  <div className="text-sm text-muted">Advanced AI features subscription</div>
                </div>
                <div className="text-primary-green font-bold">$9.99/mo</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join the Ecosystem</h2>
          <p className="text-muted mb-8 max-w-2xl mx-auto">
            Be part of the VIDDHANA journey. Explore our roadmap or check out the platform preview.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium bg-primary-green text-[#0f172a] hover:bg-primary-green-dark transition-colors"
            >
              View Roadmap
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/docs"
              className="px-6 py-3 rounded-lg font-medium border border-border hover:bg-surface transition-colors"
            >
              Read Documentation
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
