"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  TrendingUp,
  Users,
  Star,
  ArrowUpDown,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TraderCard, MiniTraderCard } from "./TraderCard";
import { TraderProfile } from "@/lib/types/social";

export interface CopyTradingProps {
  traders: TraderProfile[];
  followedTraders?: TraderProfile[];
  onCopyTrader?: (traderId: string) => void;
  onFollowTrader?: (traderId: string) => void;
  onUnfollowTrader?: (traderId: string) => void;
  onViewTrader?: (traderId: string) => void;
  onOpenSettings?: (traderId: string) => void;
  className?: string;
}

type SortOption = "return" | "followers" | "winRate" | "drawdown";
type TimeFilter = "1m" | "3m" | "6m" | "1y" | "all";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "return", label: "Return" },
  { value: "followers", label: "Followers" },
  { value: "winRate", label: "Win Rate" },
  { value: "drawdown", label: "Low Drawdown" },
];

const timeFilters: { value: TimeFilter; label: string }[] = [
  { value: "1m", label: "1 Month" },
  { value: "3m", label: "3 Months" },
  { value: "6m", label: "6 Months" },
  { value: "1y", label: "1 Year" },
  { value: "all", label: "All Time" },
];

export function CopyTrading({
  traders,
  followedTraders = [],
  onCopyTrader,
  onFollowTrader,
  onUnfollowTrader,
  onViewTrader,
  onOpenSettings,
  className,
}: CopyTradingProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("return");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("6m");
  const [showFilters, setShowFilters] = useState(false);
  const [riskFilter, setRiskFilter] = useState<number[]>([1, 10]);
  const [minFollowers, setMinFollowers] = useState(0);

  // Filter and sort traders
  const filteredTraders = traders
    .filter((trader) => {
      const matchesSearch =
        trader.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trader.username.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRisk =
        trader.stats.riskScore >= riskFilter[0] &&
        trader.stats.riskScore <= riskFilter[1];
      const matchesFollowers = trader.followers >= minFollowers;
      return matchesSearch && matchesRisk && matchesFollowers;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "return":
          return b.stats.sixMonthReturn - a.stats.sixMonthReturn;
        case "followers":
          return b.followers - a.followers;
        case "winRate":
          return b.stats.winRate - a.stats.winRate;
        case "drawdown":
          return a.stats.maxDrawdown - b.stats.maxDrawdown;
        default:
          return 0;
      }
    });

  // Top performers for featured section
  const topPerformers = [...traders]
    .sort((a, b) => b.stats.sixMonthReturn - a.stats.sixMonthReturn)
    .slice(0, 5);

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Copy Trading
          </h2>
          <p className="text-neutral-500 mt-1">
            Find and copy successful traders automatically
          </p>
        </div>
        <Button
          variant="outline"
          leftIcon={<SlidersHorizontal className="w-4 h-4" />}
          onClick={() => setShowFilters(!showFilters)}
        >
          Filters
        </Button>
      </div>

      {/* Top Performers */}
      <Card variant="elevated" className="overflow-hidden">
        <CardHeader title="Top Performers" subtitle="Best returns this month">
          <div className="flex items-center gap-1 text-[#FFD700]">
            <Star className="w-4 h-4 fill-[#FFD700]" />
            <span className="text-sm font-medium">Featured</span>
          </div>
        </CardHeader>
        <CardContent noPadding>
          <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {topPerformers.map((trader, index) => (
              <MiniTraderCard
                key={trader.id}
                trader={trader}
                rank={index + 1}
                onClick={() => onViewTrader?.(trader.id)}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card variant="default">
        <CardContent>
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search traders by name or username..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full pl-10 pr-4 py-3 rounded-lg",
                "bg-neutral-100 dark:bg-neutral-800",
                "border border-neutral-200 dark:border-neutral-700",
                "text-neutral-900 dark:text-neutral-100",
                "placeholder-neutral-500",
                "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50 focus:border-[#9C27B0]",
                "transition-all duration-200"
              )}
            />
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-4 flex-wrap">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-neutral-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className={cn(
                  "bg-transparent border-none",
                  "text-sm font-medium text-neutral-700 dark:text-neutral-300",
                  "focus:outline-none cursor-pointer"
                )}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    Sort by: {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Filter Badges */}
            <div className="flex gap-2">
              {timeFilters.map((filter) => (
                <Badge
                  key={filter.value}
                  variant={timeFilter === filter.value ? "wealth" : "neutral"}
                  className="cursor-pointer"
                  onClick={() => setTimeFilter(filter.value)}
                >
                  {filter.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Extended Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Risk Level */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Risk Level (1-10)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={riskFilter[0]}
                          onChange={(e) =>
                            setRiskFilter([parseInt(e.target.value), riskFilter[1]])
                          }
                          className="w-16 px-2 py-1 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-sm"
                        />
                        <span className="text-neutral-500">to</span>
                        <input
                          type="number"
                          min={1}
                          max={10}
                          value={riskFilter[1]}
                          onChange={(e) =>
                            setRiskFilter([riskFilter[0], parseInt(e.target.value)])
                          }
                          className="w-16 px-2 py-1 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-sm"
                        />
                      </div>
                    </div>

                    {/* Min Followers */}
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Minimum Followers
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={minFollowers}
                        onChange={(e) => setMinFollowers(parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-1 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-sm"
                      />
                    </div>

                    {/* Clear Filters */}
                    <div className="flex items-end">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSearchQuery("");
                          setSortBy("return");
                          setRiskFilter([1, 10]);
                          setMinFollowers(0);
                        }}
                      >
                        Clear Filters
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">
          Showing <span className="font-medium text-neutral-900 dark:text-neutral-100">{filteredTraders.length}</span> traders
        </p>
        {followedTraders.length > 0 && (
          <Badge variant="info" size="sm">
            <Users className="w-3 h-3 mr-1" />
            Following {followedTraders.length} traders
          </Badge>
        )}
      </div>

      {/* Traders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTraders.map((trader) => (
          <TraderCard
            key={trader.id}
            trader={trader}
            onCopy={onCopyTrader}
            onFollow={onFollowTrader}
            onUnfollow={onUnfollowTrader}
            onViewProfile={onViewTrader}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredTraders.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <Search className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            No traders found
          </h3>
          <p className="text-neutral-500 max-w-md mx-auto">
            Try adjusting your filters or search query to find traders that match your criteria.
          </p>
        </motion.div>
      )}
    </div>
  );
}

export default CopyTrading;
