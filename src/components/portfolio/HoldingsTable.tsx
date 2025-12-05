"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Button } from "@/components/ui/button";

export interface Holding {
  id: string;
  name: string;
  symbol: string;
  type: "rwa" | "defi" | "token" | "stablecoin";
  subType?: string;
  icon?: string;
  value: number;
  amount: number;
  price: number;
  yield: number;
  change24h: number;
}

export interface HoldingsTableProps {
  holdings: Holding[];
  onRowClick?: (holding: Holding) => void;
  onBuy?: (holding: Holding) => void;
  onSell?: (holding: Holding) => void;
  className?: string;
}

type SortKey = "name" | "value" | "yield" | "change24h";
type SortDirection = "asc" | "desc";

const typeColors: Record<Holding["type"], string> = {
  rwa: "bg-[#FFD700]/10 text-[#FFD700]",
  defi: "bg-[#9C27B0]/10 text-[#9C27B0]",
  token: "bg-[#00C853]/10 text-[#00C853]",
  stablecoin: "bg-[#2196F3]/10 text-[#2196F3]",
};

const typeLabels: Record<Holding["type"], string> = {
  rwa: "RWA",
  defi: "DeFi",
  token: "Token",
  stablecoin: "Stable",
};

export function HoldingsTable({
  holdings,
  onRowClick,
  onBuy,
  onSell,
  className,
}: HoldingsTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("value");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [filter, setFilter] = useState<Holding["type"] | "all">("all");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("desc");
    }
  };

  const filteredHoldings = holdings.filter(
    (h) => filter === "all" || h.type === filter
  );

  const sortedHoldings = [...filteredHoldings].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];
    const multiplier = sortDirection === "asc" ? 1 : -1;

    if (typeof aValue === "string" && typeof bValue === "string") {
      return aValue.localeCompare(bValue) * multiplier;
    }
    return ((aValue as number) - (bValue as number)) * multiplier;
  });

  const SortIcon = ({ columnKey }: { columnKey: SortKey }) => {
    if (sortKey !== columnKey) {
      return <ArrowUpDown className="h-4 w-4 opacity-50" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="h-4 w-4" />
    ) : (
      <ArrowDown className="h-4 w-4" />
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-700 dark:bg-neutral-800",
        className
      )}
    >
      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-neutral-200 p-4 dark:border-neutral-700 overflow-x-auto">
        {(["all", "rwa", "defi", "token", "stablecoin"] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors whitespace-nowrap",
              filter === type
                ? "bg-[#00C853] text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-600"
            )}
          >
            {type === "all" ? "All Assets" : typeLabels[type]}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-neutral-200 dark:border-neutral-700">
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort("name")}
                  className="flex items-center gap-1 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                >
                  Asset
                  <SortIcon columnKey="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  Type
                </span>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort("value")}
                  className="flex items-center gap-1 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white ml-auto"
                >
                  Value
                  <SortIcon columnKey="value" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort("yield")}
                  className="flex items-center gap-1 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white ml-auto"
                >
                  Yield
                  <SortIcon columnKey="yield" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <button
                  onClick={() => handleSort("change24h")}
                  className="flex items-center gap-1 text-sm font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white ml-auto"
                >
                  24h Change
                  <SortIcon columnKey="change24h" />
                </button>
              </th>
              <th className="px-4 py-3 text-right">
                <span className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedHoldings.map((holding, index) => (
              <motion.tr
                key={holding.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                onClick={() => onRowClick?.(holding)}
                className={cn(
                  "border-b border-neutral-100 dark:border-neutral-700/50 transition-colors",
                  onRowClick && "cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-700/30"
                )}
              >
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-700 text-lg font-bold text-neutral-600 dark:text-neutral-300">
                      {holding.icon || holding.symbol.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-white">
                        {holding.name}
                      </p>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {holding.amount.toLocaleString()} {holding.symbol}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
                      typeColors[holding.type]
                    )}
                  >
                    {typeLabels[holding.type]}
                    {holding.subType && ` - ${holding.subType}`}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <p className="font-medium text-neutral-900 dark:text-white">
                    ${holding.value.toLocaleString()}
                  </p>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">
                    @${holding.price.toLocaleString()}
                  </p>
                </td>
                <td className="px-4 py-4 text-right">
                  <span className="font-medium text-[#00C853]">
                    {holding.yield.toFixed(2)}% APY
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {holding.change24h >= 0 ? (
                      <TrendingUp className="h-4 w-4 text-[#00C853]" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-[#F44336]" />
                    )}
                    <span
                      className={cn(
                        "font-medium",
                        holding.change24h >= 0 ? "text-[#00C853]" : "text-[#F44336]"
                      )}
                    >
                      {holding.change24h >= 0 ? "+" : ""}
                      {holding.change24h.toFixed(2)}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBuy?.(holding);
                      }}
                    >
                      Buy
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSell?.(holding);
                      }}
                    >
                      Sell
                    </Button>
                    {onRowClick && (
                      <ChevronRight className="h-4 w-4 text-neutral-400" />
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedHoldings.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-neutral-500 dark:text-neutral-400">
            No holdings found
          </p>
        </div>
      )}
    </motion.div>
  );
}

export default HoldingsTable;
