"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Crown,
  Gem,
  Diamond,
  Check,
  Lock,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { STAKING_TIERS, StakeTier, StakeTierName } from "@/lib/types/staking";

interface StakingTiersProps {
  currentTier: StakeTierName | null;
  currentStake: number;
  onSelectTier?: (tier: StakeTier) => void;
}

const tierIcons: Record<string, React.ReactNode> = {
  shield: <Shield className="w-8 h-8" />,
  crown: <Crown className="w-8 h-8" />,
  gem: <Gem className="w-8 h-8" />,
  diamond: <Diamond className="w-8 h-8" />,
};

export function StakingTiers({
  currentTier,
  currentStake,
  onSelectTier,
}: StakingTiersProps) {
  const currentTierIndex = currentTier
    ? STAKING_TIERS.findIndex((t) => t.name === currentTier)
    : -1;

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
          Staking Tiers
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400">
          Stake more VDH to unlock exclusive benefits and higher yields
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {STAKING_TIERS.map((tier, index) => {
          const isCurrentTier = tier.name === currentTier;
          const isUnlocked = currentStake >= tier.requiredStake;
          const isNextTier = index === currentTierIndex + 1;
          const stakeNeeded = tier.requiredStake - currentStake;

          return (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => onSelectTier?.(tier)}
              className={cn(
                "relative rounded-2xl p-6 cursor-pointer transition-all duration-300",
                "border-2",
                isCurrentTier
                  ? "border-[#2196F3] bg-[#2196F3]/10 shadow-lg shadow-[#2196F3]/20"
                  : isUnlocked
                  ? "border-[#FFD700]/50 bg-[#FFD700]/5"
                  : "border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900",
                !isUnlocked && "opacity-75"
              )}
            >
              {isCurrentTier && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#2196F3] text-white text-xs font-bold px-3 py-1 rounded-full">
                    Current Tier
                  </span>
                </div>
              )}

              <div className="flex flex-col items-center text-center">
                <div
                  className={cn(
                    "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                    isUnlocked
                      ? "bg-gradient-to-br from-[#FFD700]/20 to-[#FFD700]/5"
                      : "bg-neutral-100 dark:bg-neutral-800"
                  )}
                  style={{ color: isUnlocked ? tier.color : "#9CA3AF" }}
                >
                  {tierIcons[tier.icon] || tierIcons.shield}
                </div>

                <h3
                  className="text-lg font-bold mb-1"
                  style={{ color: isUnlocked ? tier.color : undefined }}
                >
                  {tier.name}
                </h3>

                <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">
                  {formatNumber(tier.requiredStake)} VDH
                </p>

                <div className="space-y-2 w-full mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600 dark:text-neutral-400">
                      Fee Discount
                    </span>
                    <span className="font-semibold text-[#2196F3]">
                      {tier.feeDiscount}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600 dark:text-neutral-400">
                      Yield Bonus
                    </span>
                    <span className="font-semibold text-[#FFD700]">
                      +{tier.yieldBonus}%
                    </span>
                  </div>
                </div>

                <div className="w-full border-t border-neutral-200 dark:border-neutral-700 pt-4">
                  <ul className="space-y-2">
                    {tier.benefits.slice(2).map((benefit, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400"
                      >
                        <Check
                          className={cn(
                            "w-3 h-3 flex-shrink-0",
                            isUnlocked ? "text-[#00C853]" : "text-neutral-400"
                          )}
                        />
                        <span className="text-left">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {!isUnlocked && (
                  <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700 w-full">
                    <div className="flex items-center justify-center gap-2 text-xs text-neutral-500">
                      <Lock className="w-3 h-3" />
                      <span>Stake {formatNumber(stakeNeeded)} more VDH</span>
                    </div>
                  </div>
                )}

                {isNextTier && (
                  <motion.div
                    className="mt-4 flex items-center gap-2 text-sm font-medium text-[#2196F3]"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <span>Next tier</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {currentTier && (
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-[#2196F3]/10 to-[#FFD700]/10 border border-[#2196F3]/20">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-neutral-900 dark:text-white">
                Your Current Benefits
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                As a {currentTier} tier member, you enjoy exclusive perks
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-neutral-500">Fee Discount</p>
                <p className="text-xl font-bold text-[#2196F3]">
                  {STAKING_TIERS[currentTierIndex]?.feeDiscount}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-neutral-500">Yield Bonus</p>
                <p className="text-xl font-bold text-[#FFD700]">
                  +{STAKING_TIERS[currentTierIndex]?.yieldBonus}%
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StakingTiers;
