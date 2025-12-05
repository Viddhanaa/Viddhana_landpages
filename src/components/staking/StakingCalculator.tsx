"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Calendar, Target, Coins } from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import {
  LOCK_PERIODS,
  STAKING_TIERS,
  BASE_APY,
  LockPeriod,
  StakingCalculation,
} from "@/lib/types/staking";

interface StakingCalculatorProps {
  currentStake?: number;
}

export function StakingCalculator({ currentStake = 0 }: StakingCalculatorProps) {
  const [stakeAmount, setStakeAmount] = useState<string>("10000");
  const [selectedPeriod, setSelectedPeriod] = useState<LockPeriod>(LOCK_PERIODS[2]);

  const numericAmount = parseFloat(stakeAmount) || 0;
  const totalStake = currentStake + numericAmount;

  const calculation = useMemo<StakingCalculation>(() => {
    const tier = STAKING_TIERS.slice()
      .reverse()
      .find((t) => totalStake >= t.requiredStake);

    const tierBonus = tier?.yieldBonus || 0;
    const lockMultiplier = selectedPeriod.multiplier;
    const effectiveAPY = (BASE_APY + tierBonus) * lockMultiplier;

    const dailyRate = effectiveAPY / 100 / 365;
    const dailyReward = numericAmount * dailyRate;

    return {
      stakeAmount: numericAmount,
      lockPeriodDays: selectedPeriod.days,
      baseAPY: BASE_APY,
      tierBonus,
      lockMultiplier,
      effectiveAPY,
      projectedRewards: {
        daily: dailyReward,
        weekly: dailyReward * 7,
        monthly: dailyReward * 30,
        yearly: numericAmount * effectiveAPY / 100,
        atUnlock: dailyReward * (selectedPeriod.days || 365),
      },
      tierUnlocked: tier?.name || null,
    };
  }, [numericAmount, selectedPeriod, totalStake]);

  const formatNumber = (num: number, decimals = 2) => {
    return num.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  };

  const formatCurrency = (num: number) => {
    // Assuming 1 VDH = $0.15 for display
    const usdValue = num * 0.15;
    return `$${formatNumber(usdValue)}`;
  };

  return (
    <Card variant="elevated" className="w-full">
      <CardHeader
        title="Staking Calculator"
        subtitle="Estimate your potential rewards"
        action={
          <div className="w-10 h-10 rounded-full bg-[#2196F3]/10 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-[#2196F3]" />
          </div>
        }
      />
      <CardContent className="space-y-6">
        {/* Stake Amount Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Stake Amount
          </label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <Coins className="w-5 h-5 text-[#FFD700]" />
            </div>
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="Enter amount"
              min="0"
              step="100"
              className={cn(
                "w-full pl-10 pr-16 py-3 rounded-xl",
                "bg-neutral-50 dark:bg-neutral-800",
                "border-2 border-neutral-200 dark:border-neutral-700",
                "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                "text-lg font-semibold",
                "placeholder:text-neutral-400",
                "transition-all duration-200"
              )}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-neutral-500">
              VDH
            </span>
          </div>
          {/* Quick Amount Buttons */}
          <div className="flex gap-2 flex-wrap">
            {[1000, 10000, 50000, 100000, 250000].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setStakeAmount(amt.toString())}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded-lg transition-colors",
                  numericAmount === amt
                    ? "bg-[#2196F3] text-white"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                )}
              >
                {amt >= 1000 ? `${amt / 1000}K` : amt}
              </button>
            ))}
          </div>
        </div>

        {/* Lock Period Selection */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#2196F3]" />
            Lock Period
          </label>
          <div className="grid grid-cols-5 gap-1">
            {LOCK_PERIODS.map((period) => (
              <button
                key={period.id}
                type="button"
                onClick={() => setSelectedPeriod(period)}
                className={cn(
                  "py-2 px-1 rounded-lg text-xs font-medium transition-all duration-200",
                  selectedPeriod.id === period.id
                    ? "bg-[#2196F3] text-white"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                )}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        {/* APY Breakdown */}
        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 space-y-3">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#2196F3]" />
            APY Breakdown
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Base APY</span>
              <span className="font-medium">{calculation.baseAPY}%</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Tier Bonus</span>
              <span className="font-medium text-[#FFD700]">
                +{calculation.tierBonus}%
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Lock Multiplier</span>
              <span className="font-medium text-[#2196F3]">
                {calculation.lockMultiplier}x
              </span>
            </div>
            <div className="border-t border-neutral-200 dark:border-neutral-700 pt-2 mt-2">
              <div className="flex justify-between">
                <span className="font-medium">Effective APY</span>
                <span className="text-xl font-bold text-[#2196F3]">
                  {calculation.effectiveAPY.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Projected Rewards */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
            <Target className="w-4 h-4 text-[#FFD700]" />
            Projected Rewards
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Daily", value: calculation.projectedRewards.daily },
              { label: "Weekly", value: calculation.projectedRewards.weekly },
              { label: "Monthly", value: calculation.projectedRewards.monthly },
              { label: "Yearly", value: calculation.projectedRewards.yearly },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-lg bg-gradient-to-br from-[#2196F3]/5 to-[#FFD700]/5 border border-[#2196F3]/10"
              >
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </p>
                <p className="text-lg font-bold text-neutral-900 dark:text-white">
                  {formatNumber(item.value)} VDH
                </p>
                <p className="text-xs text-neutral-400">
                  {formatCurrency(item.value)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tier Benefits Unlocked */}
        {calculation.tierUnlocked && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#FFD700]/10 to-[#FFD700]/5 border border-[#FFD700]/20">
            <h4 className="text-sm font-medium text-neutral-900 dark:text-white mb-2">
              Tier Unlocked: {calculation.tierUnlocked}
            </h4>
            <ul className="space-y-1">
              {STAKING_TIERS.find(
                (t) => t.name === calculation.tierUnlocked
              )?.benefits.map((benefit, i) => (
                <li
                  key={i}
                  className="text-sm text-neutral-600 dark:text-neutral-400 flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700]" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        )}

        {selectedPeriod.days > 0 && (
          <div className="p-4 rounded-xl bg-[#2196F3]/5 border border-[#2196F3]/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  At End of Lock Period
                </p>
                <p className="text-2xl font-bold text-[#2196F3]">
                  {formatNumber(calculation.projectedRewards.atUnlock)} VDH
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-neutral-500">
                  ~{formatCurrency(calculation.projectedRewards.atUnlock)}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default StakingCalculator;
