"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Vote,
  MessageSquare,
  UserPlus,
  Award,
  Users,
  Plus,
  Lock,
  Unlock,
  Copy,
  FileText,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActivityItem, ActivityType } from "@/lib/types/social";

export interface ActivityFeedProps {
  activities: ActivityItem[];
  showHeader?: boolean;
  maxItems?: number;
  emptyMessage?: string;
  onActivityClick?: (activity: ActivityItem) => void;
  className?: string;
}

const activityIcons: Record<ActivityType, React.ComponentType<{ className?: string }>> = {
  trade: TrendingUp,
  vote: Vote,
  post: MessageSquare,
  follow: UserPlus,
  achievement: Award,
  "dao-join": Users,
  "dao-create": Plus,
  stake: Lock,
  unstake: Unlock,
  "copy-trade": Copy,
  proposal: FileText,
  "level-up": Sparkles,
};

const activityColors: Record<ActivityType, { bg: string; text: string; icon: string }> = {
  trade: { bg: "bg-[#00C853]/10", text: "text-[#00C853]", icon: "text-[#00C853]" },
  vote: { bg: "bg-[#9C27B0]/10", text: "text-[#9C27B0]", icon: "text-[#9C27B0]" },
  post: { bg: "bg-[#2196F3]/10", text: "text-[#2196F3]", icon: "text-[#2196F3]" },
  follow: { bg: "bg-[#9C27B0]/10", text: "text-[#9C27B0]", icon: "text-[#9C27B0]" },
  achievement: { bg: "bg-[#FFD700]/10", text: "text-[#B8860B]", icon: "text-[#FFD700]" },
  "dao-join": { bg: "bg-[#9C27B0]/10", text: "text-[#9C27B0]", icon: "text-[#9C27B0]" },
  "dao-create": { bg: "bg-[#9C27B0]/10", text: "text-[#9C27B0]", icon: "text-[#9C27B0]" },
  stake: { bg: "bg-[#FFD700]/10", text: "text-[#B8860B]", icon: "text-[#FFD700]" },
  unstake: { bg: "bg-neutral-100 dark:bg-neutral-800", text: "text-neutral-600", icon: "text-neutral-500" },
  "copy-trade": { bg: "bg-[#9C27B0]/10", text: "text-[#9C27B0]", icon: "text-[#9C27B0]" },
  proposal: { bg: "bg-[#2196F3]/10", text: "text-[#2196F3]", icon: "text-[#2196F3]" },
  "level-up": { bg: "bg-gradient-to-r from-[#9C27B0]/10 to-[#FFD700]/10", text: "text-[#9C27B0]", icon: "text-[#FFD700]" },
};

export function ActivityFeed({
  activities,
  showHeader = true,
  maxItems,
  emptyMessage = "No activity yet",
  onActivityClick,
  className,
}: ActivityFeedProps) {
  const displayActivities = maxItems ? activities.slice(0, maxItems) : activities;

  return (
    <Card variant="default" className={className}>
      {showHeader && (
        <CardHeader
          title="Activity"
          subtitle="Recent actions and updates"
        />
      )}

      <CardContent noPadding={!showHeader}>
        {displayActivities.length > 0 ? (
          <div className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {displayActivities.map((activity, index) => (
              <ActivityItemRow
                key={activity.id}
                activity={activity}
                onClick={() => onActivityClick?.(activity)}
                index={index}
              />
            ))}
          </div>
        ) : (
          <EmptyState message={emptyMessage} />
        )}
      </CardContent>
    </Card>
  );
}

interface ActivityItemRowProps {
  activity: ActivityItem;
  onClick?: () => void;
  index: number;
}

function ActivityItemRow({ activity, onClick, index }: ActivityItemRowProps) {
  const Icon = activityIcons[activity.type] || TrendingUp;
  const colors = activityColors[activity.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={cn(
        "flex items-start gap-3 p-4",
        "hover:bg-neutral-50 dark:hover:bg-neutral-800/50",
        "transition-colors duration-200 cursor-pointer group"
      )}
      onClick={onClick}
    >
      {/* Icon */}
      <div
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
          colors.bg
        )}
      >
        <Icon className={cn("w-5 h-5", colors.icon)} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              {activity.title}
            </p>
            <p className="text-sm text-neutral-500 line-clamp-2">
              {activity.description}
            </p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
        </div>

        {/* Metadata */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs text-neutral-400">
            {formatTimestamp(activity.timestamp)}
          </span>
          {!activity.isPublic && (
            <Badge variant="neutral" size="sm">
              Private
            </Badge>
          )}
          {renderActivityMeta(activity)}
        </div>
      </div>
    </motion.div>
  );
}

function renderActivityMeta(activity: ActivityItem): React.ReactNode {
  const meta = activity.metadata;

  switch (activity.type) {
    case "trade":
      const pnl = meta.pnl as number | undefined;
      if (pnl !== undefined) {
        return (
          <Badge
            variant={pnl >= 0 ? "success" : "error"}
            size="sm"
          >
            {pnl >= 0 ? "+" : ""}{pnl.toFixed(2)}%
          </Badge>
        );
      }
      return null;

    case "stake":
      const amount = meta.amount as number | undefined;
      if (amount) {
        return (
          <Badge variant="warning" size="sm">
            {amount.toLocaleString()} VDH
          </Badge>
        );
      }
      return null;

    case "achievement":
      const points = meta.points as number | undefined;
      if (points) {
        return (
          <Badge variant="wealth" size="sm">
            +{points} pts
          </Badge>
        );
      }
      return null;

    case "level-up":
      const newLevel = meta.newLevel as string | undefined;
      if (newLevel) {
        return (
          <Badge variant="wealth" size="sm">
            <Sparkles className="w-3 h-3 mr-1" />
            {newLevel}
          </Badge>
        );
      }
      return null;

    default:
      return null;
  }
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-12 px-4">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
        <MessageSquare className="w-8 h-8 text-neutral-400" />
      </div>
      <p className="text-neutral-500">{message}</p>
    </div>
  );
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// Compact Activity Feed for Profile Sidebar
export interface CompactActivityFeedProps {
  activities: ActivityItem[];
  limit?: number;
  onViewAll?: () => void;
}

export function CompactActivityFeed({
  activities,
  limit = 5,
  onViewAll,
}: CompactActivityFeedProps) {
  const displayActivities = activities.slice(0, limit);

  return (
    <div className="space-y-2">
      {displayActivities.map((activity) => {
        const Icon = activityIcons[activity.type];
        const colors = activityColors[activity.type];

        return (
          <div
            key={activity.id}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <div
              className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0",
                colors.bg
              )}
            >
              <Icon className={cn("w-3 h-3", colors.icon)} />
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate flex-1">
              {activity.title}
            </p>
            <span className="text-xs text-neutral-400 flex-shrink-0">
              {formatTimestamp(activity.timestamp)}
            </span>
          </div>
        );
      })}

      {activities.length > limit && onViewAll && (
        <button
          onClick={onViewAll}
          className="w-full text-center text-sm text-[#9C27B0] hover:text-[#7B1FA2] py-2 transition-colors"
        >
          View all activity →
        </button>
      )}
    </div>
  );
}

export default ActivityFeed;
