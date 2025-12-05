"use client";

import React, { use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Zap,
  Shield,
  CheckCircle,
  ExternalLink,
  Calendar,
  MapPin,
  Cpu,
  Sun,
  Building2,
  Radio,
  Coins,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LineChart } from "@/components/charts/LineChart";
import { AreaChart } from "@/components/charts/AreaChart";
import { cn } from "@/components/ui/utils";

// Mock asset data - in real app this would come from API
const mockAssets: Record<string, {
  id: string;
  name: string;
  symbol: string;
  type: "rwa" | "defi" | "token" | "stablecoin";
  subType?: string;
  description: string;
  location?: string;
  operator?: string;
  totalValue: number;
  tokenPrice: number;
  tokensOwned: number;
  totalSupply: number;
  yield: number;
  change24h: number;
  change7d: number;
  change30d: number;
  verified: boolean;
  lastVerification?: string;
  depinData?: {
    status: "online" | "offline" | "maintenance";
    uptime: number;
    lastPing: string;
    dataPoints: number;
  };
}> = {
  "1": {
    id: "1",
    name: "Solar Farm Alpha",
    symbol: "SFA",
    type: "rwa",
    subType: "Solar",
    description: "A 50MW solar installation in Arizona desert, providing clean energy to over 15,000 homes. This tokenized asset offers exposure to renewable energy infrastructure with consistent yield backed by power purchase agreements.",
    location: "Phoenix, Arizona, USA",
    operator: "SunPower Holdings Inc.",
    totalValue: 25000,
    tokenPrice: 100,
    tokensOwned: 250,
    totalSupply: 50000,
    yield: 12.5,
    change24h: 1.25,
    change7d: 3.45,
    change30d: 8.92,
    verified: true,
    lastVerification: "2024-01-15T10:30:00Z",
    depinData: {
      status: "online",
      uptime: 99.8,
      lastPing: "2 min ago",
      dataPoints: 1250000,
    },
  },
  "2": {
    id: "2",
    name: "Metro Tower REIT",
    symbol: "MTR",
    type: "rwa",
    subType: "Real Estate",
    description: "Fractional ownership in a Class A commercial office building in downtown Manhattan. The property features 45 floors of premium office space with Fortune 500 tenants on long-term leases.",
    location: "New York City, NY, USA",
    operator: "Metro Commercial Properties",
    totalValue: 35000,
    tokenPrice: 100,
    tokensOwned: 350,
    totalSupply: 100000,
    yield: 8.5,
    change24h: 0.85,
    change7d: 2.10,
    change30d: 5.45,
    verified: true,
    lastVerification: "2024-01-14T14:20:00Z",
    depinData: {
      status: "online",
      uptime: 99.9,
      lastPing: "5 min ago",
      dataPoints: 850000,
    },
  },
  "3": {
    id: "3",
    name: "5G Network Node",
    symbol: "5GN",
    type: "rwa",
    subType: "5G",
    description: "A network of 5G infrastructure nodes providing high-speed connectivity across major urban centers. Revenue generated from data transmission fees and carrier partnerships.",
    location: "Multiple US Cities",
    operator: "NextGen Networks LLC",
    totalValue: 15000,
    tokenPrice: 100,
    tokensOwned: 150,
    totalSupply: 25000,
    yield: 14.2,
    change24h: 2.15,
    change7d: 5.80,
    change30d: 12.35,
    verified: true,
    lastVerification: "2024-01-15T08:45:00Z",
    depinData: {
      status: "online",
      uptime: 99.5,
      lastPing: "30 sec ago",
      dataPoints: 5200000,
    },
  },
  "4": {
    id: "4",
    name: "VIDDHANA Token",
    symbol: "VDH",
    type: "token",
    description: "The native governance and utility token of the VIDDHANA platform. VDH provides access to premium features, staking rewards, and voting rights in protocol governance.",
    totalValue: 20000,
    tokenPrice: 2.0,
    tokensOwned: 10000,
    totalSupply: 100000000,
    yield: 15.0,
    change24h: 3.45,
    change7d: 8.90,
    change30d: 25.50,
    verified: true,
  },
};

// Generate price history
const generatePriceHistory = (basePrice: number, days: number, volatility: number = 0.02) => {
  const data = [];
  let price = basePrice * 0.85;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    price = price * (1 + (Math.random() - 0.45) * volatility);
    
    data.push({
      name: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: Math.round(price * 100) / 100,
    });
  }
  return data;
};

// Generate yield history
const generateYieldHistory = (baseYield: number, months: number) => {
  const data = [];
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);

  for (let i = 0; i < months; i++) {
    const date = new Date(startDate);
    date.setMonth(date.getMonth() + i);
    
    const monthlyYield = baseYield * (0.9 + Math.random() * 0.2);
    
    data.push({
      name: date.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
      yield: Math.round(monthlyYield * 100) / 100,
    });
  }
  return data;
};

const typeIcons: Record<string, typeof Sun> = {
  Solar: Sun,
  "Real Estate": Building2,
  "5G": Radio,
  token: Coins,
};

export default function AssetDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const asset = mockAssets[resolvedParams.id];

  if (!asset) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center">
        <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Asset not found
        </h2>
        <p className="mt-2 text-neutral-600 dark:text-neutral-400">
          The asset you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/portfolio">
          <Button variant="primary" className="mt-4">
            Back to Portfolio
          </Button>
        </Link>
      </div>
    );
  }

  const priceHistory = generatePriceHistory(asset.tokenPrice, 90);
  const yieldHistory = generateYieldHistory(asset.yield / 12, 12);
  const Icon = typeIcons[asset.subType || asset.type] || Coins;
  const isPositive24h = asset.change24h >= 0;

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00C853] to-[#00A843]">
            <Icon className="h-8 w-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                {asset.name}
              </h1>
              {asset.verified && (
                <div className="flex items-center gap-1 rounded-full bg-[#00C853]/10 px-2 py-0.5 text-xs font-medium text-[#00C853]">
                  <CheckCircle className="h-3 w-3" />
                  Verified
                </div>
              )}
            </div>
            <p className="mt-1 text-neutral-600 dark:text-neutral-400">
              {asset.symbol} {asset.subType && `- ${asset.subType}`}
            </p>
            <div className="mt-2 flex items-center gap-4">
              <div className="flex items-center gap-1">
                <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                  ${asset.tokenPrice.toLocaleString()}
                </span>
                <div
                  className={cn(
                    "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-sm font-medium",
                    isPositive24h
                      ? "bg-[#00C853]/10 text-[#00C853]"
                      : "bg-[#F44336]/10 text-[#F44336]"
                  )}
                >
                  {isPositive24h ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  {isPositive24h ? "+" : ""}
                  {asset.change24h.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="primary" size="lg">
            Buy {asset.symbol}
          </Button>
          <Button variant="outline" size="lg">
            Sell
          </Button>
        </div>
      </motion.div>

      {/* Stats Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Your Holdings</p>
          <p className="mt-1 text-xl font-bold text-neutral-900 dark:text-white">
            {asset.tokensOwned.toLocaleString()} {asset.symbol}
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            ${asset.totalValue.toLocaleString()}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">Current APY</p>
          <p className="mt-1 text-xl font-bold text-[#00C853]">
            {asset.yield.toFixed(2)}%
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            ~${((asset.totalValue * asset.yield) / 100 / 12).toFixed(2)}/month
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">7d Change</p>
          <p
            className={cn(
              "mt-1 text-xl font-bold",
              asset.change7d >= 0 ? "text-[#00C853]" : "text-[#F44336]"
            )}
          >
            {asset.change7d >= 0 ? "+" : ""}
            {asset.change7d.toFixed(2)}%
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-800">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">30d Change</p>
          <p
            className={cn(
              "mt-1 text-xl font-bold",
              asset.change30d >= 0 ? "text-[#00C853]" : "text-[#F44336]"
            )}
          >
            {asset.change30d >= 0 ? "+" : ""}
            {asset.change30d.toFixed(2)}%
          </p>
        </div>
      </motion.div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Price Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800"
        >
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            Price History
          </h3>
          <div className="mt-4">
            <LineChart
              data={priceHistory}
              lines={[
                { dataKey: "value", color: "#00C853", name: "Price", strokeWidth: 2 },
              ]}
              height={250}
              showGrid={true}
              showTooltip={true}
            />
          </div>
        </motion.div>

        {/* Yield History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800"
        >
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            Yield History
          </h3>
          <div className="mt-4">
            <AreaChart
              data={yieldHistory}
              areas={[
                { dataKey: "yield", color: "#FFD700", name: "Monthly Yield %" },
              ]}
              height={250}
              showGrid={true}
              showTooltip={true}
            />
          </div>
        </motion.div>
      </div>

      {/* Asset Info & DePIN Status */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Asset Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800"
        >
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            Asset Information
          </h3>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            {asset.description}
          </p>
          
          <div className="mt-6 space-y-4">
            {asset.location && (
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Location</p>
                  <p className="font-medium text-neutral-900 dark:text-white">{asset.location}</p>
                </div>
              </div>
            )}
            {asset.operator && (
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Operator</p>
                  <p className="font-medium text-neutral-900 dark:text-white">{asset.operator}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-3">
              <Coins className="h-5 w-5 text-neutral-400" />
              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">Total Supply</p>
                <p className="font-medium text-neutral-900 dark:text-white">
                  {asset.totalSupply.toLocaleString()} {asset.symbol}
                </p>
              </div>
            </div>
            {asset.lastVerification && (
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Last Verified</p>
                  <p className="font-medium text-neutral-900 dark:text-white">
                    {new Date(asset.lastVerification).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
          </div>

          <Button variant="ghost" className="mt-6" fullWidth>
            View on Explorer
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>

        {/* DePIN Verification Status */}
        {asset.depinData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-700 dark:bg-neutral-800"
          >
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#00C853]" />
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                DePIN Verification Status
              </h3>
            </div>

            <div className="mt-6 space-y-4">
              {/* Status */}
              <div className="flex items-center justify-between rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "h-3 w-3 rounded-full",
                      asset.depinData.status === "online"
                        ? "bg-[#00C853] animate-pulse"
                        : asset.depinData.status === "maintenance"
                        ? "bg-[#FFD600]"
                        : "bg-[#F44336]"
                    )}
                  />
                  <span className="font-medium text-neutral-900 dark:text-white capitalize">
                    {asset.depinData.status}
                  </span>
                </div>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  Last ping: {asset.depinData.lastPing}
                </span>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-[#00C853]" />
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">Uptime</p>
                  </div>
                  <p className="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">
                    {asset.depinData.uptime}%
                  </p>
                </div>
                <div className="rounded-lg bg-neutral-50 p-4 dark:bg-neutral-700/50">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-[#2196F3]" />
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">Data Points</p>
                  </div>
                  <p className="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">
                    {(asset.depinData.dataPoints / 1000000).toFixed(1)}M
                  </p>
                </div>
              </div>

              {/* Verification Badge */}
              <div className="flex items-center gap-3 rounded-lg border border-[#00C853]/30 bg-[#00C853]/10 p-4">
                <CheckCircle className="h-6 w-6 text-[#00C853]" />
                <div>
                  <p className="font-medium text-neutral-900 dark:text-white">
                    Verified Asset
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    This asset is verified by VIDDHANA&apos;s DePIN oracle network
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
