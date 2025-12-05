"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/components/ui/utils";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";

export interface PortfolioCardProps {
  totalValue: number;
  change24h: number;
  change24hPercent: number;
  change30d: number;
  change30dPercent: number;
  sparklineData: { value: number }[];
  className?: string;
}

export function PortfolioCard({
  totalValue,
  change24h,
  change24hPercent,
  change30d,
  change30dPercent,
  sparklineData,
  className,
}: PortfolioCardProps) {
  const is24hPositive = change24h >= 0;
  const is30dPositive = change30d >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#00C853] to-[#00A843] p-6 text-white shadow-xl",
        className
      )}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10">
        <p className="text-sm font-medium text-white/80">Portfolio Value</p>
        <h2 className="mt-1 text-4xl font-bold tracking-tight">
          ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>

        <div className="mt-4 flex items-center gap-6">
          {/* 24h Change */}
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-1 text-sm font-medium",
                is24hPositive ? "bg-white/20 text-white" : "bg-red-500/30 text-red-100"
              )}
            >
              {is24hPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{is24hPositive ? "+" : ""}{change24hPercent.toFixed(2)}%</span>
            </div>
            <span className="text-sm text-white/70">24h</span>
          </div>

          {/* 30d Change */}
          <div className="flex items-center gap-2">
            <div
              className={cn(
                "flex items-center gap-1 rounded-full px-2 py-1 text-sm font-medium",
                is30dPositive ? "bg-white/20 text-white" : "bg-red-500/30 text-red-100"
              )}
            >
              {is30dPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{is30dPositive ? "+" : ""}{change30dPercent.toFixed(2)}%</span>
            </div>
            <span className="text-sm text-white/70">30d</span>
          </div>
        </div>

        {/* Sparkline Chart */}
        <div className="mt-4 h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sparklineData}>
              <defs>
                <linearGradient id="sparklineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="white" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="white" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="value"
                stroke="white"
                strokeWidth={2}
                fill="url(#sparklineGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <span className="text-white/70">
            {is24hPositive ? "+" : ""}${Math.abs(change24h).toLocaleString()} today
          </span>
          <span className="text-white/70">
            {is30dPositive ? "+" : ""}${Math.abs(change30d).toLocaleString()} this month
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default PortfolioCard;
