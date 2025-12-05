"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  DollarSign,
  TrendingUp,
  Target,
  Shield,
  ArrowUpRight,
  Lock,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CommunityDAO, DAOType } from "@/lib/types/social";

export interface DAOCardProps {
  dao: CommunityDAO;
  onJoin?: (daoId: string) => void;
  onView?: (daoId: string) => void;
  isCompact?: boolean;
  className?: string;
}

const daoTypeLabels: Record<DAOType, string> = {
  "investment-club": "Investment Club",
  "yield-farming": "Yield Farming",
  "venture-capital": "Venture Capital",
  "social-trading": "Social Trading",
  charity: "Charity",
  general: "General",
};

const daoTypeColors: Record<DAOType, string> = {
  "investment-club": "bg-[#00C853]/10 text-[#00C853]",
  "yield-farming": "bg-[#FFD700]/10 text-[#B8860B]",
  "venture-capital": "bg-[#9C27B0]/10 text-[#9C27B0]",
  "social-trading": "bg-[#2196F3]/10 text-[#2196F3]",
  charity: "bg-[#E91E63]/10 text-[#E91E63]",
  general: "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400",
};

export function DAOCard({
  dao,
  onJoin,
  onView,
  isCompact = false,
  className,
}: DAOCardProps) {
  const isPositiveReturn = dao.totalReturns >= 0;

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
        onClick={() => onView?.(dao.id)}
      >
        {/* Avatar */}
        <img
          src={dao.avatar}
          alt={dao.name}
          className="w-10 h-10 rounded-lg object-cover"
        />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-medium text-neutral-900 dark:text-neutral-100 truncate">
            {dao.name}
          </p>
          <p className="text-xs text-neutral-500">
            {dao.memberCount} members
          </p>
        </div>

        {/* Pool Value */}
        <div className="text-right">
          <p className="font-bold text-neutral-900 dark:text-neutral-100">
            ${formatValue(dao.poolValue)}
          </p>
          <p className="text-xs text-neutral-500">Pool</p>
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
      {/* Cover Image */}
      <div className="relative h-24">
        {dao.coverImage ? (
          <img
            src={dao.coverImage}
            alt={dao.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-[#9C27B0]/30 to-[#00C853]/30" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        
        {/* Type Badge */}
        <div className="absolute top-3 right-3">
          <Badge className={daoTypeColors[dao.type]} size="sm">
            {daoTypeLabels[dao.type]}
          </Badge>
        </div>

        {/* Status Badge */}
        {!dao.isOpen && (
          <div className="absolute top-3 left-3">
            <Badge variant="neutral" size="sm">
              <Lock className="w-3 h-3 mr-1" />
              Private
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="-mt-8 relative">
        {/* Avatar */}
        <div className="flex items-end gap-3 mb-3">
          <img
            src={dao.avatar}
            alt={dao.name}
            className="w-16 h-16 rounded-xl object-cover border-4 border-white dark:border-neutral-900 shadow-lg"
          />
          <div className="flex-1 pb-2">
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100 line-clamp-1">
              {dao.name}
            </h3>
            <p className="text-sm text-neutral-500 line-clamp-1">
              {dao.mission}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 mb-4">
          {dao.description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <StatItem
            icon={Users}
            label="Members"
            value={dao.memberCount.toString()}
            subValue={`/ ${dao.maxMembers}`}
          />
          <StatItem
            icon={DollarSign}
            label="Pool Value"
            value={`$${formatValue(dao.poolValue)}`}
          />
          <StatItem
            icon={TrendingUp}
            label="Total Returns"
            value={`${isPositiveReturn ? "+" : ""}${dao.totalReturns.toFixed(1)}%`}
            valueColor={isPositiveReturn ? "text-[#00C853]" : "text-[#F44336]"}
          />
          <StatItem
            icon={Target}
            label="Target Return"
            value={`${dao.investmentStrategy.targetReturn}%`}
          />
        </div>

        {/* Investment Strategy Preview */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge
            variant={
              dao.investmentStrategy.riskLevel === "conservative"
                ? "success"
                : dao.investmentStrategy.riskLevel === "moderate"
                ? "warning"
                : "error"
            }
            size="sm"
          >
            <Shield className="w-3 h-3 mr-1" />
            {dao.investmentStrategy.riskLevel.charAt(0).toUpperCase() +
              dao.investmentStrategy.riskLevel.slice(1)}
          </Badge>
          {dao.investmentStrategy.focus.slice(0, 2).map((focus) => (
            <Badge key={focus} variant="neutral" size="sm">
              {focus}
            </Badge>
          ))}
        </div>

        {/* Minimum Contribution */}
        <div className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 mb-4">
          <span className="text-sm text-neutral-500">Min. Contribution</span>
          <span className="font-bold text-neutral-900 dark:text-neutral-100">
            ${dao.minContribution.toLocaleString()}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          {dao.isMember ? (
            <Button
              variant="outline"
              size="sm"
              fullWidth
              onClick={() => onView?.(dao.id)}
              leftIcon={<ArrowUpRight className="w-4 h-4" />}
            >
              View DAO
            </Button>
          ) : (
            <>
              {dao.isOpen && (
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  onClick={() => onJoin?.(dao.id)}
                  className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
                >
                  Join DAO
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                fullWidth={!dao.isOpen}
                onClick={() => onView?.(dao.id)}
              >
                Details
              </Button>
            </>
          )}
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
  subValue?: string;
  valueColor?: string;
}

function StatItem({ icon: Icon, label, value, subValue, valueColor }: StatItemProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-lg bg-[#9C27B0]/10 flex items-center justify-center">
        <Icon className="w-4 h-4 text-[#9C27B0]" />
      </div>
      <div>
        <p className="text-xs text-neutral-500">{label}</p>
        <p className={cn("font-bold text-sm", valueColor || "text-neutral-900 dark:text-neutral-100")}>
          {value}
          {subValue && <span className="text-neutral-400 font-normal">{subValue}</span>}
        </p>
      </div>
    </div>
  );
}

function formatValue(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`;
  }
  return value.toLocaleString();
}

export default DAOCard;
