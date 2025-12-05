import { Rocket, Check, Clock, Calendar, ArrowRight, Sparkles, Target, Globe, Diamond } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Roadmap | VIDDHANA",
  description: "VIDDHANA development roadmap - Our journey to democratize wealth management.",
};

interface Phase {
  id: string;
  title: string;
  period: string;
  status: "completed" | "in-progress" | "upcoming";
  items: { text: string; done: boolean }[];
}

const phases: Phase[] = [
  {
    id: "phase-1",
    title: "Foundation",
    period: "Q4 2024 - Q1 2025",
    status: "in-progress",
    items: [
      { text: "Core team assembly & advisory board", done: true },
      { text: "Whitepaper & technical documentation", done: true },
      { text: "Brand identity & website launch", done: true },
      { text: "Community building (Discord, Telegram, X)", done: true },
      { text: "Seed funding round", done: false },
      { text: "AI Prometheus MVP development", done: false },
      { text: "Atlas Chain testnet preparation", done: false },
    ],
  },
  {
    id: "phase-2",
    title: "Infrastructure",
    period: "Q2 - Q3 2025",
    status: "upcoming",
    items: [
      { text: "Atlas Chain testnet launch", done: false },
      { text: "Smart contract development & audits", done: false },
      { text: "AI Prometheus beta release", done: false },
      { text: "$BTCD token deployment (testnet)", done: false },
      { text: "Strategic partnerships (DeFi, RWA)", done: false },
      { text: "Security audits by top firms", done: false },
      { text: "Private sale for early supporters", done: false },
    ],
  },
  {
    id: "phase-3",
    title: "Launch",
    period: "Q4 2025",
    status: "upcoming",
    items: [
      { text: "Atlas Chain mainnet launch", done: false },
      { text: "$BTCD Token Generation Event (TGE)", done: false },
      { text: "DEX & CEX listings", done: false },
      { text: "AI Prometheus public release", done: false },
      { text: "First RWA asset listings", done: false },
      { text: "Staking & governance activation", done: false },
      { text: "WealthForge beta launch", done: false },
    ],
  },
  {
    id: "phase-4",
    title: "Expansion",
    period: "2026",
    status: "upcoming",
    items: [
      { text: "Southeast Asia market expansion", done: false },
      { text: "Regulatory licenses (Singapore, Thailand, Vietnam)", done: false },
      { text: "Institutional partnerships", done: false },
      { text: "DePIN oracle network deployment", done: false },
      { text: "Mobile app launch (iOS & Android)", done: false },
      { text: "Advanced AI features rollout", done: false },
      { text: "Cross-chain bridge integration", done: false },
    ],
  },
  {
    id: "phase-5",
    title: "Scale",
    period: "2027 - 2030",
    status: "upcoming",
    items: [
      { text: "Global market expansion", done: false },
      { text: "$10B AUM milestone", done: false },
      { text: "Full DAO governance transition", done: false },
      { text: "Institutional-grade custody solutions", done: false },
      { text: "Advanced RWA categories (art, collectibles)", done: false },
      { text: "$100B AUM target", done: false },
      { text: "10M+ active users", done: false },
    ],
  },
];

export default function RoadmapPage() {
  const getStatusColor = (status: Phase["status"]) => {
    switch (status) {
      case "completed":
        return "bg-primary-green";
      case "in-progress":
        return "bg-blue-500";
      case "upcoming":
        return "bg-muted/30";
    }
  };

  const getStatusBadge = (status: Phase["status"]) => {
    switch (status) {
      case "completed":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-primary-green/20 text-primary-green">
            <Check className="w-3 h-3" />
            Completed
          </span>
        );
      case "in-progress":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400">
            <Clock className="w-3 h-3" />
            In Progress
          </span>
        );
      case "upcoming":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-muted/20 text-muted">
            <Calendar className="w-3 h-3" />
            Upcoming
          </span>
        );
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="container-custom mb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-green/10 border border-primary-green/20 mb-6">
            <Rocket className="w-4 h-4 text-primary-green" />
            <span className="text-sm font-medium text-primary-green">Roadmap</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Our Journey to</span>
            <br />
            <span className="text-primary-green">Democratize Wealth</span>
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto">
            From vision to reality. Follow our path as we build the world&apos;s first 
            Personal Wealth Operating System.
          </p>
        </div>
      </section>

      {/* Vision Stats */}
      <section className="container-custom mb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="w-10 h-10 rounded-lg bg-primary-green/20 flex items-center justify-center mx-auto mb-3">
                <Target className="w-5 h-5 text-primary-green" />
              </div>
              <div className="text-2xl font-bold text-primary-green mb-1">$100B</div>
              <div className="text-xs text-muted">AUM Target by 2030</div>
            </div>
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mx-auto mb-3">
                <Globe className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-blue-400 mb-1">10M+</div>
              <div className="text-xs text-muted">Users Worldwide</div>
            </div>
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center mx-auto mb-3">
                <Diamond className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-purple-400 mb-1">BTCD</div>
              <div className="text-xs text-muted">Native Token</div>
            </div>
            <div className="bg-surface-elevated border border-border rounded-xl p-6 text-center">
              <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-5 h-5 text-orange-400" />
              </div>
              <div className="text-2xl font-bold text-orange-400 mb-1">SEA</div>
              <div className="text-xs text-muted">Primary Market</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container-custom mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

            {/* Phases */}
            <div className="space-y-12">
              {phases.map((phase, index) => (
                <div
                  key={phase.id}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-4 border-background md:-translate-x-1/2 z-10 ${getStatusColor(phase.status)}">
                    <div className={`w-full h-full rounded-full ${getStatusColor(phase.status)}`} />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                    <div className="bg-surface-elevated border border-border rounded-2xl p-6 md:p-8">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        {getStatusBadge(phase.status)}
                        <span className="text-sm text-muted">{phase.period}</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold mb-4">
                        Phase {index + 1}: {phase.title}
                      </h3>
                      <ul className="space-y-3">
                        {phase.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div
                              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                item.done
                                  ? "bg-primary-green/20"
                                  : "bg-muted/20"
                              }`}
                            >
                              {item.done ? (
                                <Check className="w-3 h-3 text-primary-green" />
                              ) : (
                                <div className="w-1.5 h-1.5 rounded-full bg-muted" />
                              )}
                            </div>
                            <span
                              className={
                                item.done ? "text-foreground" : "text-muted"
                              }
                            >
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Milestones */}
      <section className="container-custom mb-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary-green/10 to-blue-500/10 border border-primary-green/20 rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Key Milestones</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-green mb-2">Q4 2025</div>
                <div className="text-lg font-medium mb-1">Mainnet Launch</div>
                <div className="text-sm text-muted">Atlas Chain & $BTCD TGE</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">2026</div>
                <div className="text-lg font-medium mb-1">SEA Expansion</div>
                <div className="text-sm text-muted">Regulatory licenses & partnerships</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">2030</div>
                <div className="text-lg font-medium mb-1">$100B AUM</div>
                <div className="text-sm text-muted">Global wealth management leader</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Be Part of the Journey</h2>
          <p className="text-muted mb-8 max-w-2xl mx-auto">
            Join our community to stay updated on development progress, participate in beta testing, 
            and be first to access new features.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium bg-primary-green text-[#0f172a] hover:bg-primary-green-dark transition-colors"
            >
              Read Documentation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/tokenomics"
              className="px-6 py-3 rounded-lg font-medium border border-border hover:bg-surface transition-colors"
            >
              View Tokenomics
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
