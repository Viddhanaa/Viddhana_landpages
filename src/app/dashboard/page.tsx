"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  Coins,
  Zap,
  ArrowRight,
  RefreshCw,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortfolioCard } from "@/components/dashboard/PortfolioCard";
import { StatsGrid, StatItem } from "@/components/dashboard/StatsGrid";
import { AllocationChart } from "@/components/dashboard/AllocationChart";
import { RecentActivity, Transaction } from "@/components/dashboard/RecentActivity";
import { AIInsights, Insight } from "@/components/dashboard/AIInsights";
import { PieChartDataPoint } from "@/components/charts/PieChart";

// Mock data for demonstration
const mockSparklineData = Array.from({ length: 30 }, (_, i) => ({
  value: 125000 + Math.random() * 10000 + i * 500,
}));

const mockStats: StatItem[] = [
  {
    label: "Total Value",
    value: "$142,580.25",
    change: 5.23,
    changeLabel: "vs last month",
    icon: Wallet,
    iconColor: "text-[#00C853]",
    iconBgColor: "bg-[#00C853]/10",
  },
  {
    label: "Active Investments",
    value: 12,
    change: 2,
    changeLabel: "new this month",
    icon: TrendingUp,
    iconColor: "text-[#2196F3]",
    iconBgColor: "bg-[#2196F3]/10",
  },
  {
    label: "Monthly Yield",
    value: "$1,245.80",
    change: 8.5,
    changeLabel: "APY average",
    icon: Zap,
    iconColor: "text-[#FFD700]",
    iconBgColor: "bg-[#FFD700]/10",
  },
  {
    label: "BTCD Staked",
    value: "25,000 BTCD",
    change: 12.5,
    changeLabel: "staking rewards",
    icon: Coins,
    iconColor: "text-[#9C27B0]",
    iconBgColor: "bg-[#9C27B0]/10",
  },
];

const mockAllocationData: PieChartDataPoint[] = [
  { name: "Solar RWA", value: 45000, color: "#FFD700" },
  { name: "Real Estate", value: 35000, color: "#2196F3" },
  { name: "5G Infrastructure", value: 25000, color: "#9C27B0" },
  { name: "BTCD Tokens", value: 20000, color: "#00C853" },
  { name: "DeFi Positions", value: 12580, color: "#F44336" },
  { name: "Stablecoins", value: 5000, color: "#757575" },
];

const mockTransactions: Transaction[] = [
  {
    id: "1",
    type: "yield",
    title: "Yield Received",
    description: "Solar Farm Alpha - Monthly yield",
    amount: 125.5,
    asset: "USDC",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: "completed",
  },
  {
    id: "2",
    type: "invest",
    title: "Investment",
    description: "Purchased Real Estate Token #234",
    amount: 5000,
    asset: "USDC",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: "completed",
  },
  {
    id: "3",
    type: "stake",
    title: "Staking",
    description: "Staked BTCD tokens",
    amount: 1000,
    asset: "BTCD",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    status: "completed",
  },
  {
    id: "4",
    type: "swap",
    title: "Swap",
    description: "ETH to USDC",
    amount: 2500,
    asset: "USDC",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    status: "completed",
  },
  {
    id: "5",
    type: "yield",
    title: "Yield Received",
    description: "5G Tower Network - Weekly yield",
    amount: 89.25,
    asset: "USDC",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    status: "completed",
  },
];

const mockInsights: Insight[] = [
  {
    id: "1",
    type: "opportunity",
    title: "High-Yield Solar Opportunity",
    description:
      "New solar farm in Arizona offering 14.5% APY. Limited allocation available for BTCD stakers.",
    confidence: 92,
    action: {
      label: "View Opportunity",
      onClick: () => console.log("View opportunity"),
    },
  },
  {
    id: "2",
    type: "recommendation",
    title: "Portfolio Rebalancing Suggested",
    description:
      "Your RWA allocation is 5% above target. Consider diversifying into DeFi positions for optimal risk-adjusted returns.",
    confidence: 87,
    action: {
      label: "Rebalance Now",
      onClick: () => console.log("Rebalance"),
    },
  },
  {
    id: "3",
    type: "trend",
    title: "Real Estate Sector Trending Up",
    description:
      "Real estate tokenization sector showing 15% growth this month. Your holdings are well-positioned.",
    confidence: 78,
  },
];

const mockAlerts = [
  {
    id: "1",
    type: "warning" as const,
    title: "Price Alert: BTCD",
    message: "BTCD is approaching your target price of $2.50",
    time: "5 min ago",
  },
  {
    id: "2",
    type: "success" as const,
    title: "Yield Distributed",
    message: "Solar Farm Alpha distributed $125.50 yield",
    time: "30 min ago",
  },
  {
    id: "3",
    type: "info" as const,
    title: "New RWA Available",
    message: "Wind Farm Beta is now open for investment",
    time: "1 hour ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Welcome back, Alex!
          </h1>
          <p className="mt-1 text-neutral-600 dark:text-neutral-400">
            Here&apos;s what&apos;s happening with your portfolio today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button variant="primary" size="sm">
            <Wallet className="mr-2 h-4 w-4" />
            Invest Now
          </Button>
        </div>
      </motion.div>

      {/* Portfolio Value Card */}
      <PortfolioCard
        totalValue={142580.25}
        change24h={1234.56}
        change24hPercent={2.35}
        change30d={7890.12}
        change30dPercent={5.23}
        sparklineData={mockSparklineData}
      />

      {/* Stats Grid */}
      <StatsGrid stats={mockStats} columns={4} />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Charts & Activity */}
        <div className="space-y-6 lg:col-span-2">
          {/* Allocation Chart */}
          <AllocationChart data={mockAllocationData} />

          {/* Recent Activity */}
          <RecentActivity
            transactions={mockTransactions}
            maxItems={5}
            onViewAll={() => console.log("View all transactions")}
          />
        </div>

        {/* Right Column - AI & Alerts */}
        <div className="space-y-6">
          {/* AI Insights */}
          <AIInsights insights={mockInsights} />

          {/* Sentinel Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#F44336] to-[#D32F2F]">
                <ShieldCheck className="h-4 w-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Sentinel Alerts
              </h3>
              <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F44336] px-1.5 text-xs font-bold text-white">
                {mockAlerts.length}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {mockAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 rounded-lg border border-neutral-100 p-3 dark:border-neutral-700"
                >
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      alert.type === "warning"
                        ? "bg-[#FFD600]/10 text-[#FFD600]"
                        : alert.type === "success"
                        ? "bg-[#00C853]/10 text-[#00C853]"
                        : "bg-[#2196F3]/10 text-[#2196F3]"
                    }`}
                  >
                    {alert.type === "warning" ? (
                      <AlertTriangle className="h-4 w-4" />
                    ) : alert.type === "success" ? (
                      <Zap className="h-4 w-4" />
                    ) : (
                      <TrendingUp className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-neutral-900 dark:text-white text-sm">
                      {alert.title}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {alert.message}
                    </p>
                    <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
                      {alert.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="ghost" size="sm" fullWidth className="mt-4">
              View All Alerts
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
          >
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
              Quick Actions
            </h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Button variant="outline" size="sm" className="flex-col h-auto py-4">
                <TrendingUp className="h-5 w-5 mb-1" />
                <span className="text-xs">Invest</span>
              </Button>
              <Button variant="outline" size="sm" className="flex-col h-auto py-4">
                <Coins className="h-5 w-5 mb-1" />
                <span className="text-xs">Stake</span>
              </Button>
              <Button variant="outline" size="sm" className="flex-col h-auto py-4">
                <RefreshCw className="h-5 w-5 mb-1" />
                <span className="text-xs">Swap</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
