import Link from "next/link";
import {
  Brain,
  Layers,
  Building2,
  Cpu,
  ArrowRight,
  Shield,
  Zap,
  Globe,
  TrendingUp,
  Lock,
  Users,
  Award,
  Rocket,
  CheckCircle2,
  XCircle,
  Minus,
  ChevronRight,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/components/ui/utils";

// Problem Cards Data
const problems = [
  {
    icon: XCircle,
    title: "CeFi Failures",
    description:
      "FTX, Celsius, BlockFi collapsed - $50B+ lost. Centralized finance fails when you need it most.",
    stat: "$50B+",
    statLabel: "Lost to CeFi collapses",
  },
  {
    icon: TrendingUp,
    title: "Inflation Trap",
    description:
      "Traditional savings yield 0.5% while inflation runs 5-8%. Your money loses value daily.",
    stat: "-4.5%",
    statLabel: "Real returns on savings",
  },
  {
    icon: Lock,
    title: "Access Barriers",
    description:
      "Premium investments require $1M+ minimums. Real estate, private equity locked away from 99%.",
    stat: "$1M+",
    statLabel: "Minimum for alternatives",
  },
];

// Four Pillars Data
const pillars = [
  {
    icon: Brain,
    title: "AI Prometheus",
    subtitle: "Intelligent Wealth Optimization",
    description:
      "24/7 AI-powered portfolio management that analyzes markets, optimizes yields, and protects against risks. Your personal wealth AI that never sleeps.",
    color: "primary-green",
    features: ["Predictive Analytics", "Auto-Rebalancing", "Risk Management"],
  },
  {
    icon: Layers,
    title: "Atlas Chain",
    subtitle: "Layer 3 Infrastructure",
    description:
      "Purpose-built L3 blockchain with sub-second finality, near-zero fees, and infinite scalability. Built for real-world asset transactions.",
    color: "accent-gold",
    features: ["<1s Finality", "$0.001 Fees", "100K+ TPS"],
  },
  {
    icon: Building2,
    title: "DeFi & RWA",
    subtitle: "Real-World Asset Integration",
    description:
      "Tokenized real estate, commodities, and revenue streams accessible from $100. Own fractional shares of premium assets globally.",
    color: "wealth-purple",
    features: ["Fractional Ownership", "Global Assets", "Yield Generating"],
  },
  {
    icon: Cpu,
    title: "DePIN Oracle",
    subtitle: "Decentralized Infrastructure",
    description:
      "Real-time data feeds from decentralized sensors and validators. Trustless verification for all asset valuations and transactions.",
    color: "info",
    features: ["Real-time Data", "Trustless", "Decentralized"],
  },
];

// Features Data
const features = [
  {
    icon: Shield,
    title: "Battle-Tested Security",
    description: "Multi-sig vaults, insurance coverage, and continuous audits",
  },
  {
    icon: Zap,
    title: "Instant Settlements",
    description: "Sub-second transaction finality on Atlas Chain L3",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Invest in assets from 50+ countries with one platform",
  },
  {
    icon: Users,
    title: "Community Governance",
    description: "BTCD holders vote on protocol upgrades and treasury",
  },
  {
    icon: Award,
    title: "WealthForge Rewards",
    description: "Gamified challenges with real crypto prizes",
  },
  {
    icon: Rocket,
    title: "DeFi Innovation",
    description: "Cutting-edge yield strategies and liquidity solutions",
  },
];

// Comparison Data
const comparisonData = [
  {
    feature: "Minimum Investment",
    viddhana: "$100",
    banks: "$10,000+",
    crypto: "$0",
    viddhanaHighlight: true,
  },
  {
    feature: "Annual Yield",
    viddhana: "8-15%",
    banks: "0.5-2%",
    crypto: "Variable",
    viddhanaHighlight: true,
  },
  {
    feature: "Transaction Speed",
    viddhana: "<1 second",
    banks: "1-5 days",
    crypto: "Minutes",
    viddhanaHighlight: true,
  },
  {
    feature: "Real-World Assets",
    viddhana: true,
    banks: true,
    crypto: false,
    isBoolean: true,
  },
  {
    feature: "AI Optimization",
    viddhana: true,
    banks: false,
    crypto: false,
    isBoolean: true,
    viddhanaHighlight: true,
  },
  {
    feature: "Self-Custody",
    viddhana: true,
    banks: false,
    crypto: true,
    isBoolean: true,
  },
  {
    feature: "24/7 Trading",
    viddhana: true,
    banks: false,
    crypto: true,
    isBoolean: true,
  },
  {
    feature: "Insurance Coverage",
    viddhana: true,
    banks: true,
    crypto: false,
    isBoolean: true,
  },
];

// Roadmap Data
const roadmap = [
  {
    phase: "Q4 2024",
    title: "Foundation",
    status: "completed",
    items: [
      "Core Team & Advisory Board",
      "Whitepaper & Documentation",
      "Community Building",
      "Initial Development",
    ],
  },
  {
    phase: "Q1 2025",
    title: "Mainnet Launch",
    status: "completed",
    items: [
      "Viddhana Blockchain Mainnet",
      "$BTCD Token Live",
      "Block Explorer Launch",
      "Mining Pool & Web Miner",
    ],
  },
  {
    phase: "Q2 2025",
    title: "Ecosystem Growth",
    status: "current",
    items: [
      "AI Prometheus Beta",
      "RWA Marketplace Alpha",
      "Mobile App Development",
      "Partnership Expansion",
    ],
  },
  {
    phase: "Q3-Q4 2025",
    title: "Full Platform",
    status: "upcoming",
    items: [
      "WealthForge Launch",
      "DePIN Oracle Network",
      "Cross-chain Bridge",
      "DAO Governance",
    ],
  },
];

// Tokenomics Preview
const tokenomicsPreview = [
  { label: "Public Sale", percentage: 20, color: "#00C853" },
  { label: "Ecosystem & Rewards", percentage: 25, color: "#2196F3" },
  { label: "Team & Advisors", percentage: 15, color: "#9C27B0" },
  { label: "Treasury", percentage: 15, color: "#FF5722" },
  { label: "Private Sale & Liquidity", percentage: 25, color: "#FFD700" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-green/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-gold/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-wealth-purple/10 rounded-full blur-3xl" />
        </div>

        <div className="relative container-custom py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            {/* Badge */}
            <div className="mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-green/10 border border-primary-green/20 text-primary-green text-sm font-medium">
                <span className="w-2 h-2 bg-primary-green rounded-full animate-pulse" />
                Mainnet Live
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>

            {/* Heading */}
            <h1 className="heading-1 mb-6 leading-tight">
              Democratizing Wealth through{" "}
              <span className="gradient-text-primary">AI</span>,{" "}
              <span className="gradient-text-gold">L3 Blockchain</span> &{" "}
              <span className="text-wealth-purple">RWAs</span>
            </h1>

            {/* Subtitle */}
            <p className="body-large mb-10 max-w-2xl mx-auto">
              VIDDHANA combines artificial intelligence, purpose-built blockchain
              infrastructure, and tokenized real-world assets to give everyone
              access to wealth-building opportunities.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://miner.viddhana.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-8 py-4 text-lg group"
              >
                Start Mining
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://explorer.viddhana.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-8 py-4 text-lg"
              >
                Explore Blockchain
              </a>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "Live", label: "Mainnet Status" },
                { value: "69K+", label: "Blocks Mined" },
                { value: "<1s", label: "Block Time" },
                { value: "BTCD", label: "Native Token" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary-green mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
          <div className="w-6 h-10 rounded-full border-2 border-muted flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-primary-green rounded-full" />
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 lg:py-32 relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-primary-green text-sm font-semibold uppercase tracking-wider">
              The Problem
            </span>
            <h2 className="heading-2 mt-4">
              Traditional Finance is Broken
            </h2>
            <p className="body-large mt-4 max-w-2xl mx-auto">
              Billions of people are locked out of wealth-building opportunities
              while their savings erode.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((problem, index) => (
              <div
                key={index}
                className="card-hover group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-error/10 text-error">
                    <problem.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold">{problem.title}</h3>
                </div>
                <p className="text-muted mb-6">{problem.description}</p>
                <div className="pt-4 border-t border-border">
                  <div className="text-3xl font-bold text-error">{problem.stat}</div>
                  <div className="text-sm text-muted">{problem.statLabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution - The 4 Pillars */}
      <section className="py-20 lg:py-32 bg-background-secondary relative">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="container-custom relative">
          <div className="text-center mb-16">
            <span className="text-primary-green text-sm font-semibold uppercase tracking-wider">
              Our Solution
            </span>
            <h2 className="heading-2 mt-4">
              The 4 Pillars of VIDDHANA
            </h2>
            <p className="body-large mt-4 max-w-2xl mx-auto">
              A complete ecosystem designed to democratize wealth creation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="card-hover group relative overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div
                  className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity",
                    `bg-${pillar.color}`
                  )}
                />

                <div className="relative">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={cn(
                        "p-3 rounded-xl",
                        pillar.color === "primary-green" && "bg-primary-green/10 text-primary-green",
                        pillar.color === "accent-gold" && "bg-accent-gold/10 text-accent-gold",
                        pillar.color === "wealth-purple" && "bg-wealth-purple/10 text-wealth-purple",
                        pillar.color === "info" && "bg-info/10 text-info"
                      )}
                    >
                      <pillar.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{pillar.title}</h3>
                      <p
                        className={cn(
                          "text-sm font-medium",
                          pillar.color === "primary-green" && "text-primary-green",
                          pillar.color === "accent-gold" && "text-accent-gold",
                          pillar.color === "wealth-purple" && "text-wealth-purple",
                          pillar.color === "info" && "text-info"
                        )}
                      >
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-muted mb-6">{pillar.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {pillar.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-surface text-sm text-foreground border border-border"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 lg:py-32 relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <span className="text-primary-green text-sm font-semibold uppercase tracking-wider">
              Features
            </span>
            <h2 className="heading-2 mt-4">
              Everything You Need
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-border hover:border-primary-green/50 transition-colors group"
              >
                <div className="p-3 rounded-xl bg-primary-green/10 text-primary-green w-fit mb-4 group-hover:bg-primary-green group-hover:text-[#0f172a] transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 lg:py-32 bg-background-secondary relative">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="container-custom relative">
          <div className="text-center mb-16">
            <span className="text-primary-green text-sm font-semibold uppercase tracking-wider">
              Comparison
            </span>
            <h2 className="heading-2 mt-4">
              Why Choose VIDDHANA?
            </h2>
          </div>

          <div className="max-w-4xl mx-auto overflow-x-auto scrollbar-thin">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 border-b border-border text-muted font-medium">
                    Feature
                  </th>
                  <th className="p-4 border-b border-border text-center">
                    <div className="inline-flex items-center gap-2 text-primary-green font-semibold">
                      <Sparkles className="w-5 h-5" />
                      VIDDHANA
                    </div>
                  </th>
                  <th className="p-4 border-b border-border text-center text-muted font-medium">
                    Banks
                  </th>
                  <th className="p-4 border-b border-border text-center text-muted font-medium">
                    Crypto
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-surface/50 transition-colors">
                    <td className="p-4 border-b border-border font-medium">
                      {row.feature}
                    </td>
                    <td
                      className={cn(
                        "p-4 border-b border-border text-center",
                        row.viddhanaHighlight && "bg-primary-green/5"
                      )}
                    >
                      {row.isBoolean ? (
                        row.viddhana ? (
                          <CheckCircle2 className="w-5 h-5 text-primary-green mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-error mx-auto" />
                        )
                      ) : (
                        <span className="font-semibold text-primary-green">
                          {row.viddhana}
                        </span>
                      )}
                    </td>
                    <td className="p-4 border-b border-border text-center text-muted">
                      {row.isBoolean ? (
                        row.banks ? (
                          <CheckCircle2 className="w-5 h-5 text-muted mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-muted mx-auto" />
                        )
                      ) : (
                        row.banks
                      )}
                    </td>
                    <td className="p-4 border-b border-border text-center text-muted">
                      {row.isBoolean ? (
                        row.crypto ? (
                          <CheckCircle2 className="w-5 h-5 text-muted mx-auto" />
                        ) : (
                          <XCircle className="w-5 h-5 text-muted mx-auto" />
                        )
                      ) : (
                        row.crypto
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Tokenomics Preview */}
      <section className="py-20 lg:py-32 relative">
        <div className="container-custom">
          <div>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-primary-green text-sm font-semibold uppercase tracking-wider">
                  Tokenomics
                </span>
                <h2 className="heading-2 mt-4 mb-6">
                  BTCD Token Distribution
                </h2>
                <p className="body-large mb-8">
                  The BTCD (BTC Diamond) token powers the entire VIDDHANA ecosystem. Stake for
                  governance rights, earn rewards, and access premium features.
                </p>

                <div className="space-y-4">
                  {tokenomicsPreview.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="flex-1 text-foreground">{item.label}</span>
                      <span className="font-semibold text-foreground">
                        {item.percentage}%
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/tokenomics"
                    className="btn-outline px-6 py-3"
                  >
                    View Full Tokenomics
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="relative">
                {/* Token visual */}
                <div className="relative w-full max-w-md mx-auto aspect-square">
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full border-4 border-dashed border-border animate-spin-slow opacity-30" />
                  
                  {/* Distribution segments - simplified visual */}
                  <div className="absolute inset-4 rounded-full overflow-hidden">
                    <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                      {tokenomicsPreview.reduce(
                        (acc, item, index) => {
                          const startAngle = acc.offset;
                          const angle = (item.percentage / 100) * 360;
                          const endAngle = startAngle + angle;
                          
                          const startRad = (startAngle * Math.PI) / 180;
                          const endRad = (endAngle * Math.PI) / 180;
                          
                          const x1 = 50 + 40 * Math.cos(startRad);
                          const y1 = 50 + 40 * Math.sin(startRad);
                          const x2 = 50 + 40 * Math.cos(endRad);
                          const y2 = 50 + 40 * Math.sin(endRad);
                          
                          const largeArc = angle > 180 ? 1 : 0;
                          
                          const path = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`;
                          
                          acc.elements.push(
                            <path
                              key={index}
                              d={path}
                              fill={item.color}
                              opacity={0.8}
                              className="hover:opacity-100 transition-opacity cursor-pointer"
                            />
                          );
                          
                          acc.offset = endAngle;
                          return acc;
                        },
                        { offset: 0, elements: [] as JSX.Element[] }
                      ).elements}
                    </svg>
                  </div>
                  
                  {/* Center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-background border border-border flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary-green">BTCD</div>
                        <div className="text-xs text-muted">1B Total</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 lg:py-32 bg-background-secondary relative">
        <div className="absolute inset-0 bg-dots opacity-30" />
        <div className="container-custom relative">
          <div className="text-center mb-16">
            <span className="text-primary-green text-sm font-semibold uppercase tracking-wider">
              Roadmap
            </span>
            <h2 className="heading-2 mt-4">
              Our Journey to Wealth Democratization
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

            <div className="space-y-12">
              {roadmap.map((phase, index) => (
                <div
                  key={index}
                  className={cn(
                    "relative pl-12 md:pl-0 md:grid md:grid-cols-2 gap-8",
                    index % 2 === 0 ? "md:text-right" : ""
                  )}
                >
                  {/* Timeline dot */}
                  <div
                    className={cn(
                      "absolute left-2.5 md:left-1/2 w-3 h-3 rounded-full md:-translate-x-1/2 border-2",
                      phase.status === "current"
                        ? "bg-primary-green border-primary-green animate-pulse"
                        : phase.status === "completed"
                        ? "bg-primary-green border-primary-green"
                        : "bg-background border-border"
                    )}
                  />

                  {/* Content */}
                  <div
                    className={cn(
                      index % 2 === 0 ? "md:pr-8" : "md:col-start-2 md:pl-8"
                    )}
                  >
                    <div
                      className={cn(
                        "card-hover",
                        phase.status === "current" &&
                          "border-primary-green/50 shadow-glow-green",
                        phase.status === "completed" &&
                          "border-primary-green/30 bg-primary-green/5"
                      )}
                    >
                      <div className="flex items-center gap-3 mb-4 md:justify-end">
                        {index % 2 !== 0 && (
                          <>
                            <span
                              className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium",
                                phase.status === "current"
                                  ? "bg-primary-green/10 text-primary-green"
                                  : phase.status === "completed"
                                  ? "bg-primary-green/20 text-primary-green"
                                  : "bg-surface text-muted"
                              )}
                            >
                              {phase.status === "completed" ? "✓ " : ""}{phase.phase}
                            </span>
                            <h3 className="text-xl font-semibold">{phase.title}</h3>
                          </>
                        )}
                        {index % 2 === 0 && (
                          <>
                            <h3 className="text-xl font-semibold">{phase.title}</h3>
                            <span
                              className={cn(
                                "px-3 py-1 rounded-full text-xs font-medium",
                                phase.status === "current"
                                  ? "bg-primary-green/10 text-primary-green"
                                  : phase.status === "completed"
                                  ? "bg-primary-green/20 text-primary-green"
                                  : "bg-surface text-muted"
                              )}
                            >
                              {phase.status === "completed" ? "✓ " : ""}{phase.phase}
                            </span>
                          </>
                        )}
                      </div>
                      <ul
                        className={cn(
                          "space-y-2",
                          index % 2 === 0 ? "md:text-right" : ""
                        )}
                      >
                        {phase.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-muted md:justify-end"
                          >
                            {index % 2 !== 0 && (
                              <CheckCircle2 className="w-4 h-4 text-primary-green flex-shrink-0" />
                            )}
                            <span>{item}</span>
                            {index % 2 === 0 && (
                              <CheckCircle2 className="w-4 h-4 text-primary-green flex-shrink-0" />
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer - Mining Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-wealth opacity-10" />
        <div className="absolute inset-0 bg-grid opacity-50" />

        <div className="container-custom relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-accent-gold text-sm font-medium">
                <Cpu className="w-4 h-4" />
                Start Mining BTCD
              </span>
            </div>

            <h2 className="heading-2 mb-6">
              Join the Viddhana Mining Network
            </h2>

            <p className="body-large mb-10 max-w-2xl mx-auto">
              Mine BTCD tokens using our browser-based miner or connect to our mining pool.
              No special hardware required - start earning today.
            </p>

            {/* Mining Options */}
            <div className="grid sm:grid-cols-3 gap-6 mb-10">
              {[
                { title: "Web Miner", desc: "Mine in browser", link: "https://miner.viddhana.com" },
                { title: "Mining Pool", desc: "Join the pool", link: "https://pool.viddhana.com" },
                { title: "Explorer", desc: "Track blocks", link: "https://explorer.viddhana.com" },
              ].map((option, i) => (
                <a
                  key={i}
                  href={option.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 rounded-xl border border-border bg-surface/50 hover:border-primary-green/50 hover:bg-surface transition-all group"
                >
                  <div className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary-green transition-colors">
                    {option.title}
                  </div>
                  <div className="text-sm text-muted">
                    {option.desc}
                  </div>
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://miner.viddhana.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-8 py-4 text-lg group"
              >
                Start Mining Now
                <Rocket className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </a>
              <Link href="/docs" className="btn-ghost px-8 py-4 text-lg">
                Learn More
              </Link>
            </div>

            {/* Status */}
            <p className="mt-8 text-muted flex items-center justify-center gap-2">
              <span className="w-2 h-2 bg-primary-green rounded-full animate-pulse" />
              Network is live · Mining rewards active
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
