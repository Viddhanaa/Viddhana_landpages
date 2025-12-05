"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Coins,
  TrendingUp,
  Gift,
  Award,
  Wallet,
  ArrowUpRight,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { StakingTiers } from "@/components/staking/StakingTiers";
import { StakeForm } from "@/components/staking/StakeForm";
import { StakingCalculator } from "@/components/staking/StakingCalculator";
import { ActiveStakes } from "@/components/staking/ActiveStakes";
import { cn } from "@/components/ui/utils";
import {
  StakingStats,
  StakePosition,
  StakeTierName,
  STAKING_TIERS,
} from "@/lib/types/staking";

// Mock data - replace with actual data fetching
const mockStats: StakingStats = {
  totalStaked: 125000000,
  totalStakedUSD: 18750000,
  yourStake: 75000,
  yourStakeUSD: 11250,
  rewardsEarned: 2345.67,
  rewardsEarnedUSD: 351.85,
  currentAPY: 12.5,
  currentTier: "Gold",
  nextTier: "Platinum",
  stakeToNextTier: 175000,
};

const mockStakes: StakePosition[] = [
  {
    id: "1",
    amount: 50000,
    lockPeriodDays: 180,
    startDate: new Date("2024-06-01"),
    endDate: new Date("2024-12-01"),
    apy: 14.0,
    rewardsEarned: 1823.45,
    claimedRewards: 500,
    status: "active",
  },
  {
    id: "2",
    amount: 25000,
    lockPeriodDays: 90,
    startDate: new Date("2024-08-15"),
    endDate: new Date("2024-11-13"),
    apy: 12.0,
    rewardsEarned: 522.22,
    claimedRewards: 0,
    status: "active",
  },
];

export default function StakingPage() {
  const [stats] = useState<StakingStats>(mockStats);
  const [stakes, setStakes] = useState<StakePosition[]>(mockStakes);
  const [isClaimingAll, setIsClaimingAll] = useState(false);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const formatCurrency = (num: number) => {
    return `$${formatNumber(num)}`;
  };

  const handleStake = async (amount: number, lockPeriodDays: number) => {
    // Implement staking logic
    console.log("Staking", amount, "VDH for", lockPeriodDays, "days");
    await new Promise((r) => setTimeout(r, 2000));
  };

  const handleWithdraw = (stakeId: string) => {
    // Implement withdraw logic
    console.log("Withdrawing stake", stakeId);
  };

  const handleClaim = (stakeId: string) => {
    // Implement claim logic
    console.log("Claiming rewards for stake", stakeId);
  };

  const handleClaimAll = async () => {
    setIsClaimingAll(true);
    // Implement claim all logic
    await new Promise((r) => setTimeout(r, 2000));
    setIsClaimingAll(false);
  };

  const totalUnclaimedRewards = stakes.reduce(
    (sum, stake) => sum + (stake.rewardsEarned - stake.claimedRewards),
    0
  );

  const statCards = [
    {
      title: "Total Staked",
      value: formatNumber(stats.totalStaked),
      subValue: formatCurrency(stats.totalStakedUSD),
      icon: Coins,
      color: "#2196F3",
    },
    {
      title: "Your Stake",
      value: formatNumber(stats.yourStake),
      subValue: formatCurrency(stats.yourStakeUSD),
      icon: Wallet,
      color: "#FFD700",
    },
    {
      title: "Rewards Earned",
      value: formatNumber(stats.rewardsEarned),
      subValue: formatCurrency(stats.rewardsEarnedUSD),
      icon: Gift,
      color: "#00C853",
    },
    {
      title: "Current APY",
      value: `${stats.currentAPY}%`,
      subValue: `${stats.currentTier || "No"} Tier`,
      icon: TrendingUp,
      color: "#9C27B0",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2196F3] to-[#1976D2] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">VDH Staking</h1>
              <p className="text-blue-100">
                Stake your VDH tokens to earn rewards and unlock exclusive benefits
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-blue-200">Your Tier</p>
                <p className="text-xl font-bold flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#FFD700]" />
                  {stats.currentTier || "None"}
                </p>
              </div>
              {stats.nextTier && (
                <div className="text-right border-l border-blue-400/30 pl-4">
                  <p className="text-sm text-blue-200">Next Tier</p>
                  <p className="text-sm">
                    {formatNumber(stats.stakeToNextTier)} VDH to {stats.nextTier}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 -mt-16">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="elevated" className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                        {stat.value}
                      </p>
                      <p className="text-sm text-neutral-500">{stat.subValue}</p>
                    </div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon
                        className="w-6 h-6"
                        style={{ color: stat.color }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Claim All Rewards Banner */}
        {totalUnclaimedRewards > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8"
          >
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#FFD700]/20 to-[#FFD700]/10 border border-[#FFD700]/30 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#FFD700]/20 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-[#FFD700]" />
                </div>
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    You have unclaimed rewards!
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {formatNumber(totalUnclaimedRewards)} VDH available to claim
                  </p>
                </div>
              </div>
              <Button
                variant="primary"
                onClick={handleClaimAll}
                isLoading={isClaimingAll}
                loadingText="Claiming..."
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
                className="bg-[#FFD700] hover:bg-[#FFC000] text-neutral-900"
              >
                Claim All Rewards
              </Button>
            </div>
          </motion.div>
        )}

        {/* Staking Tiers */}
        <div className="mb-8">
          <StakingTiers
            currentTier={stats.currentTier}
            currentStake={stats.yourStake}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Stake Form */}
          <div className="lg:col-span-2">
            <StakeForm
              walletBalance={50000}
              currentStake={stats.yourStake}
              currentTier={stats.currentTier}
              onStake={handleStake}
            />
          </div>

          {/* Calculator */}
          <div>
            <StakingCalculator currentStake={stats.yourStake} />
          </div>
        </div>

        {/* Active Stakes */}
        <div className="mb-8">
          <ActiveStakes
            stakes={stakes}
            onWithdraw={handleWithdraw}
            onClaim={handleClaim}
          />
        </div>

        {/* Info Section */}
        <Card variant="outlined" className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#2196F3]/10 flex items-center justify-center flex-shrink-0">
                <Info className="w-5 h-5 text-[#2196F3]" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                  How Staking Works
                </h3>
                <div className="grid md:grid-cols-3 gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white mb-1">
                      1. Stake VDH
                    </p>
                    <p>
                      Lock your VDH tokens for a chosen period to earn rewards and
                      unlock tier benefits.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white mb-1">
                      2. Earn Rewards
                    </p>
                    <p>
                      Receive staking rewards based on your stake amount, lock
                      period, and tier bonuses.
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-white mb-1">
                      3. Unlock Benefits
                    </p>
                    <p>
                      Higher tiers unlock fee discounts, governance rights, and
                      exclusive platform features.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
