"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Flame,
  Trophy,
  Bot,
  ArrowLeft,
  HelpCircle,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChallengeHero } from "@/components/wealthforge/ChallengeHero";
import { ChallengeDashboard } from "@/components/wealthforge/ChallengeDashboard";
import { ChallengeActivation } from "@/components/wealthforge/ChallengeActivation";
import { Leaderboard } from "@/components/wealthforge/Leaderboard";
import { PrometheusChat } from "@/components/shared/PrometheusChat";
import { AlertsPanel } from "@/components/shared/AlertsPanel";
import { Trade, WealthForgeChallenge } from "@/lib/types/ai";

type View = "landing" | "activation" | "dashboard" | "leaderboard";

// Mock data for demonstration
const mockChallenge: WealthForgeChallenge = {
  id: "challenge_123",
  userId: "user_456",
  status: "active",
  depositAmount: 75,
  startDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
  endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
  currentValue: 82.45,
  profitLoss: 7.45,
  profitLossPercentage: 9.93,
  trades: [],
  dailySnapshots: [],
};

const mockTrades: Trade[] = [
  {
    id: "trade_1",
    asset: "SPY",
    type: "buy",
    amount: 0.15,
    price: 452.30,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    executedBy: "ai",
    reason: "Positive momentum detected in broad market index",
  },
  {
    id: "trade_2",
    asset: "BTC",
    type: "buy",
    amount: 0.0005,
    price: 43250,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    executedBy: "ai",
    reason: "Technical breakout above resistance",
  },
  {
    id: "trade_3",
    asset: "AAPL",
    type: "sell",
    amount: 0.5,
    price: 189.50,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    executedBy: "ai",
    reason: "Taking profits after 12% gain",
  },
  {
    id: "trade_4",
    asset: "ETH",
    type: "buy",
    amount: 0.02,
    price: 2280,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 72),
    executedBy: "ai",
    reason: "Accumulation at support level",
  },
];

export default function WealthForgePage() {
  const [view, setView] = useState<View>("landing");
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [challenge, setChallenge] = useState<WealthForgeChallenge | null>(null);
  const [showHelp, setShowHelp] = useState(false);

  // Check if user has an active challenge (would come from API in production)
  useEffect(() => {
    // Simulate checking for existing challenge
    const hasChallenge = localStorage.getItem("wealthforge_challenge");
    if (hasChallenge) {
      setIsEnrolled(true);
      setChallenge(mockChallenge);
      setView("dashboard");
    }
  }, []);

  const handleStartChallenge = () => {
    setView("activation");
  };

  const handleActivationComplete = (depositAmount: number) => {
    // In production, this would call API to create challenge
    const newChallenge: WealthForgeChallenge = {
      id: `challenge_${Date.now()}`,
      userId: "user_123",
      status: "active",
      depositAmount,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      currentValue: depositAmount,
      profitLoss: 0,
      profitLossPercentage: 0,
      trades: [],
      dailySnapshots: [],
    };

    setChallenge(newChallenge);
    setIsEnrolled(true);
    localStorage.setItem("wealthforge_challenge", JSON.stringify(newChallenge));
    setView("dashboard");
  };

  const handleCancelActivation = () => {
    setView("landing");
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-neutral-950/80 backdrop-blur-lg border-b border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <a href="/" className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD600] to-[#FFA000] flex items-center justify-center">
                  <Flame className="w-6 h-6 text-neutral-900" />
                </div>
                <span className="text-xl font-bold text-white">WealthForge</span>
              </a>

              {/* Breadcrumb navigation */}
              {view !== "landing" && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-neutral-500">/</span>
                  <span className="text-neutral-400 capitalize">{view}</span>
                </div>
              )}
            </div>

            <nav className="flex items-center gap-4">
              {isEnrolled && (
                <>
                  <button
                    onClick={() => setView("dashboard")}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                      view === "dashboard"
                        ? "bg-[#FFD600]/20 text-[#FFD600]"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => setView("leaderboard")}
                    className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center gap-2 ${
                      view === "leaderboard"
                        ? "bg-[#FFD600]/20 text-[#FFD600]"
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    <Trophy className="w-4 h-4" />
                    Leaderboard
                  </button>
                </>
              )}
              <button
                onClick={() => setShowHelp(!showHelp)}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Landing View */}
        {view === "landing" && (
          <>
            <ChallengeHero
              onStartChallenge={handleStartChallenge}
              isEnrolled={isEnrolled}
            />

            {/* How It Works Section */}
            <section className="py-16 bg-neutral-900">
              <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-white text-center mb-12">
                  How the Challenge Works
                </h2>
                <div className="grid md:grid-cols-4 gap-8">
                  {[
                    {
                      step: "1",
                      title: "Deposit",
                      description: "Start with $50-100 to fund your challenge",
                    },
                    {
                      step: "2",
                      title: "AI Trades",
                      description: "Prometheus AI makes smart trades for 30 days",
                    },
                    {
                      step: "3",
                      title: "Learn",
                      description: "Get daily tips and educational content",
                    },
                    {
                      step: "4",
                      title: "Profit",
                      description: "Keep all gains, losses covered up to $100",
                    },
                  ].map((item) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#FFD600] to-[#FFA000] flex items-center justify-center">
                        <span className="text-xl font-bold text-neutral-900">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-neutral-400 text-sm">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16">
              <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-3xl font-bold text-white text-center mb-12">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      q: "What happens if I lose money?",
                      a: "We cover all losses up to $100. If your portfolio drops below your initial deposit, we'll refund the difference up to the coverage limit.",
                    },
                    {
                      q: "Can I withdraw during the 30 days?",
                      a: "Yes, you can withdraw at any time. However, early withdrawal forfeits the loss protection guarantee.",
                    },
                    {
                      q: "How does the AI make trading decisions?",
                      a: "Prometheus AI analyzes market trends, technical indicators, and risk factors to make data-driven trading decisions aligned with your portfolio goals.",
                    },
                    {
                      q: "What assets does the AI trade?",
                      a: "The AI diversifies across stocks, ETFs, and cryptocurrencies based on market conditions and risk management principles.",
                    },
                  ].map((faq, index) => (
                    <motion.details
                      key={index}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      className="group p-4 rounded-lg bg-neutral-900 border border-neutral-800"
                    >
                      <summary className="flex items-center justify-between cursor-pointer text-white font-medium">
                        {faq.q}
                        <span className="ml-4 text-[#FFD600] group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-4 text-neutral-400 text-sm">{faq.a}</p>
                    </motion.details>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Activation View */}
        {view === "activation" && (
          <div className="py-12">
            <div className="container mx-auto px-4">
              <Button
                variant="ghost"
                onClick={handleCancelActivation}
                className="mb-6 text-neutral-400"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <ChallengeActivation
                onComplete={handleActivationComplete}
                onCancel={handleCancelActivation}
              />
            </div>
          </div>
        )}

        {/* Dashboard View */}
        {view === "dashboard" && challenge && (
          <div className="py-8">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Main Dashboard - 2 columns */}
                <div className="lg:col-span-2">
                  <ChallengeDashboard
                    startDate={new Date(challenge.startDate)}
                    depositAmount={challenge.depositAmount}
                    currentValue={challenge.currentValue}
                    trades={mockTrades}
                  />
                </div>

                {/* Sidebar - 1 column */}
                <div className="space-y-6">
                  {/* AI Status */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-[#2196F3]/10 to-[#00C853]/10 border border-[#2196F3]/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2196F3] to-[#00C853] flex items-center justify-center">
                        <Bot className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          Prometheus AI
                        </p>
                        <p className="text-xs text-[#00C853] flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-pulse" />
                          Active & Trading
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-400">
                      AI is monitoring markets 24/7 and will execute trades when
                      optimal conditions are detected.
                    </p>
                  </div>

                  {/* Alerts */}
                  <AlertsPanel maxVisible={3} showHeader={true} />

                  {/* Quick Stats */}
                  <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                    <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#FFD600]" />
                      Protection Status
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-neutral-400">Coverage Used</span>
                        <span className="text-white">$0.00 / $100.00</span>
                      </div>
                      <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#00C853] rounded-full"
                          style={{ width: "0%" }}
                        />
                      </div>
                      <p className="text-xs text-neutral-500">
                        Full loss protection available
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard View */}
        {view === "leaderboard" && (
          <div className="py-8">
            <div className="container mx-auto px-4">
              <Button
                variant="ghost"
                onClick={() => setView("dashboard")}
                className="mb-6 text-neutral-400"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
              <Leaderboard currentUserId={challenge?.userId} />
            </div>
          </div>
        )}
      </main>

      {/* Floating Prometheus Chat */}
      <PrometheusChat floating={true} />

      {/* Footer */}
      <footer className="py-8 bg-neutral-950 border-t border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#FFD600]" />
              <span className="text-sm text-neutral-400">
                WealthForge by VIDDHANA
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-neutral-500">
              <a href="/terms" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="/support" className="hover:text-white transition-colors">
                Support
              </a>
            </div>
            <p className="text-xs text-neutral-600">
              Trading involves risk. Past performance does not guarantee future
              results.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
