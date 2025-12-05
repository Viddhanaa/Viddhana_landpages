"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Users,
  Calendar,
  FileText,
  ExternalLink,
  Share2,
  Heart,
  TrendingUp,
  TrendingDown,
  Clock,
  Building2,
  Zap,
  DollarSign,
  BarChart3,
  Shield,
} from "lucide-react";
import { RWAAsset, AssetCategory } from "@/lib/types/rwa";
import { getAssetById, mockAssets } from "@/lib/constants/mockAssets";
import { PriceChart } from "@/components/marketplace/PriceChart";
import { TradingPanel } from "@/components/marketplace/TradingPanel";
import { DePINVerification } from "@/components/marketplace/DePINVerification";
import { AssetCard } from "@/components/marketplace/AssetCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/utils";

const categoryColors: Record<AssetCategory, { bg: string; text: string }> = {
  [AssetCategory.SOLAR]: { bg: "bg-yellow-500/20", text: "text-yellow-500" },
  [AssetCategory.REAL_ESTATE]: { bg: "bg-blue-500/20", text: "text-blue-500" },
  [AssetCategory.FIVE_G]: { bg: "bg-purple-500/20", text: "text-purple-500" },
  [AssetCategory.EV_CHARGING]: { bg: "bg-green-500/20", text: "text-green-500" },
  [AssetCategory.AGRICULTURAL]: { bg: "bg-emerald-500/20", text: "text-emerald-500" },
  [AssetCategory.DATA_CENTERS]: { bg: "bg-cyan-500/20", text: "text-cyan-500" },
};

export default function AssetDetailPage() {
  const params = useParams();
  const assetId = params.id as string;
  const [asset, setAsset] = useState<RWAAsset | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState<"about" | "documents" | "details">("about");

  useEffect(() => {
    const foundAsset = getAssetById(assetId);
    setAsset(foundAsset || null);
  }, [assetId]);

  if (!asset) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-8 h-8 text-neutral-500" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Asset not found</h2>
          <p className="text-neutral-400 mb-4">The asset you're looking for doesn't exist.</p>
          <Link href="/marketplace">
            <Button variant="primary">Back to Marketplace</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isPositive = asset.priceChange24h >= 0;
  const categoryStyle = categoryColors[asset.category];

  // Get related assets (same category, excluding current)
  const relatedAssets = mockAssets
    .filter((a) => a.category === asset.category && a.id !== asset.id)
    .slice(0, 3);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat("en-US").format(value);
  };

  const stats = [
    {
      label: "Price",
      value: `$${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "text-white",
    },
    {
      label: "Market Cap",
      value: formatCurrency(asset.marketCap),
      icon: BarChart3,
      color: "text-[#9C27B0]",
    },
    {
      label: "APY",
      value: `${asset.apy}%`,
      icon: Zap,
      color: "text-[#4CAF50]",
    },
    {
      label: "24h Volume",
      value: formatCurrency(asset.volume24h),
      icon: TrendingUp,
      color: "text-yellow-500",
    },
    {
      label: "Holders",
      value: formatNumber(asset.totalInvestors),
      icon: Users,
      color: "text-blue-500",
    },
    {
      label: "Risk Level",
      value: asset.riskLevel,
      icon: Shield,
      color: asset.riskLevel === "Low" ? "text-green-500" : asset.riskLevel === "Medium" ? "text-yellow-500" : "text-red-500",
    },
  ];

  const documents = [
    { name: "Whitepaper", url: asset.documents.whitepaper, icon: FileText },
    { name: "Legal Agreement", url: asset.documents.legalAgreement, icon: FileText },
    { name: "Audit Report", url: asset.documents.auditReport, icon: Shield },
    { name: "Technical Specs", url: asset.documents.technicalSpecs, icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/marketplace"
              className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Marketplace</span>
            </Link>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={cn(
                  "p-2 rounded-lg border transition-colors",
                  isLiked
                    ? "bg-red-500/20 border-red-500/50 text-red-500"
                    : "bg-neutral-800 border-neutral-700 text-neutral-400 hover:text-white"
                )}
              >
                <Heart className={cn("w-5 h-5", isLiked && "fill-current")} />
              </button>
              <button className="p-2 rounded-lg bg-neutral-800 border border-neutral-700 text-neutral-400 hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-[#9C27B0]/20 to-[#4CAF50]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div>
              {/* Category & Verified Badges */}
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium",
                    categoryStyle.bg,
                    categoryStyle.text
                  )}
                >
                  {asset.category}
                </span>
                {asset.verified && (
                  <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#4CAF50]/20 text-[#4CAF50] text-sm font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Verified
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {asset.name}
              </h1>
              <p className="text-lg text-neutral-400 mb-4">{asset.symbol}</p>

              {/* Location */}
              <div className="flex items-center gap-2 text-neutral-400">
                <MapPin className="w-5 h-5" />
                <span>
                  {asset.location.city}, {asset.location.country}
                </span>
              </div>
            </div>

            {/* Price & Change */}
            <div className="text-right">
              <p className="text-3xl lg:text-4xl font-bold text-white">
                ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <div
                className={cn(
                  "inline-flex items-center gap-1 mt-2 px-3 py-1.5 rounded-lg",
                  isPositive ? "bg-[#4CAF50]/20 text-[#4CAF50]" : "bg-red-500/20 text-red-500"
                )}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="font-medium">
                  {isPositive ? "+" : ""}
                  {asset.priceChange24h.toFixed(2)}% (24h)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <stat.icon className={cn("w-4 h-4", stat.color)} />
                <span className="text-xs text-neutral-400">{stat.label}</span>
              </div>
              <p className={cn("text-lg font-bold", stat.color)}>{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column */}
          <div className="flex-1 space-y-8">
            {/* Price Chart */}
            <PriceChart
              assetSymbol={asset.symbol}
              currentPrice={asset.price}
              priceChange24h={asset.priceChange24h}
              basePrice={asset.price}
            />

            {/* Tabs */}
            <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
              <div className="flex border-b border-neutral-800">
                {(["about", "documents", "details"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex-1 px-4 py-3 text-sm font-medium transition-colors capitalize",
                      activeTab === tab
                        ? "bg-neutral-800 text-white"
                        : "text-neutral-400 hover:text-white"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "about" && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">About {asset.name}</h3>
                    <p className="text-neutral-300 leading-relaxed">
                      {asset.longDescription}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-neutral-400">
                      <Clock className="w-4 h-4" />
                      <span>
                        Yield distributed {asset.yieldFrequency} | Last:{" "}
                        {new Date(asset.lastYieldDistribution).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === "documents" && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Legal Documents & Reports
                    </h3>
                    {documents.map((doc) => (
                      <a
                        key={doc.name}
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-4 bg-neutral-800/50 rounded-lg hover:bg-neutral-800 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <doc.icon className="w-5 h-5 text-[#9C27B0]" />
                          <span className="text-white">{doc.name}</span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                      </a>
                    ))}
                  </div>
                )}

                {activeTab === "details" && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-white">Asset Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {asset.assetDetails.capacity && (
                        <div>
                          <p className="text-sm text-neutral-400">Capacity</p>
                          <p className="text-white font-medium">{asset.assetDetails.capacity}</p>
                        </div>
                      )}
                      {asset.assetDetails.yearBuilt && (
                        <div>
                          <p className="text-sm text-neutral-400">Year Built</p>
                          <p className="text-white font-medium">{asset.assetDetails.yearBuilt}</p>
                        </div>
                      )}
                      {asset.assetDetails.operationalSince && (
                        <div>
                          <p className="text-sm text-neutral-400">Operational Since</p>
                          <p className="text-white font-medium">
                            {new Date(asset.assetDetails.operationalSince).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                      {asset.assetDetails.expectedLifespan && (
                        <div>
                          <p className="text-sm text-neutral-400">Expected Lifespan</p>
                          <p className="text-white font-medium">
                            {asset.assetDetails.expectedLifespan} years
                          </p>
                        </div>
                      )}
                      {asset.assetDetails.operator && (
                        <div>
                          <p className="text-sm text-neutral-400">Operator</p>
                          <p className="text-white font-medium">{asset.assetDetails.operator}</p>
                        </div>
                      )}
                      {asset.assetDetails.manufacturer && (
                        <div>
                          <p className="text-sm text-neutral-400">Manufacturer</p>
                          <p className="text-white font-medium">{asset.assetDetails.manufacturer}</p>
                        </div>
                      )}
                    </div>
                    <div className="pt-4 border-t border-neutral-800">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-neutral-400">Min Investment</p>
                          <p className="text-white font-medium">${formatNumber(asset.minInvestment)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-neutral-400">Max Investment</p>
                          <p className="text-white font-medium">
                            {asset.maxInvestment ? `$${formatNumber(asset.maxInvestment)}` : "No limit"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-neutral-400">Total Supply</p>
                          <p className="text-white font-medium">{formatNumber(asset.totalSupply)} tokens</p>
                        </div>
                        <div>
                          <p className="text-sm text-neutral-400">Circulating Supply</p>
                          <p className="text-white font-medium">{formatNumber(asset.circulatingSupply)} tokens</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* DePIN Verification */}
            <DePINVerification status={asset.depinStatus} assetName={asset.name} />
          </div>

          {/* Right Column - Trading Panel */}
          <div className="lg:w-96 space-y-6">
            <div className="lg:sticky lg:top-24">
              <TradingPanel asset={asset} />
            </div>
          </div>
        </div>
      </div>

      {/* Related Assets */}
      {relatedAssets.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-neutral-800">
          <h2 className="text-xl font-semibold text-white mb-6">Related Assets</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedAssets.map((relatedAsset) => (
              <AssetCard key={relatedAsset.id} asset={relatedAsset} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
