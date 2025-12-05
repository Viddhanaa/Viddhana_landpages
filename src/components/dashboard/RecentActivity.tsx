"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Coins,
  Building2,
  Zap,
} from "lucide-react";
import { cn } from "@/components/ui/utils";

export type TransactionType = "deposit" | "withdraw" | "swap" | "stake" | "invest" | "yield";

export interface Transaction {
  id: string;
  type: TransactionType;
  title: string;
  description: string;
  amount: number;
  asset: string;
  timestamp: Date;
  status: "completed" | "pending" | "failed";
}

export interface RecentActivityProps {
  transactions: Transaction[];
  maxItems?: number;
  className?: string;
  onViewAll?: () => void;
}

const transactionIcons: Record<TransactionType, typeof ArrowUpRight> = {
  deposit: ArrowDownLeft,
  withdraw: ArrowUpRight,
  swap: RefreshCw,
  stake: Coins,
  invest: Building2,
  yield: Zap,
};

const transactionColors: Record<TransactionType, string> = {
  deposit: "text-[#00C853] bg-[#00C853]/10",
  withdraw: "text-[#F44336] bg-[#F44336]/10",
  swap: "text-[#2196F3] bg-[#2196F3]/10",
  stake: "text-[#9C27B0] bg-[#9C27B0]/10",
  invest: "text-[#FFD700] bg-[#FFD700]/10",
  yield: "text-[#00C853] bg-[#00C853]/10",
};

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}

export function RecentActivity({
  transactions,
  maxItems = 5,
  className,
  onViewAll,
}: RecentActivityProps) {
  const displayedTransactions = transactions.slice(0, maxItems);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-700 dark:bg-neutral-800",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
          Recent Activity
        </h3>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-sm font-medium text-[#00C853] hover:text-[#00A843] transition-colors"
          >
            View All
          </button>
        )}
      </div>

      <div className="mt-4 space-y-3">
        {displayedTransactions.map((tx, index) => {
          const Icon = transactionIcons[tx.type];
          const colorClass = transactionColors[tx.type];

          return (
            <motion.div
              key={tx.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-700/50"
            >
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full",
                  colorClass
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-neutral-900 dark:text-white">
                  {tx.title}
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate">
                  {tx.description}
                </p>
              </div>

              <div className="text-right">
                <p
                  className={cn(
                    "font-medium",
                    tx.type === "withdraw"
                      ? "text-[#F44336]"
                      : "text-neutral-900 dark:text-white"
                  )}
                >
                  {tx.type === "withdraw" ? "-" : "+"}
                  {tx.amount.toLocaleString()} {tx.asset}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {formatTimeAgo(tx.timestamp)}
                </p>
              </div>

              {tx.status === "pending" && (
                <div className="flex h-2 w-2 rounded-full bg-yellow-500" />
              )}
            </motion.div>
          );
        })}

        {displayedTransactions.length === 0 && (
          <div className="py-8 text-center">
            <p className="text-neutral-500 dark:text-neutral-400">
              No recent transactions
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default RecentActivity;
