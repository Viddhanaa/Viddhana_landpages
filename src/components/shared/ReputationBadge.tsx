"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown,
  Star,
  Shield,
  Award,
  Trophy,
  Sparkles,
  Info,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import {
  ReputationLevel,
  BadgeTier,
  REPUTATION_LEVELS,
  BADGE_TIERS,
  getReputationLevel,
  getBadgeTier,
  formatReputation,
} from "@/lib/types/social";

export interface ReputationBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg" | "xl";
  showLevel?: boolean;
  showScore?: boolean;
  showTooltip?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeConfig = {
  sm: {
    badge: "w-8 h-8",
    icon: "w-4 h-4",
    text: "text-xs",
    ring: "ring-2",
  },
  md: {
    badge: "w-12 h-12",
    icon: "w-6 h-6",
    text: "text-sm",
    ring: "ring-2",
  },
  lg: {
    badge: "w-16 h-16",
    icon: "w-8 h-8",
    text: "text-base",
    ring: "ring-3",
  },
  xl: {
    badge: "w-24 h-24",
    icon: "w-12 h-12",
    text: "text-lg",
    ring: "ring-4",
  },
};

const levelIcons: Record<ReputationLevel, React.ComponentType<{ className?: string }>> = {
  [ReputationLevel.Novice]: Shield,
  [ReputationLevel.Contributor]: Star,
  [ReputationLevel.Expert]: Award,
  [ReputationLevel.Master]: Crown,
  [ReputationLevel.Legend]: Trophy,
};

export function ReputationBadge({
  score,
  size = "md",
  showLevel = true,
  showScore = true,
  showTooltip = true,
  animated = true,
  className,
}: ReputationBadgeProps) {
  const [isHovered, setIsHovered] = useState(false);

  const levelConfig = useMemo(() => getReputationLevel(score), [score]);
  const badgeTierConfig = useMemo(() => getBadgeTier(score), [score]);
  const IconComponent = levelIcons[levelConfig.level];
  const config = sizeConfig[size];

  return (
    <div
      className={cn("relative inline-flex items-center gap-2", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      <motion.div
        className={cn(
          "relative flex items-center justify-center rounded-full",
          config.badge,
          config.ring,
          "ring-offset-2 ring-offset-background"
        )}
        style={{
          background: `linear-gradient(135deg, ${levelConfig.color}20, ${levelConfig.color}40)`,
          borderColor: levelConfig.color,
        }}
        animate={
          animated
            ? {
                boxShadow: isHovered
                  ? [
                      `0 0 20px ${levelConfig.glowColor}`,
                      `0 0 40px ${levelConfig.glowColor}`,
                      `0 0 20px ${levelConfig.glowColor}`,
                    ]
                  : `0 0 15px ${levelConfig.glowColor}`,
              }
            : undefined
        }
        transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
      >
        {/* Animated Ring */}
        {animated && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, ${levelConfig.color}, transparent, ${levelConfig.color})`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Inner Circle */}
        <div
          className={cn(
            "absolute inset-1 rounded-full flex items-center justify-center",
            `bg-gradient-to-br ${levelConfig.badgeColor}`
          )}
        >
          <IconComponent
            className={cn(config.icon, "text-white drop-shadow-lg")}
          />
        </div>

        {/* Sparkle Effect */}
        {animated && levelConfig.level === ReputationLevel.Legend && (
          <motion.div
            className="absolute -top-1 -right-1"
            animate={{ scale: [1, 1.2, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </motion.div>
        )}
      </motion.div>

      {/* Level & Score */}
      {(showLevel || showScore) && (
        <div className="flex flex-col">
          {showLevel && (
            <span
              className={cn(config.text, "font-semibold")}
              style={{ color: levelConfig.color }}
            >
              {levelConfig.level}
            </span>
          )}
          {showScore && (
            <span className="text-neutral-500 dark:text-neutral-400 text-xs">
              {formatReputation(score)} pts
            </span>
          )}
        </div>
      )}

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className={cn(
              "absolute z-50 left-1/2 -translate-x-1/2 top-full mt-2",
              "bg-neutral-900 dark:bg-neutral-800 rounded-lg shadow-xl",
              "p-4 min-w-[200px] border border-neutral-700"
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center",
                  `bg-gradient-to-br ${levelConfig.badgeColor}`
                )}
              >
                <IconComponent className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-white">{levelConfig.level}</p>
                <p className="text-xs text-neutral-400">{badgeTierConfig.tier} Badge</p>
              </div>
            </div>

            <p className="text-sm text-neutral-300 mb-3">
              {levelConfig.description}
            </p>

            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-400">Reputation Score</span>
              <span className="font-bold text-white">{score.toLocaleString()}</span>
            </div>

            {/* Progress to Next Level */}
            {levelConfig.maxScore !== Infinity && (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-neutral-400 mb-1">
                  <span>Progress to next level</span>
                  <span>
                    {score}/{levelConfig.maxScore + 1}
                  </span>
                </div>
                <div className="h-1.5 bg-neutral-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: levelConfig.color }}
                    initial={{ width: 0 }}
                    animate={{
                      width: `${
                        ((score - levelConfig.minScore) /
                          (levelConfig.maxScore - levelConfig.minScore + 1)) *
                        100
                      }%`,
                    }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}

            {/* Tooltip Arrow */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 
              border-l-8 border-r-8 border-b-8 
              border-l-transparent border-r-transparent border-b-neutral-900
              dark:border-b-neutral-800"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Standalone Badge Tier Display
export interface BadgeTierDisplayProps {
  tier: BadgeTier;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

export function BadgeTierDisplay({
  tier,
  size = "md",
  animated = true,
  className,
}: BadgeTierDisplayProps) {
  const tierConfig = BADGE_TIERS.find((t) => t.tier === tier) || BADGE_TIERS[0];
  const config = sizeConfig[size];

  return (
    <motion.div
      className={cn(
        "relative flex items-center justify-center rounded-full",
        config.badge,
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${tierConfig.color}30, ${tierConfig.color}60)`,
        boxShadow: animated ? `0 0 20px ${tierConfig.glowColor}` : undefined,
      }}
      animate={
        animated
          ? {
              boxShadow: [
                `0 0 10px ${tierConfig.glowColor}`,
                `0 0 25px ${tierConfig.glowColor}`,
                `0 0 10px ${tierConfig.glowColor}`,
              ],
            }
          : undefined
      }
      transition={{ duration: 2, repeat: Infinity }}
    >
      <div
        className={cn(
          "absolute inset-1 rounded-full",
          `bg-gradient-to-br ${tierConfig.gradient}`
        )}
      />
      <span
        className={cn(
          "relative z-10 font-bold text-white drop-shadow-md",
          config.text
        )}
      >
        {tier.charAt(0)}
      </span>
    </motion.div>
  );
}

export default ReputationBadge;
