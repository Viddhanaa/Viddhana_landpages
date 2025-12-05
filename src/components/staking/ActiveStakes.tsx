"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Unlock,
  TrendingUp,
  ExternalLink,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import { StakePosition } from "@/lib/types/staking";

interface ActiveStakesProps {
  stakes: StakePosition[];
  onWithdraw: (stakeId: string) => void;
  onClaim: (stakeId: string) => void;
}

export function ActiveStakes({ stakes, onWithdraw, onClaim }: ActiveStakesProps) {
  const formatNumber = (num: number) => {
    return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getTimeRemaining = (endDate: Date) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end.getTime() - now.getTime();

    if (diff <= 0) return { text: "Unlocked", unlocked: true };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) {
      return { text: `${days}d ${hours}h remaining`, unlocked: false };
    }
    return { text: `${hours}h remaining`, unlocked: false };
  };

  const getStatusColor = (status: StakePosition["status"]) => {
    switch (status) {
      case "active":
        return "bg-[#2196F3]/10 text-[#2196F3] border-[#2196F3]/20";
      case "unlocked":
        return "bg-[#00C853]/10 text-[#00C853] border-[#00C853]/20";
      case "withdrawn":
        return "bg-neutral-100 text-neutral-500 border-neutral-200";
      default:
        return "bg-neutral-100 text-neutral-500 border-neutral-200";
    }
  };

  if (stakes.length === 0) {
    return (
      <Card variant="default" className="w-full">
        <CardContent className="py-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
            No Active Stakes
          </h3>
          <p className="text-neutral-500 dark:text-neutral-400 mb-6">
            Start staking VDH to earn rewards and unlock tier benefits
          </p>
          <Button variant="primary" className="bg-[#2196F3] hover:bg-[#1976D2]">
            Stake Now
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="default" className="w-full overflow-hidden">
      <CardHeader
        title="Active Stakes"
        subtitle={`${stakes.length} active position${stakes.length !== 1 ? "s" : ""}`}
      />
      <CardContent noPadding>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50">
                <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  APY
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Lock Period
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Time Remaining
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Rewards
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {stakes.map((stake, index) => {
                const timeRemaining = getTimeRemaining(stake.endDate);
                const unclaimedRewards = stake.rewardsEarned - stake.claimedRewards;

                return (
                  <motion.tr
                    key={stake.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-neutral-900 dark:text-white">
                          {formatNumber(stake.amount)}
                        </span>
                        <span className="text-sm text-neutral-500">VDH</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-[#2196F3]">
                        {stake.apy.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm">
                        <div className="text-neutral-900 dark:text-white">
                          {stake.lockPeriodDays === 0
                            ? "Flexible"
                            : `${stake.lockPeriodDays} days`}
                        </div>
                        <div className="text-neutral-500 text-xs">
                          {formatDate(stake.startDate)} - {formatDate(stake.endDate)}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {timeRemaining.unlocked ? (
                          <Unlock className="w-4 h-4 text-[#00C853]" />
                        ) : (
                          <Clock className="w-4 h-4 text-[#2196F3]" />
                        )}
                        <span
                          className={cn(
                            "text-sm font-medium",
                            timeRemaining.unlocked
                              ? "text-[#00C853]"
                              : "text-neutral-600 dark:text-neutral-400"
                          )}
                        >
                          {timeRemaining.text}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 text-[#FFD700]" />
                          <span className="font-semibold text-[#FFD700]">
                            {formatNumber(stake.rewardsEarned)} VDH
                          </span>
                        </div>
                        {unclaimedRewards > 0 && (
                          <div className="text-xs text-neutral-500">
                            {formatNumber(unclaimedRewards)} unclaimed
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={cn(
                          "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border",
                          getStatusColor(stake.status)
                        )}
                      >
                        {stake.status.charAt(0).toUpperCase() + stake.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        {unclaimedRewards > 0 && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onClaim(stake.id)}
                            className="text-[#FFD700] border-[#FFD700] hover:bg-[#FFD700]/10"
                          >
                            Claim
                          </Button>
                        )}
                        {(timeRemaining.unlocked || stake.lockPeriodDays === 0) &&
                          stake.status === "active" && (
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={() => onWithdraw(stake.id)}
                              className="bg-[#2196F3] hover:bg-[#1976D2]"
                            >
                              Withdraw
                            </Button>
                          )}
                        <button className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-neutral-400" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

export default ActiveStakes;
