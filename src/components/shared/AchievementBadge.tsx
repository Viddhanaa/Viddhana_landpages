"use client";

import React, { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  TrendingUp,
  BarChart2,
  PieChart,
  Award,
  Anchor,
  DollarSign,
  Lock,
  Shield,
  Crown,
  Gem,
  Clock,
  CheckSquare,
  Vote,
  FilePlus,
  Users,
  UserPlus,
  Star,
  Copy,
  GraduationCap,
  BookOpen,
  CheckCircle,
  Zap,
  Sparkles,
  Target,
  Diamond,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import {
  Achievement,
  AchievementRarity,
  AchievementCategory,
  UserAchievement,
} from "@/lib/types/social";
import { RARITY_COLORS, CATEGORY_COLORS } from "@/lib/constants/achievements";

export interface AchievementBadgeProps {
  achievement: Achievement;
  userAchievement?: UserAchievement;
  size?: "sm" | "md" | "lg";
  showProgress?: boolean;
  onClick?: () => void;
  className?: string;
}

const sizeConfig = {
  sm: {
    wrapper: "w-14 h-14",
    icon: "w-6 h-6",
    ring: "ring-2",
    text: "text-xs",
  },
  md: {
    wrapper: "w-20 h-20",
    icon: "w-8 h-8",
    ring: "ring-3",
    text: "text-sm",
  },
  lg: {
    wrapper: "w-28 h-28",
    icon: "w-12 h-12",
    ring: "ring-4",
    text: "text-base",
  },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  rocket: Rocket,
  "trending-up": TrendingUp,
  "bar-chart-2": BarChart2,
  "pie-chart": PieChart,
  award: Award,
  anchor: Anchor,
  "dollar-sign": DollarSign,
  lock: Lock,
  shield: Shield,
  crown: Crown,
  gem: Gem,
  diamond: Diamond,
  clock: Clock,
  "check-square": CheckSquare,
  vote: Vote,
  "file-plus": FilePlus,
  users: Users,
  "user-plus": UserPlus,
  star: Star,
  copy: Copy,
  "graduation-cap": GraduationCap,
  "book-open": BookOpen,
  "check-circle": CheckCircle,
  zap: Zap,
  sparkles: Sparkles,
  target: Target,
};

const animationVariants = {
  pulse: {
    animate: { scale: [1, 1.05, 1] },
    transition: { duration: 2, repeat: Infinity },
  },
  shine: {
    animate: { opacity: [0.8, 1, 0.8] },
    transition: { duration: 1.5, repeat: Infinity },
  },
  rotate: {
    animate: { rotate: [0, 5, -5, 0] },
    transition: { duration: 3, repeat: Infinity },
  },
  bounce: {
    animate: { y: [0, -5, 0] },
    transition: { duration: 2, repeat: Infinity },
  },
  none: {},
};

export function AchievementBadge({
  achievement,
  userAchievement,
  size = "md",
  showProgress = true,
  onClick,
  className,
}: AchievementBadgeProps) {
  const config = sizeConfig[size];
  const rarityColors = RARITY_COLORS[achievement.rarity];
  const IconComponent = iconMap[achievement.icon] || Award;
  const isUnlocked = userAchievement?.isCompleted ?? false;
  const isFeatured = userAchievement?.isFeatured ?? false;

  const animation = achievement.glowEffect
    ? animationVariants[achievement.animationType] || animationVariants.none
    : animationVariants.none;

  const progress = useMemo(() => {
    if (!userAchievement || isUnlocked) return 100;
    return (userAchievement.progress / userAchievement.maxProgress) * 100;
  }, [userAchievement, isUnlocked]);

  return (
    <motion.div
      className={cn(
        "relative flex flex-col items-center gap-2 cursor-pointer group",
        className
      )}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Featured Star */}
      {isFeatured && (
        <motion.div
          className="absolute -top-2 -right-2 z-20"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        </motion.div>
      )}

      {/* Badge Container */}
      <motion.div
        className={cn(
          "relative rounded-full flex items-center justify-center",
          config.wrapper,
          config.ring,
          isUnlocked ? "ring-offset-2" : "ring-offset-1",
          "ring-offset-background transition-all duration-300"
        )}
        style={{
          borderColor: isUnlocked ? rarityColors.color : "#6B7280",
        }}
        animate={isUnlocked && achievement.glowEffect ? {
          boxShadow: [
            `0 0 15px ${rarityColors.glow}`,
            `0 0 30px ${rarityColors.glow}`,
            `0 0 15px ${rarityColors.glow}`,
          ],
        } : undefined}
        transition={isUnlocked && achievement.glowEffect ? { duration: 2, repeat: Infinity } : undefined}
      >
        {/* Background Gradient */}
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            isUnlocked
              ? `bg-gradient-to-br ${achievement.gradient}`
              : "bg-gradient-to-br from-gray-600 to-gray-800"
          )}
        />

        {/* Rotating Ring for Legendary */}
        {isUnlocked && achievement.rarity === "legendary" && (
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `conic-gradient(from 0deg, ${rarityColors.color}, transparent, ${rarityColors.color})`,
              opacity: 0.5,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Icon */}
        <div className="relative z-10">
          <IconComponent
            className={cn(
              config.icon,
              isUnlocked ? "text-white" : "text-gray-400",
              "drop-shadow-md"
            )}
          />
        </div>

        {/* Lock Overlay for Locked Achievements */}
        {!isUnlocked && (
          <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center">
            <Lock className="w-5 h-5 text-gray-400" />
          </div>
        )}

        {/* Progress Ring */}
        {showProgress && !isUnlocked && userAchievement && (
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-gray-700"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke={rarityColors.color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 45}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
              animate={{
                strokeDashoffset: 2 * Math.PI * 45 * (1 - progress / 100),
              }}
              transition={{ duration: 0.5 }}
            />
          </svg>
        )}
      </motion.div>

      {/* Name & Points */}
      <div className="text-center">
        <p
          className={cn(
            config.text,
            "font-semibold",
            isUnlocked
              ? "text-neutral-900 dark:text-neutral-100"
              : "text-neutral-500 dark:text-neutral-400"
          )}
        >
          {achievement.name}
        </p>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {achievement.points} pts
        </p>
      </div>

      {/* Hover Tooltip */}
      <AnimatePresence>
        {/* Tooltip shows on group hover via CSS */}
      </AnimatePresence>
    </motion.div>
  );
}

// Achievement Unlock Animation
export interface AchievementUnlockProps {
  achievement: Achievement;
  onComplete?: () => void;
}

export function AchievementUnlock({
  achievement,
  onComplete,
}: AchievementUnlockProps) {
  const rarityColors = RARITY_COLORS[achievement.rarity];
  const IconComponent = iconMap[achievement.icon] || Award;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onComplete}
    >
      <motion.div
        className="relative flex flex-col items-center gap-6 p-8"
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 12, stiffness: 200 }}
      >
        {/* Burst Effect */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{ backgroundColor: rarityColors.color }}
            initial={{ scale: 0, x: 0, y: 0 }}
            animate={{
              scale: [0, 1, 0],
              x: Math.cos((i * 30 * Math.PI) / 180) * 150,
              y: Math.sin((i * 30 * Math.PI) / 180) * 150,
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        ))}

        {/* Badge */}
        <motion.div
          className="relative w-32 h-32 rounded-full flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${rarityColors.color}40, ${rarityColors.color}80)`,
            boxShadow: `0 0 60px ${rarityColors.glow}`,
          }}
          animate={{
            boxShadow: [
              `0 0 30px ${rarityColors.glow}`,
              `0 0 80px ${rarityColors.glow}`,
              `0 0 30px ${rarityColors.glow}`,
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div
            className={`absolute inset-2 rounded-full bg-gradient-to-br ${achievement.gradient}`}
          />
          <IconComponent className="relative z-10 w-16 h-16 text-white drop-shadow-lg" />
        </motion.div>

        {/* Text */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm text-[#9C27B0] font-medium mb-1">
            Achievement Unlocked!
          </p>
          <h2 className="text-2xl font-bold text-white mb-2">
            {achievement.name}
          </h2>
          <p className="text-neutral-400 max-w-xs">{achievement.description}</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <span
              className="px-3 py-1 rounded-full text-sm font-medium"
              style={{
                backgroundColor: `${rarityColors.color}30`,
                color: rarityColors.color,
              }}
            >
              {achievement.rarity.charAt(0).toUpperCase() +
                achievement.rarity.slice(1)}
            </span>
            <span className="text-yellow-400 font-bold">
              +{achievement.points} pts
            </span>
          </div>
        </motion.div>

        <motion.p
          className="text-neutral-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Click anywhere to continue
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

// Level Up Animation
export interface LevelUpAnimationProps {
  previousLevel: string;
  newLevel: string;
  newLevelColor: string;
  onComplete?: () => void;
}

export function LevelUpAnimation({
  previousLevel,
  newLevel,
  newLevelColor,
  onComplete,
}: LevelUpAnimationProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onComplete}
    >
      <motion.div className="relative flex flex-col items-center gap-8">
        {/* Radial Burst */}
        <motion.div
          className="absolute w-64 h-64 rounded-full"
          style={{
            background: `radial-gradient(circle, ${newLevelColor}40 0%, transparent 70%)`,
          }}
          initial={{ scale: 0 }}
          animate={{ scale: [0, 3, 2] }}
          transition={{ duration: 1 }}
        />

        {/* Level Badge */}
        <motion.div
          className="relative"
          initial={{ scale: 0, rotateY: 180 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ type: "spring", damping: 10, stiffness: 100 }}
        >
          <Crown
            className="w-24 h-24"
            style={{ color: newLevelColor }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-lg text-neutral-400 mb-2">
            Level Up!
          </p>
          <div className="flex items-center gap-4 text-2xl font-bold">
            <span className="text-neutral-500">{previousLevel}</span>
            <motion.span
              animate={{ x: [-5, 5, -5] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              →
            </motion.span>
            <span style={{ color: newLevelColor }}>{newLevel}</span>
          </div>
        </motion.div>

        <motion.p
          className="text-neutral-500 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Click anywhere to continue
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default AchievementBadge;
