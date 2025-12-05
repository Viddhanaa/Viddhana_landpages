"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Users,
  BarChart3,
  Shield,
  Copy,
  UserMinus,
  UserPlus,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReputationBadge } from "./ReputationBadge";
import { TraderProfile, TraderStats } from "@/lib/types/social";

export interface TraderCardProps {
  trader: TraderProfile;
  onCopy?: (traderId: string) => void;
  onFollow?: (traderId: string) => void;
  onUnfollow?: (traderId: string) => void;
  onViewProfile?: (traderId: string) => void;
  isCompact?: boolean;
  className?: string;
}

export function TraderCard({
  trader,
  onCopy,
  onFollow,
  onUnfollow,
  onViewProfile,
  isCompact = false,
  className,
}: TraderCardProps) {
  const isPositiveReturn = trader.stats.sixMonthReturn >= 0;

  if (isCompact) {
    return (
      <motion.div
        className={cn(
          "flex items-center gap-3 p-3 rounded-lg",
          "bg-neutral-50 dark:bg-neutral-800/50",
          "border border-neutral-200 dark:border-neutral-700",
          "hover:border-[#9C27B0]/50 transition-colors cursor-pointer",
          className
        )}
        whileHover={{ scale: 1.02 }}
        onClick={() => onViewProfile?.(trader.id)}
      >
        {/* Avatar */}
        <div className="relative">
          <img
            src={trader.avatar}
            alt={trader.displayName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="absolute -bottom-1 -right-1">
            <ReputationBadge
              score={trader.reputationScore}
              size="sm"
              showLevel={false}
              showScore={false}
              showTooltip={false}
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
            {trader.displayName}
          </p>
          <p className="text-xs text-neutral-500">@{trader.username}</p>
        </div>

        {/* Return */}
        <div className="text-right">
          <p
            className={cn(
              "font-bold",
              isPositiveReturn ? "text-[#00C853]" : "text-[#F44336]"
            )}
          >
            {isPositiveReturn ? "+" : ""}
            {trader.stats.sixMonthReturn.toFixed(1)}%
          </p>
          <p className="text-xs text-neutral-500">6mo</p>
        </div>
      </motion.div>
    );
  }

  return (
    <Card
      variant="default"
      hoverable
      className={cn("overflow-hidden", className)}
    >
      {/* Header with Cover */}
      <div className="relative h-20 bg-gradient-to-r from-[#9C27B0]/20 to-[#00C853]/20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
      </div>

      <CardContent className="-mt-10 relative">
        {/* Avatar & Basic Info */}
        <div className="flex items-end gap-4 mb-4">
          <div className="relative">
            <img
              src={trader.avatar}
              alt={trader.displayName}
              className="w-20 h-20 rounded-xl object-cover border-4 border-white dark:border-neutral-900 shadow-lg"
            />
            {trader.isVerified && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#2196F3] rounded-full flex items-center justify-center">
                <svg
                  className="w-3.5 h-3.5 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
                {trader.displayName}
              </h3>
              <ReputationBadge
                score={trader.reputationScore}
                size="sm"
                showLevel={false}
                showScore={false}
              />
            </div>
            <p className="text-neutral-500 text-sm">@{trader.username}</p>
          </div>

          {/* Follow Button */}
          {trader.isFollowing !== undefined && (
            <Button
              variant={trader.isFollowing ? "outline" : "primary"}
              size="sm"
              onClick={() =>
                trader.isFollowing
                  ? onUnfollow?.(trader.id)
                  : onFollow?.(trader.id)
              }
              leftIcon={trader.isFollowing ? <UserMinus className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            >
              {trader.isFollowing ? "Following" : "Follow"}
            </Button>
          )}
        </div>

        {/* Bio */}
        {trader.bio && (
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
            {trader.bio}
          </p>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <StatItem
            icon={TrendingUp}
            label="6mo Return"
            value={`${isPositiveReturn ? "+" : ""}${trader.stats.sixMonthReturn.toFixed(1)}%`}
            valueColor={isPositiveReturn ? "text-[#00C853]" : "text-[#F44336]"}
          />
          <StatItem
            icon={ArrowDownRight}
            label="Max Drawdown"
            value={`${trader.stats.maxDrawdown.toFixed(1)}%`}
            valueColor="text-neutral-900 dark:text-neutral-100"
          />
          <StatItem
            icon={Users}
            label="Followers"
            value={formatNumber(trader.followers)}
            valueColor="text-neutral-900 dark:text-neutral-100"
          />
        </div>

        {/* Additional Stats Row */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <Badge variant="neutral" size="sm">
            <BarChart3 className="w-3 h-3 mr-1" />
            {trader.stats.winRate.toFixed(0)}% Win Rate
          </Badge>
          <Badge variant="neutral" size="sm">
            <Shield className="w-3 h-3 mr-1" />
            Risk: {trader.stats.riskScore}/10
          </Badge>
          {trader.copiers > 0 && (
            <Badge variant="wealth" size="sm">
              <Copy className="w-3 h-3 mr-1" />
              {trader.copiers} Copiers
            </Badge>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {trader.copyTradingEnabled && (
            <Button
              variant="primary"
              size="sm"
              fullWidth
              onClick={() => onCopy?.(trader.id)}
              leftIcon={<Copy className="w-4 h-4" />}
              className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
            >
              Copy Trades
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            fullWidth={!trader.copyTradingEnabled}
            onClick={() => onViewProfile?.(trader.id)}
          >
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Helper Components
interface StatItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  valueColor: string;
}

function StatItem({ icon: Icon, label, value, valueColor }: StatItemProps) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1 mb-1">
        <Icon className="w-3.5 h-3.5 text-neutral-400" />
        <span className="text-xs text-neutral-500">{label}</span>
      </div>
      <p className={cn("font-bold text-lg", valueColor)}>{value}</p>
    </div>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

// Mini Trader Card for Lists
export interface MiniTraderCardProps {
  trader: TraderProfile;
  rank?: number;
  onClick?: () => void;
}

export function MiniTraderCard({ trader, rank, onClick }: MiniTraderCardProps) {
  const isPositive = trader.stats.sixMonthReturn >= 0;

  return (
    <motion.div
      className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-700/50 transition-colors"
      whileHover={{ x: 4 }}
      onClick={onClick}
    >
      {rank && (
        <span className="w-6 text-center font-bold text-neutral-400">
          #{rank}
        </span>
      )}
      <img
        src={trader.avatar}
        alt={trader.displayName}
        className="w-10 h-10 rounded-full object-cover"
      />
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate text-neutral-900 dark:text-neutral-100">
          {trader.displayName}
        </p>
        <p className="text-xs text-neutral-500">{trader.copiers} copiers</p>
      </div>
      <div className="text-right">
        <p
          className={cn(
            "font-bold",
            isPositive ? "text-[#00C853]" : "text-[#F44336]"
          )}
        >
          {isPositive ? "+" : ""}
          {trader.stats.sixMonthReturn.toFixed(1)}%
        </p>
        <p className="text-xs text-neutral-500">6mo</p>
      </div>
      <ArrowUpRight className="w-4 h-4 text-neutral-400" />
    </motion.div>
  );
}

export default TraderCard;
