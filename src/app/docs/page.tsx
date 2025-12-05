import { Sparkles, Brain, Blocks, Coins, Radio, Target, Shield, Zap, Globe, TrendingUp } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Documentation | VIDDHANA",
  description: "Learn about VIDDHANA - The Personal Wealth Operating System powered by AI and blockchain technology.",
};

export default function DocsPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="container-custom mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-green/10 border border-primary-green/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary-green" />
            <span className="text-sm font-medium text-primary-green">Documentation</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-primary-green">VIDDHANA</span>
            <br />
            <span className="text-foreground">Personal Wealth Operating System</span>
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            Democratizing wealth management through AI, blockchain, and real-world assets. 
            Building a future where everyone has access to sophisticated financial tools.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="container-custom mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-surface-elevated border border-border rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <Target className="w-8 h-8 text-primary-green" />
              Our Vision
            </h2>
            <div className="space-y-4 text-muted">
              <p>
                <strong className="text-foreground">VIDDHANA</strong> (Sanskrit: "prosperity through knowledge") is building the 
                world&apos;s first <strong className="text-primary-green">Personal Wealth Operating System (PWOS)</strong> - a comprehensive 
                platform that combines artificial intelligence, Layer 3 blockchain infrastructure, decentralized finance, 
                and real-world asset tokenization.
              </p>
              <p>
                We believe that sophisticated wealth management tools should not be exclusive to the ultra-wealthy. 
                Our mission is to democratize access to these tools, enabling everyone to build and preserve wealth 
                with the same strategies used by institutional investors.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="bg-surface p-4 rounded-xl text-center">
                  <div className="text-3xl font-bold text-primary-green mb-1">$100B</div>
                  <div className="text-sm text-muted">Target AUM by 2030</div>
                </div>
                <div className="bg-surface p-4 rounded-xl text-center">
                  <div className="text-3xl font-bold text-primary-green mb-1">10M+</div>
                  <div className="text-sm text-muted">Target Users</div>
                </div>
                <div className="bg-surface p-4 rounded-xl text-center">
                  <div className="text-3xl font-bold text-primary-green mb-1">SEA</div>
                  <div className="text-sm text-muted">Primary Market Focus</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars Section */}
      <section className="container-custom mb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Four Pillars</h2>
            <p className="text-muted max-w-2xl mx-auto">
              VIDDHANA is built on four interconnected technological pillars that work together 
              to create a comprehensive wealth management ecosystem.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Pillar 1: AI Prometheus */}
            <div id="prometheus" className="bg-surface-elevated border border-border rounded-2xl p-8 scroll-mt-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center">
                  <Brain className="w-7 h-7 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">AI Prometheus</h3>
                  <p className="text-sm text-muted">Artificial Intelligence Engine</p>
                </div>
              </div>
              <div className="space-y-4 text-muted">
                <p>
                  The cognitive core of VIDDHANA, AI Prometheus provides personalized financial guidance 
                  using advanced machine learning and natural language processing.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Smart Portfolio Management</strong> - AI-driven asset allocation and rebalancing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Risk Assessment</strong> - Real-time market analysis and risk profiling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Conversational Interface</strong> - Natural language financial advisor</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Predictive Analytics</strong> - Market trend forecasting and opportunity detection</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillar 2: Atlas Chain */}
            <div id="atlas-chain" className="bg-surface-elevated border border-border rounded-2xl p-8 scroll-mt-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center">
                  <Blocks className="w-7 h-7 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Atlas Chain</h3>
                  <p className="text-sm text-muted">Layer 3 Blockchain Infrastructure</p>
                </div>
              </div>
              <div className="space-y-4 text-muted">
                <p>
                  A purpose-built Layer 3 blockchain optimized for financial applications, 
                  providing the speed, security, and scalability needed for real-world asset management.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">High Throughput</strong> - 10,000+ TPS with sub-second finality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Low Fees</strong> - Minimal transaction costs for micro-investments</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">EVM Compatible</strong> - Full Ethereum tooling and smart contract support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Native Compliance</strong> - Built-in KYC/AML and regulatory features</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillar 3: DeFi & RWA */}
            <div id="rwa" className="bg-surface-elevated border border-border rounded-2xl p-8 scroll-mt-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-green/20 to-green-600/20 flex items-center justify-center">
                  <Coins className="w-7 h-7 text-primary-green" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">DeFi & RWA</h3>
                  <p className="text-sm text-muted">Real-World Asset Tokenization</p>
                </div>
              </div>
              <div className="space-y-4 text-muted">
                <p>
                  Bridging traditional finance and blockchain through tokenization of real-world assets, 
                  making previously inaccessible investments available to everyone.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-primary-green mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Real Estate Tokens</strong> - Fractional ownership of premium properties</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-primary-green mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Bond Tokenization</strong> - Access to corporate and government bonds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-primary-green mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Commodity Exposure</strong> - Gold, silver, and other commodities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-primary-green mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Yield Strategies</strong> - Automated yield farming across protocols</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Pillar 4: DePIN */}
            <div id="depin" className="bg-surface-elevated border border-border rounded-2xl p-8 scroll-mt-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center">
                  <Radio className="w-7 h-7 text-orange-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">DePIN Oracle</h3>
                  <p className="text-sm text-muted">Decentralized Physical Infrastructure</p>
                </div>
              </div>
              <div className="space-y-4 text-muted">
                <p>
                  Our DePIN network provides verified real-world data feeds and physical infrastructure 
                  integration, ensuring accurate asset valuations and real-time market data.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Asset Verification</strong> - IoT-powered proof of physical assets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Price Oracles</strong> - Decentralized and tamper-proof price feeds</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Node Network</strong> - Community-operated infrastructure nodes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Zap className="w-4 h-4 text-orange-400 mt-1 flex-shrink-0" />
                    <span><strong className="text-foreground">Data Marketplace</strong> - Monetize verified real-world data</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WealthForge Section */}
      <section id="wealthforge" className="container-custom mb-20 scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary-green/10 to-blue-500/10 border border-primary-green/20 rounded-2xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-xl bg-primary-green/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-primary-green" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">WealthForge</h2>
                <p className="text-muted">Gamified DeFi Experience</p>
              </div>
            </div>
            <p className="text-muted mb-6">
              WealthForge transforms complex DeFi strategies into engaging, game-like challenges. 
              Users learn wealth-building techniques through interactive missions while earning 
              real rewards.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-surface/50 p-4 rounded-xl">
                <h4 className="font-bold mb-2 text-foreground">Daily Quests</h4>
                <p className="text-sm text-muted">Complete financial tasks to earn XP and rewards</p>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl">
                <h4 className="font-bold mb-2 text-foreground">Strategy Battles</h4>
                <p className="text-sm text-muted">Compete with others on investment performance</p>
              </div>
              <div className="bg-surface/50 p-4 rounded-xl">
                <h4 className="font-bold mb-2 text-foreground">Achievement NFTs</h4>
                <p className="text-sm text-muted">Unlock exclusive badges and benefits</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="container-custom mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-surface-elevated border border-border rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary-green" />
              Security & Compliance
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-3 text-foreground">Technical Security</h4>
                <ul className="space-y-2 text-muted">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Multi-signature wallet infrastructure
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Regular third-party security audits
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Bug bounty program
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Insurance fund protection
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-3 text-foreground">Regulatory Compliance</h4>
                <ul className="space-y-2 text-muted">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    KYC/AML integration
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Licensed operations in target markets
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Transparent on-chain governance
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-green" />
                    Regular compliance reporting
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Explore?</h2>
          <p className="text-muted mb-8 max-w-2xl mx-auto">
            Learn more about our tokenomics, roadmap, or explore the platform preview to see what&apos;s coming.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/tokenomics"
              className="px-6 py-3 rounded-lg font-medium bg-primary-green text-[#0f172a] hover:bg-primary-green-dark transition-colors"
            >
              View Tokenomics
            </Link>
            <Link
              href="/roadmap"
              className="px-6 py-3 rounded-lg font-medium border border-border hover:bg-surface transition-colors"
            >
              See Roadmap
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-lg font-medium border border-primary-green/30 text-primary-green hover:bg-primary-green/10 transition-colors"
            >
              Platform Preview
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
