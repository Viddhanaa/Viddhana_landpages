"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  DollarSign,
  Activity,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Lightbulb,
  Shield,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trade, EducationalContent, DailyTip } from "@/lib/types/ai";

interface ChallengeDashboardProps {
  startDate: Date;
  depositAmount: number;
  currentValue: number;
  trades: Trade[];
  dailyTip?: DailyTip;
}

const educationalContent: EducationalContent[] = [
  {
    id: "1",
    title: "Understanding Market Volatility",
    description: "Learn how markets fluctuate and why patience is key.",
    type: "article",
    category: "basics",
    duration: "5 min read",
  },
  {
    id: "2",
    title: "The Power of Diversification",
    description: "Why spreading investments reduces risk.",
    type: "video",
    category: "strategy",
    duration: "8 min",
  },
  {
    id: "3",
    title: "Risk vs. Reward Basics",
    description: "Understanding the fundamental trade-off in investing.",
    type: "article",
    category: "risk",
    duration: "4 min read",
  },
  {
    id: "4",
    title: "Reading Stock Charts",
    description: "Basic technical analysis for beginners.",
    type: "video",
    category: "analysis",
    duration: "12 min",
  },
];

const mockDailyTip: DailyTip = {
  id: "tip_1",
  title: "Stay the Course",
  content:
    "The most successful investors rarely check their portfolios daily. Trust the AI and avoid emotional decisions based on short-term fluctuations.",
  category: "psychology",
  date: new Date(),
};

export function ChallengeDashboard({
  startDate,
  depositAmount,
  currentValue,
  trades,
  dailyTip = mockDailyTip,
}: ChallengeDashboardProps) {
  const [daysRemaining, setDaysRemaining] = useState(30);
  const [currentContentIndex, setCurrentContentIndex] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const profitLoss = currentValue - depositAmount;
  const profitLossPercentage = ((profitLoss / depositAmount) * 100).toFixed(2);
  const isProfit = profitLoss >= 0;
  const isCovered = profitLoss >= -100;

  // Calculate days remaining
  useEffect(() => {
    const calculateDaysRemaining = () => {
      const endDate = new Date(startDate);
      endDate.setDate(endDate.getDate() + 30);
      const now = new Date();
      const diffTime = endDate.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysRemaining(Math.max(0, Math.min(30, diffDays)));
    };

    calculateDaysRemaining();
    const interval = setInterval(calculateDaysRemaining, 60000);
    return () => clearInterval(interval);
  }, [startDate]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const nextContent = () => {
    setCurrentContentIndex((prev) => (prev + 1) % educationalContent.length);
  };

  const prevContent = () => {
    setCurrentContentIndex(
      (prev) => (prev - 1 + educationalContent.length) % educationalContent.length
    );
  };

  // Circle progress calculation
  const circumference = 2 * Math.PI * 45;
  const progress = ((30 - daysRemaining) / 30) * 100;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="space-y-6">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Days Remaining Circle */}
        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400 mb-1">Challenge Progress</p>
                <p className="text-2xl font-bold text-white">
                  {daysRemaining} days left
                </p>
                <p className="text-sm text-neutral-500 mt-1">
                  Started {startDate.toLocaleDateString()}
                </p>
              </div>
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="45"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="none"
                    className="text-neutral-800"
                  />
                  <motion.circle
                    cx="48"
                    cy="48"
                    r="45"
                    stroke="url(#gradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    style={{ strokeDasharray: circumference }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#FFD600" />
                      <stop offset="100%" stopColor="#2196F3" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-white">{30 - daysRemaining}</span>
                    <span className="text-xs text-neutral-400 block">/30</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Value */}
        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-neutral-400">Current Value</p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="text-neutral-400 hover:text-white"
              >
                <RefreshCw
                  className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                />
              </Button>
            </div>
            <p className="text-3xl font-bold text-white mb-2">
              ${currentValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-neutral-500" />
              <span className="text-sm text-neutral-400">
                Deposit: ${depositAmount.toFixed(2)}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Profit/Loss with Coverage */}
        <Card
          variant="elevated"
          className={`border ${
            isProfit
              ? "bg-[#00C853]/5 border-[#00C853]/20"
              : isCovered
                ? "bg-[#FFD600]/5 border-[#FFD600]/20"
                : "bg-[#F44336]/5 border-[#F44336]/20"
          }`}
        >
          <CardContent className="p-6">
            <p className="text-sm text-neutral-400 mb-4">Profit / Loss</p>
            <div className="flex items-center gap-3 mb-2">
              <div
                className={`p-2 rounded-lg ${
                  isProfit ? "bg-[#00C853]/20" : "bg-[#F44336]/20"
                }`}
              >
                {isProfit ? (
                  <TrendingUp className="w-5 h-5 text-[#00C853]" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-[#F44336]" />
                )}
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${
                    isProfit ? "text-[#00C853]" : "text-[#F44336]"
                  }`}
                >
                  {isProfit ? "+" : ""}${profitLoss.toFixed(2)}
                </p>
                <p
                  className={`text-sm ${
                    isProfit ? "text-[#00C853]" : "text-[#F44336]"
                  }`}
                >
                  {isProfit ? "+" : ""}
                  {profitLossPercentage}%
                </p>
              </div>
            </div>
            {!isProfit && isCovered && (
              <div className="flex items-center gap-2 mt-3 p-2 rounded-lg bg-[#FFD600]/10">
                <Shield className="w-4 h-4 text-[#FFD600]" />
                <span className="text-sm text-[#FFD600]">
                  Loss covered by guarantee
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity Log and Daily Tip */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Activity Log */}
        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardHeader
            title="AI Activity Log"
            subtitle="Recent trades by Prometheus"
            action={
              <Button variant="ghost" size="sm" className="text-[#2196F3]">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            }
          />
          <CardContent noPadding>
            <div className="divide-y divide-neutral-800">
              {trades.slice(0, 5).map((trade, index) => (
                <motion.div
                  key={trade.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 flex items-center justify-between hover:bg-neutral-800/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${
                        trade.type === "buy"
                          ? "bg-[#00C853]/20"
                          : "bg-[#F44336]/20"
                      }`}
                    >
                      {trade.type === "buy" ? (
                        <ArrowUpRight className="w-4 h-4 text-[#00C853]" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-[#F44336]" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-white">
                        {trade.type.toUpperCase()} {trade.asset}
                      </p>
                      <p className="text-sm text-neutral-400">
                        {trade.amount} @ ${trade.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-neutral-400">
                      {new Date(trade.timestamp).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-[#2196F3]">
                      {trade.executedBy === "ai" ? "AI Trade" : "Manual"}
                    </p>
                  </div>
                </motion.div>
              ))}
              {trades.length === 0 && (
                <div className="p-8 text-center text-neutral-500">
                  <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No trades yet. AI is analyzing markets...</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Daily Tip & Educational Content */}
        <div className="space-y-6">
          {/* Daily Tip */}
          <Card
            variant="elevated"
            className="bg-gradient-to-br from-[#FFD600]/10 to-[#2196F3]/10 border-[#FFD600]/20"
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#FFD600]/20">
                  <Lightbulb className="w-6 h-6 text-[#FFD600]" />
                </div>
                <div>
                  <p className="text-xs text-[#FFD600] font-medium mb-1">
                    DAILY TIP
                  </p>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {dailyTip.title}
                  </h3>
                  <p className="text-sm text-neutral-300">{dailyTip.content}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Educational Content Carousel */}
          <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
            <CardHeader
              title="Learn While You Earn"
              action={
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={prevContent}
                    className="p-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={nextContent}
                    className="p-2"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              }
            />
            <CardContent>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentContentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-[#2196F3]/20">
                    <BookOpen className="w-6 h-6 text-[#2196F3]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-400">
                        {educationalContent[currentContentIndex].type}
                      </span>
                      <span className="text-xs text-neutral-500">
                        {educationalContent[currentContentIndex].duration}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {educationalContent[currentContentIndex].title}
                    </h3>
                    <p className="text-sm text-neutral-400 mb-3">
                      {educationalContent[currentContentIndex].description}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#2196F3] text-[#2196F3]"
                    >
                      {educationalContent[currentContentIndex].type === "video"
                        ? "Watch Now"
                        : "Read More"}
                    </Button>
                  </div>
                </motion.div>
              </AnimatePresence>
              <div className="flex justify-center gap-1 mt-4">
                {educationalContent.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentContentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentContentIndex
                        ? "bg-[#2196F3]"
                        : "bg-neutral-700"
                    }`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ChallengeDashboard;
