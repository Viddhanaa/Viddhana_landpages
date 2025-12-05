"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  Zap,
  Download,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatsGrid, StatItem } from "@/components/dashboard/StatsGrid";
import { HoldingsTable, Holding } from "@/components/portfolio/HoldingsTable";
import { PerformanceChart, PerformanceDataPoint } from "@/components/portfolio/PerformanceChart";

// Mock holdings data
const mockHoldings: Holding[] = [
  {
    id: "1",
    name: "Solar Farm Alpha",
    symbol: "SFA",
    type: "rwa",
    subType: "Solar",
    value: 25000,
    amount: 250,
    price: 100,
    yield: 12.5,
    change24h: 1.25,
  },
  {
    id: "2",
    name: "Metro Tower REIT",
    symbol: "MTR",
    type: "rwa",
    subType: "Real Estate",
    value: 35000,
    amount: 350,
    price: 100,
    yield: 8.5,
    change24h: 0.85,
  },
  {
    id: "3",
    name: "5G Network Node",
    symbol: "5GN",
    type: "rwa",
    subType: "5G",
    value: 15000,
    amount: 150,
    price: 100,
    yield: 14.2,
    change24h: 2.15,
  },
  {
    id: "4",
    name: "VIDDHANA Token",
    symbol: "VDH",
    type: "token",
    value: 20000,
    amount: 10000,
    price: 2.0,
    yield: 15.0,
    change24h: 3.45,
  },
  {
    id: "5",
    name: "Aave Position",
    symbol: "aUSDC",
    type: "defi",
    subType: "Lending",
    value: 12580,
    amount: 12580,
    price: 1.0,
    yield: 5.2,
    change24h: 0.02,
  },
  {
    id: "6",
    name: "Wind Farm Beta",
    symbol: "WFB",
    type: "rwa",
    subType: "Wind",
    value: 20000,
    amount: 200,
    price: 100,
    yield: 11.8,
    change24h: 0.95,
  },
  {
    id: "7",
    name: "USDC",
    symbol: "USDC",
    type: "stablecoin",
    value: 5000,
    amount: 5000,
    price: 1.0,
    yield: 0,
    change24h: 0.0,
  },
  {
    id: "8",
    name: "EV Charging Network",
    symbol: "EVN",
    type: "rwa",
    subType: "EV",
    value: 10000,
    amount: 100,
    price: 100,
    yield: 10.5,
    change24h: 1.85,
  },
];

// Mock performance data
const generatePerformanceData = (): PerformanceDataPoint[] => {
  const data: PerformanceDataPoint[] = [];
  let value = 100000;
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 6);

  for (let i = 0; i < 180; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    // Add some randomness with overall upward trend
    value = value * (1 + (Math.random() - 0.45) * 0.02);
    
    data.push({
      name: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: Math.round(value * 100) / 100,
      benchmark: 100000 * (1 + i * 0.001), // Simple benchmark
    });
  }
  return data;
};

const performanceData = generatePerformanceData();

// Calculate portfolio stats
const totalValue = mockHoldings.reduce((sum, h) => sum + h.value, 0);
const totalYield = mockHoldings.reduce((sum, h) => sum + (h.value * h.yield) / 100, 0) / 12;
const avgYield = mockHoldings.reduce((sum, h) => sum + h.yield, 0) / mockHoldings.length;

const mockStats: StatItem[] = [
  {
    label: "Total Portfolio Value",
    value: `$${totalValue.toLocaleString()}`,
    change: 5.23,
    changeLabel: "vs last month",
    icon: Wallet,
    iconColor: "text-[#00C853]",
    iconBgColor: "bg-[#00C853]/10",
  },
  {
    label: "Monthly Yield Earnings",
    value: `$${totalYield.toFixed(2)}`,
    change: 8.5,
    changeLabel: "APY average",
    icon: Zap,
    iconColor: "text-[#FFD700]",
    iconBgColor: "bg-[#FFD700]/10",
  },
  {
    label: "Average APY",
    value: `${avgYield.toFixed(1)}%`,
    change: 2.1,
    changeLabel: "vs market",
    icon: TrendingUp,
    iconColor: "text-[#2196F3]",
    iconBgColor: "bg-[#2196F3]/10",
  },
];

export default function PortfolioPage() {
  const router = useRouter();

  const handleRowClick = (holding: Holding) => {
    router.push(`/portfolio/${holding.id}`);
  };

  const handleBuy = (holding: Holding) => {
    console.log("Buy", holding.symbol);
  };

  const handleSell = (holding: Holding) => {
    console.log("Sell", holding.symbol);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Portfolio
          </h1>
          <p className="mt-1 text-neutral-600 dark:text-neutral-400">
            Manage and track your investments
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <StatsGrid stats={mockStats} columns={3} />

      {/* Performance Chart */}
      <PerformanceChart
        data={performanceData}
        title="Portfolio Performance"
        showBenchmark={true}
      />

      {/* Yield Earnings Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
      >
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
          Yield Earnings
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Today</p>
            <p className="mt-1 text-xl font-bold text-[#00C853]">+$42.35</p>
          </div>
          <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">This Week</p>
            <p className="mt-1 text-xl font-bold text-[#00C853]">+$285.60</p>
          </div>
          <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">This Month</p>
            <p className="mt-1 text-xl font-bold text-[#00C853]">+$1,245.80</p>
          </div>
          <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">All Time</p>
            <p className="mt-1 text-xl font-bold text-[#00C853]">+$15,680.45</p>
          </div>
        </div>
      </motion.div>

      {/* Holdings Table */}
      <div>
        <h3 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-white">
          Your Holdings
        </h3>
        <HoldingsTable
          holdings={mockHoldings}
          onRowClick={handleRowClick}
          onBuy={handleBuy}
          onSell={handleSell}
        />
      </div>
    </div>
  );
}
