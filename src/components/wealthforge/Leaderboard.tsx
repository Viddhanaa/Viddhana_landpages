"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  ChevronUp,
  ChevronDown,
  Minus,
  Crown,
  Medal,
  Award,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LeaderboardEntry } from "@/lib/types/ai";

interface LeaderboardProps {
  currentUserId?: string;
}

// Generate mock leaderboard data
const generateMockLeaderboard = (): LeaderboardEntry[] => {
  const entries: LeaderboardEntry[] = [];
  
  for (let i = 0; i < 50; i++) {
    const profitLoss = Math.random() * 60 - 15; // Range from -15% to +45%
    entries.push({
      rank: i + 1,
      anonymousId: `Challenger-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      profitLossPercentage: Number(profitLoss.toFixed(2)),
      daysActive: Math.floor(Math.random() * 30) + 1,
      isCurrentUser: i === 23, // Mock current user at position 24
    });
  }

  // Sort by profit/loss percentage descending
  entries.sort((a, b) => b.profitLossPercentage - a.profitLossPercentage);

  // Reassign ranks after sorting
  entries.forEach((entry, index) => {
    entry.rank = index + 1;
  });

  return entries;
};

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-5 h-5 text-[#FFD600]" />;
    case 2:
      return <Medal className="w-5 h-5 text-neutral-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return null;
  }
};

const getRankChange = () => {
  const change = Math.floor(Math.random() * 7) - 3;
  if (change > 0) {
    return { value: change, direction: "up" as const };
  } else if (change < 0) {
    return { value: Math.abs(change), direction: "down" as const };
  }
  return { value: 0, direction: "same" as const };
};

export function Leaderboard({ currentUserId }: LeaderboardProps) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [view, setView] = useState<"top" | "around-me">("top");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const loadLeaderboard = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setLeaderboard(generateMockLeaderboard());
      setIsLoading(false);
    };

    loadLeaderboard();
  }, []);

  const currentUserEntry = leaderboard.find((entry) => entry.isCurrentUser);
  const currentUserRank = currentUserEntry?.rank || 0;

  const displayedEntries =
    view === "top"
      ? leaderboard.slice(0, 10)
      : leaderboard.slice(
          Math.max(0, currentUserRank - 6),
          Math.min(leaderboard.length, currentUserRank + 5)
        );

  const stats = {
    totalChallengers: leaderboard.length,
    averageReturn:
      leaderboard.reduce((sum, e) => sum + e.profitLossPercentage, 0) /
      leaderboard.length,
    positiveReturns: leaderboard.filter((e) => e.profitLossPercentage > 0).length,
    topPerformer: leaderboard[0]?.profitLossPercentage || 0,
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-[#2196F3]" />
            <p className="text-2xl font-bold text-white">{stats.totalChallengers}</p>
            <p className="text-xs text-neutral-400">Active Challengers</p>
          </CardContent>
        </Card>

        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-[#00C853]" />
            <p className="text-2xl font-bold text-[#00C853]">
              {stats.averageReturn.toFixed(2)}%
            </p>
            <p className="text-xs text-neutral-400">Average Return</p>
          </CardContent>
        </Card>

        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-4 text-center">
            <Trophy className="w-6 h-6 mx-auto mb-2 text-[#FFD600]" />
            <p className="text-2xl font-bold text-[#FFD600]">
              +{stats.topPerformer.toFixed(2)}%
            </p>
            <p className="text-xs text-neutral-400">Top Performer</p>
          </CardContent>
        </Card>

        <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
          <CardContent className="p-4 text-center">
            <Award className="w-6 h-6 mx-auto mb-2 text-[#2196F3]" />
            <p className="text-2xl font-bold text-white">
              {Math.round((stats.positiveReturns / stats.totalChallengers) * 100)}%
            </p>
            <p className="text-xs text-neutral-400">In Profit</p>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard Table */}
      <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
        <CardHeader
          title="Challenge Leaderboard"
          subtitle="Anonymous performance rankings - updated hourly"
          action={
            <div className="flex gap-2">
              <button
                onClick={() => setView("top")}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  view === "top"
                    ? "bg-[#FFD600] text-neutral-900 font-medium"
                    : "bg-neutral-800 text-neutral-400 hover:text-white"
                }`}
              >
                Top 10
              </button>
              <button
                onClick={() => setView("around-me")}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
                  view === "around-me"
                    ? "bg-[#FFD600] text-neutral-900 font-medium"
                    : "bg-neutral-800 text-neutral-400 hover:text-white"
                }`}
              >
                Around Me
              </button>
            </div>
          }
        />
        <CardContent noPadding>
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-800 mb-4">
                <div className="w-6 h-6 border-2 border-[#FFD600] border-t-transparent rounded-full animate-spin" />
              </div>
              <p className="text-neutral-400">Loading leaderboard...</p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-800">
              {/* Header Row */}
              <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-neutral-800/50 text-xs text-neutral-400 uppercase">
                <div className="col-span-1">Rank</div>
                <div className="col-span-5">Challenger</div>
                <div className="col-span-3 text-right">Return</div>
                <div className="col-span-2 text-right">Days</div>
                <div className="col-span-1 text-center">24h</div>
              </div>

              {/* Entries */}
              {displayedEntries.map((entry, index) => {
                const rankChange = getRankChange();
                return (
                  <motion.div
                    key={entry.anonymousId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`grid grid-cols-12 gap-4 px-6 py-4 items-center transition-colors ${
                      entry.isCurrentUser
                        ? "bg-[#FFD600]/10 border-l-2 border-[#FFD600]"
                        : "hover:bg-neutral-800/30"
                    }`}
                  >
                    {/* Rank */}
                    <div className="col-span-1 flex items-center gap-2">
                      {getRankIcon(entry.rank) || (
                        <span
                          className={`font-bold ${
                            entry.rank <= 3 ? "text-lg" : "text-base"
                          } ${
                            entry.rank === 1
                              ? "text-[#FFD600]"
                              : entry.rank === 2
                                ? "text-neutral-400"
                                : entry.rank === 3
                                  ? "text-amber-600"
                                  : "text-neutral-500"
                          }`}
                        >
                          {entry.rank}
                        </span>
                      )}
                    </div>

                    {/* Challenger ID */}
                    <div className="col-span-5">
                      <span
                        className={`font-medium ${
                          entry.isCurrentUser ? "text-[#FFD600]" : "text-white"
                        }`}
                      >
                        {entry.isCurrentUser ? "You" : entry.anonymousId}
                      </span>
                      {entry.isCurrentUser && (
                        <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[#FFD600]/20 text-[#FFD600]">
                          Your Position
                        </span>
                      )}
                    </div>

                    {/* Return */}
                    <div className="col-span-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {entry.profitLossPercentage >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-[#00C853]" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-[#F44336]" />
                        )}
                        <span
                          className={`font-bold ${
                            entry.profitLossPercentage >= 0
                              ? "text-[#00C853]"
                              : "text-[#F44336]"
                          }`}
                        >
                          {entry.profitLossPercentage >= 0 ? "+" : ""}
                          {entry.profitLossPercentage.toFixed(2)}%
                        </span>
                      </div>
                    </div>

                    {/* Days Active */}
                    <div className="col-span-2 text-right flex items-center justify-end gap-1.5 text-neutral-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{entry.daysActive}d</span>
                    </div>

                    {/* 24h Change */}
                    <div className="col-span-1 flex justify-center">
                      {rankChange.direction === "up" && (
                        <div className="flex items-center text-[#00C853]">
                          <ChevronUp className="w-4 h-4" />
                          <span className="text-xs">{rankChange.value}</span>
                        </div>
                      )}
                      {rankChange.direction === "down" && (
                        <div className="flex items-center text-[#F44336]">
                          <ChevronDown className="w-4 h-4" />
                          <span className="text-xs">{rankChange.value}</span>
                        </div>
                      )}
                      {rankChange.direction === "same" && (
                        <Minus className="w-4 h-4 text-neutral-500" />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Your Stats */}
      {currentUserEntry && (
        <Card
          variant="elevated"
          className="bg-gradient-to-br from-[#FFD600]/10 to-[#2196F3]/10 border-[#FFD600]/20"
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-400 mb-1">Your Ranking</p>
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-white">
                    #{currentUserEntry.rank}
                  </span>
                  <span className="text-neutral-400">of {leaderboard.length}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-neutral-400 mb-1">Your Return</p>
                <span
                  className={`text-2xl font-bold ${
                    currentUserEntry.profitLossPercentage >= 0
                      ? "text-[#00C853]"
                      : "text-[#F44336]"
                  }`}
                >
                  {currentUserEntry.profitLossPercentage >= 0 ? "+" : ""}
                  {currentUserEntry.profitLossPercentage.toFixed(2)}%
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm text-neutral-400 mb-1">Top 10 Requires</p>
                <span className="text-2xl font-bold text-[#FFD600]">
                  +{leaderboard[9]?.profitLossPercentage.toFixed(2) || "0.00"}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Disclaimer */}
      <p className="text-xs text-neutral-500 text-center">
        All data is anonymous and for informational purposes only. Past performance
        does not guarantee future results. Percentages shown are based on initial
        deposit amounts.
      </p>
    </div>
  );
}

export default Leaderboard;
