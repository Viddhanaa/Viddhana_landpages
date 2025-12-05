"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/components/ui/utils";

export interface StatItem {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBgColor?: string;
}

export interface StatsGridProps {
  stats: StatItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function StatsGrid({ stats, columns = 4, className }: StatsGridProps) {
  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={cn("grid gap-4", gridCols[columns], className)}>
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-neutral-700 dark:bg-neutral-800"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-bold text-neutral-900 dark:text-white">
                {typeof stat.value === "number"
                  ? stat.value.toLocaleString()
                  : stat.value}
              </p>
              {stat.change !== undefined && (
                <div className="mt-1 flex items-center gap-1">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      stat.change >= 0
                        ? "text-[#00C853]"
                        : "text-[#F44336]"
                    )}
                  >
                    {stat.change >= 0 ? "+" : ""}
                    {stat.change.toFixed(2)}%
                  </span>
                  {stat.changeLabel && (
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      {stat.changeLabel}
                    </span>
                  )}
                </div>
              )}
            </div>
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg",
                stat.iconBgColor || "bg-[#00C853]/10"
              )}
            >
              <stat.icon
                className={cn(
                  "h-5 w-5",
                  stat.iconColor || "text-[#00C853]"
                )}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default StatsGrid;
