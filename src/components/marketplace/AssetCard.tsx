"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TrendingUp, TrendingDown, Zap } from "lucide-react";
import { RWAAsset, AssetCategory } from "@/lib/types/rwa";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/utils";

interface AssetCardProps {
  asset: RWAAsset;
  onQuickBuy?: (asset: RWAAsset) => void;
}

const categoryColors: Record<AssetCategory, { bg: string; text: string }> = {
  [AssetCategory.SOLAR]: { bg: "bg-yellow-500/20", text: "text-yellow-500" },
  [AssetCategory.REAL_ESTATE]: { bg: "bg-blue-500/20", text: "text-blue-500" },
  [AssetCategory.FIVE_G]: { bg: "bg-purple-500/20", text: "text-purple-500" },
  [AssetCategory.EV_CHARGING]: { bg: "bg-green-500/20", text: "text-green-500" },
  [AssetCategory.AGRICULTURAL]: { bg: "bg-emerald-500/20", text: "text-emerald-500" },
  [AssetCategory.DATA_CENTERS]: { bg: "bg-cyan-500/20", text: "text-cyan-500" },
};

const categoryIcons: Record<AssetCategory, string> = {
  [AssetCategory.SOLAR]: "sun",
  [AssetCategory.REAL_ESTATE]: "building-2",
  [AssetCategory.FIVE_G]: "antenna",
  [AssetCategory.EV_CHARGING]: "battery-charging",
  [AssetCategory.AGRICULTURAL]: "sprout",
  [AssetCategory.DATA_CENTERS]: "server",
};

export const AssetCard: React.FC<AssetCardProps> = ({ asset, onQuickBuy }) => {
  const isPositive = asset.priceChange24h >= 0;
  const categoryStyle = categoryColors[asset.category];

  return (
    <Link href={`/marketplace/${asset.id}`}>
      <Card
        variant="default"
        hoverable
        clickable
        className="group relative overflow-hidden bg-neutral-900 border-neutral-800 hover:border-[#9C27B0]/50 transition-all duration-300"
      >
        {/* Asset Image */}
        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent z-10" />
          
          {/* Placeholder gradient for image */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#9C27B0]/20 to-[#4CAF50]/20" />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3 z-20">
            <span
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-medium",
                categoryStyle.bg,
                categoryStyle.text
              )}
            >
              {asset.category}
            </span>
          </div>

          {/* Verified Badge */}
          {asset.verified && (
            <div className="absolute top-3 right-3 z-20">
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#4CAF50]/20 text-[#4CAF50] text-xs font-medium">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Verified
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Name and Symbol */}
          <div>
            <h3 className="text-lg font-semibold text-white group-hover:text-[#9C27B0] transition-colors line-clamp-1">
              {asset.name}
            </h3>
            <p className="text-sm text-neutral-400">{asset.symbol}</p>
          </div>

          {/* Price and Change */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-neutral-500 uppercase tracking-wide">Price</p>
              <p className="text-xl font-bold text-white">
                ${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
            <div
              className={cn(
                "flex items-center gap-1 px-2.5 py-1.5 rounded-lg",
                isPositive ? "bg-[#4CAF50]/20 text-[#4CAF50]" : "bg-red-500/20 text-red-500"
              )}
            >
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="text-sm font-medium">
                {isPositive ? "+" : ""}
                {asset.priceChange24h.toFixed(2)}%
              </span>
            </div>
          </div>

          {/* APY */}
          <div className="flex items-center justify-between py-3 border-t border-neutral-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-[#4CAF50]/20">
                <Zap className="w-4 h-4 text-[#4CAF50]" />
              </div>
              <div>
                <p className="text-xs text-neutral-500">APY</p>
                <p className="text-lg font-bold text-[#4CAF50]">{asset.apy}%</p>
              </div>
            </div>

            {/* Quick Buy Button */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Button
                size="sm"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onQuickBuy?.(asset);
                }}
                className="bg-[#9C27B0] hover:bg-[#7B1FA2] text-white"
              >
                Quick Buy
              </Button>
            </motion.div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-sm text-neutral-400">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span>
              {asset.location.city}, {asset.location.country}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default AssetCard;
