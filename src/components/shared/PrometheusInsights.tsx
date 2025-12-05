"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
  BarChart3,
  PieChart,
  RefreshCw,
  ChevronRight,
  Sparkles,
  Shield,
  Zap,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PortfolioRecommendation,
  MarketInsight,
  RiskProfile,
  InvestmentGoal,
} from "@/lib/types/ai";

interface PrometheusInsightsProps {
  riskProfile?: RiskProfile;
  portfolioValue?: number;
  goals?: InvestmentGoal[];
}

const mockRecommendations: PortfolioRecommendation[] = [
  {
    id: "rec_1",
    type: "rebalance",
    asset: "US Stocks",
    assetType: "etf",
    currentAllocation: 45,
    recommendedAllocation: 50,
    action: "Increase allocation by 5%",
    reason: "Portfolio is underweight in growth assets",
    urgency: "medium",
    potentialImpact: "Better growth potential",
    createdAt: new Date(),
  },
  {
    id: "rec_2",
    type: "diversify",
    asset: "International ETF",
    assetType: "etf",
    currentAllocation: 5,
    recommendedAllocation: 15,
    action: "Add international exposure",
    reason: "Improve geographic diversification",
    urgency: "low",
    potentialImpact: "Reduced concentration risk",
    createdAt: new Date(),
  },
  {
    id: "rec_3",
    type: "sell",
    asset: "High-Yield Bonds",
    assetType: "bond",
    currentAllocation: 20,
    recommendedAllocation: 10,
    action: "Reduce high-yield exposure",
    reason: "Credit risk elevated in current environment",
    urgency: "high",
    potentialImpact: "Lower portfolio risk",
    createdAt: new Date(),
  },
];

const mockInsights: MarketInsight[] = [
  {
    id: "insight_1",
    asset: "S&P 500",
    sentiment: "bullish",
    confidence: 72,
    summary: "Strong earnings momentum and positive economic data support continued uptrend",
    factors: ["Earnings beats", "Economic resilience", "Technical breakout"],
    updatedAt: new Date(),
  },
  {
    id: "insight_2",
    asset: "Bitcoin",
    sentiment: "neutral",
    confidence: 55,
    summary: "Consolidation phase following recent rally, awaiting institutional catalyst",
    factors: ["ETF flows", "Halving effects", "Regulatory clarity"],
    updatedAt: new Date(),
  },
];

const mockGoals: InvestmentGoal[] = [
  {
    id: "goal_1",
    name: "Emergency Fund",
    targetAmount: 10000,
    currentAmount: 6500,
    deadline: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
    priority: "high",
  },
  {
    id: "goal_2",
    name: "Vacation Fund",
    targetAmount: 5000,
    currentAmount: 2200,
    deadline: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    priority: "medium",
  },
];

export function PrometheusInsights({
  riskProfile = RiskProfile.MODERATE,
  portfolioValue = 5000,
  goals = mockGoals,
}: PrometheusInsightsProps) {
  const [activeTab, setActiveTab] = useState<"recommendations" | "insights" | "goals">(
    "recommendations"
  );
  const [recommendations, setRecommendations] = useState<PortfolioRecommendation[]>(mockRecommendations);
  const [insights, setInsights] = useState<MarketInsight[]>(mockInsights);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsRefreshing(false);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "text-[#F44336] bg-[#F44336]/10";
      case "medium":
        return "text-[#FFD600] bg-[#FFD600]/10";
      default:
        return "text-[#2196F3] bg-[#2196F3]/10";
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return "text-[#00C853]";
      case "bearish":
        return "text-[#F44336]";
      default:
        return "text-neutral-400";
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return <TrendingUp className="w-4 h-4" />;
      case "bearish":
        return <TrendingDown className="w-4 h-4" />;
      default:
        return <BarChart3 className="w-4 h-4" />;
    }
  };

  return (
    <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
      <CardHeader
        title={
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-[#2196F3]" />
            <span>AI Insights</span>
            <Sparkles className="w-4 h-4 text-[#FFD600]" />
          </div>
        }
        action={
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="text-neutral-400 hover:text-white"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
        }
      />

      {/* Risk Summary Banner */}
      <div className="mx-6 mb-4 p-4 rounded-lg bg-gradient-to-r from-[#2196F3]/10 to-[#00C853]/10 border border-[#2196F3]/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#2196F3]" />
            <div>
              <p className="text-sm font-medium text-white">Risk Profile</p>
              <p className="text-xs text-neutral-400">
                {riskProfile.replace("_", " ")}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-white">Portfolio Value</p>
            <p className="text-lg font-bold text-[#00C853]">
              ${portfolioValue.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-6 mb-4">
        {[
          { id: "recommendations", label: "Recommendations", icon: Zap },
          { id: "insights", label: "Market", icon: BarChart3 },
          { id: "goals", label: "Goals", icon: Target },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
              activeTab === tab.id
                ? "bg-[#2196F3] text-white"
                : "bg-neutral-800 text-neutral-400 hover:text-white"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <CardContent noPadding>
        <AnimatePresence mode="wait">
          {/* Recommendations Tab */}
          {activeTab === "recommendations" && (
            <motion.div
              key="recommendations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="divide-y divide-neutral-800"
            >
              {recommendations.map((rec, index) => (
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 hover:bg-neutral-800/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 text-xs rounded-full ${getUrgencyColor(
                          rec.urgency
                        )}`}
                      >
                        {rec.urgency.toUpperCase()}
                      </span>
                      <span className="text-xs text-neutral-500 capitalize">
                        {rec.type}
                      </span>
                    </div>
                    <span className="text-xs text-neutral-500">
                      {rec.assetType.toUpperCase()}
                    </span>
                  </div>

                  <h4 className="font-medium text-white mb-1">{rec.asset}</h4>
                  <p className="text-sm text-neutral-400 mb-3">{rec.reason}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm">
                      {rec.currentAllocation !== undefined && (
                        <span className="text-neutral-500">
                          Current: {rec.currentAllocation}%
                        </span>
                      )}
                      {rec.recommendedAllocation !== undefined && (
                        <span className="text-[#00C853]">
                          Target: {rec.recommendedAllocation}%
                        </span>
                      )}
                    </div>
                    <Button variant="ghost" size="sm" className="text-[#2196F3]">
                      Apply
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Market Insights Tab */}
          {activeTab === "insights" && (
            <motion.div
              key="insights"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="divide-y divide-neutral-800"
            >
              {insights.map((insight, index) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 hover:bg-neutral-800/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{insight.asset}</h4>
                    <div
                      className={`flex items-center gap-1 ${getSentimentColor(
                        insight.sentiment
                      )}`}
                    >
                      {getSentimentIcon(insight.sentiment)}
                      <span className="text-sm capitalize">{insight.sentiment}</span>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-400 mb-3">{insight.summary}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {insight.factors.slice(0, 3).map((factor) => (
                        <span
                          key={factor}
                          className="px-2 py-0.5 text-xs rounded-full bg-neutral-800 text-neutral-400"
                        >
                          {factor}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-neutral-500">Confidence</span>
                      <span className="text-sm font-medium text-white">
                        {insight.confidence}%
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Goals Tab */}
          {activeTab === "goals" && (
            <motion.div
              key="goals"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="divide-y divide-neutral-800"
            >
              {goals.map((goal, index) => {
                const progress = (goal.currentAmount / goal.targetAmount) * 100;
                const daysRemaining = Math.ceil(
                  (new Date(goal.deadline).getTime() - Date.now()) /
                    (1000 * 60 * 60 * 24)
                );

                return (
                  <motion.div
                    key={goal.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 hover:bg-neutral-800/30 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-[#FFD600]" />
                        <h4 className="font-medium text-white">{goal.name}</h4>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-xs rounded-full ${
                          goal.priority === "high"
                            ? "bg-[#F44336]/10 text-[#F44336]"
                            : goal.priority === "medium"
                              ? "bg-[#FFD600]/10 text-[#FFD600]"
                              : "bg-[#2196F3]/10 text-[#2196F3]"
                        }`}
                      >
                        {goal.priority}
                      </span>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-neutral-400">
                          ${goal.currentAmount.toLocaleString()} / $
                          {goal.targetAmount.toLocaleString()}
                        </span>
                        <span className="text-[#00C853]">{progress.toFixed(0)}%</span>
                      </div>
                      <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-[#2196F3] to-[#00C853] rounded-full"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-500">
                        {daysRemaining} days remaining
                      </span>
                      <span className="text-neutral-400">
                        Need $
                        {(goal.targetAmount - goal.currentAmount).toLocaleString()} more
                      </span>
                    </div>
                  </motion.div>
                );
              })}

              <div className="p-4">
                <Button
                  variant="outline"
                  fullWidth
                  className="border-dashed border-neutral-700 text-neutral-400"
                >
                  <Target className="w-4 h-4 mr-2" />
                  Add New Goal
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

export default PrometheusInsights;
