"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Coins, Clock, TrendingUp, Info, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import {
  LOCK_PERIODS,
  STAKING_TIERS,
  BASE_APY,
  LockPeriod,
  StakeTierName,
} from "@/lib/types/staking";

interface StakeFormProps {
  walletBalance: number;
  currentStake: number;
  currentTier: StakeTierName | null;
  onStake: (amount: number, lockPeriodDays: number) => Promise<void>;
}

export function StakeForm({
  walletBalance,
  currentStake,
  currentTier,
  onStake,
}: StakeFormProps) {
  const [amount, setAmount] = useState<string>("");
  const [selectedPeriod, setSelectedPeriod] = useState<LockPeriod>(LOCK_PERIODS[2]); // Default 90 days
  const [isLoading, setIsLoading] = useState(false);
  const [estimatedAPY, setEstimatedAPY] = useState(BASE_APY);
  const [newTier, setNewTier] = useState<StakeTierName | null>(currentTier);

  const numericAmount = parseFloat(amount) || 0;
  const totalAfterStake = currentStake + numericAmount;

  useEffect(() => {
    // Calculate estimated APY based on tier and lock period
    const tier = STAKING_TIERS.slice()
      .reverse()
      .find((t) => totalAfterStake >= t.requiredStake);
    
    const tierBonus = tier?.yieldBonus || 0;
    const lockMultiplier = selectedPeriod.multiplier;
    const calculatedAPY = (BASE_APY + tierBonus) * lockMultiplier;
    
    setEstimatedAPY(calculatedAPY);
    setNewTier(tier?.name || null);
  }, [amount, selectedPeriod, totalAfterStake]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (numericAmount <= 0 || numericAmount > walletBalance) return;

    setIsLoading(true);
    try {
      await onStake(numericAmount, selectedPeriod.days);
      setAmount("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleMaxClick = () => {
    setAmount(walletBalance.toString());
  };

  const handlePercentageClick = (percentage: number) => {
    setAmount((walletBalance * percentage / 100).toFixed(2));
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const projectedRewards = (numericAmount * estimatedAPY / 100 * selectedPeriod.days / 365);

  return (
    <Card variant="elevated" className="w-full">
      <CardHeader
        title="Stake VDH"
        subtitle="Lock your VDH tokens to earn rewards and unlock tier benefits"
      />
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {/* Amount Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Amount to Stake
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Coins className="w-5 h-5 text-[#FFD700]" />
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                max={walletBalance}
                step="0.01"
                className={cn(
                  "w-full pl-10 pr-20 py-3 rounded-xl",
                  "bg-neutral-50 dark:bg-neutral-800",
                  "border-2 border-neutral-200 dark:border-neutral-700",
                  "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                  "text-lg font-semibold",
                  "placeholder:text-neutral-400",
                  "transition-all duration-200"
                )}
              />
              <button
                type="button"
                onClick={handleMaxClick}
                className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 text-sm font-medium text-[#2196F3] hover:bg-[#2196F3]/10 rounded-lg transition-colors"
              >
                MAX
              </button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-neutral-500">
                <Wallet className="w-4 h-4" />
                <span>Balance: {formatNumber(walletBalance)} VDH</span>
              </div>
              <div className="flex gap-2">
                {[25, 50, 75].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => handlePercentageClick(pct)}
                    className="px-2 py-1 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded transition-colors"
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lock Period Selection */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#2196F3]" />
              Lock Period
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {LOCK_PERIODS.map((period) => (
                <motion.button
                  key={period.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPeriod(period)}
                  className={cn(
                    "p-3 rounded-xl border-2 transition-all duration-200",
                    selectedPeriod.id === period.id
                      ? "border-[#2196F3] bg-[#2196F3]/10"
                      : "border-neutral-200 dark:border-neutral-700 hover:border-[#2196F3]/50"
                  )}
                >
                  <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                    {period.label}
                  </div>
                  <div className="text-xs text-[#FFD700] font-medium mt-1">
                    {period.multiplier}x APY
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Estimated Returns */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#2196F3]/10 to-[#FFD700]/10 border border-[#2196F3]/20">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-5 h-5 text-[#2196F3]" />
              <span className="font-medium text-neutral-900 dark:text-white">
                Estimated Returns
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Effective APY
                </p>
                <p className="text-2xl font-bold text-[#2196F3]">
                  {estimatedAPY.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  Projected Rewards
                </p>
                <p className="text-2xl font-bold text-[#FFD700]">
                  {formatNumber(projectedRewards)} VDH
                </p>
              </div>
            </div>
            {newTier && newTier !== currentTier && (
              <div className="mt-3 pt-3 border-t border-[#2196F3]/20">
                <div className="flex items-center gap-2 text-sm">
                  <Info className="w-4 h-4 text-[#00C853]" />
                  <span className="text-[#00C853] font-medium">
                    You&apos;ll unlock {newTier} tier with this stake!
                  </span>
                </div>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter align="between">
          <div className="text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
            <Info className="w-4 h-4" />
            <span>
              {selectedPeriod.days > 0
                ? `Locked for ${selectedPeriod.days} days`
                : "Withdraw anytime"}
            </span>
          </div>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isLoading}
            loadingText="Staking..."
            disabled={numericAmount <= 0 || numericAmount > walletBalance}
            className="bg-[#2196F3] hover:bg-[#1976D2]"
          >
            Stake VDH
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default StakeForm;
