"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { LineChart, LineConfig } from "@/components/charts/LineChart";
import { cn } from "@/components/ui/utils";

export interface PerformanceDataPoint {
  name: string;
  value: number;
  benchmark?: number;
  [key: string]: string | number | undefined;
}

export interface PerformanceChartProps {
  data: PerformanceDataPoint[];
  title?: string;
  showBenchmark?: boolean;
  className?: string;
}

type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";

export function PerformanceChart({
  data,
  title = "Portfolio Performance",
  showBenchmark = false,
  className,
}: PerformanceChartProps) {
  const [timeRange, setTimeRange] = useState<TimeRange>("1M");

  const lines: LineConfig[] = [
    {
      dataKey: "value",
      color: "#00C853",
      name: "Portfolio",
      strokeWidth: 2,
      dot: false,
    },
  ];

  if (showBenchmark) {
    lines.push({
      dataKey: "benchmark",
      color: "#9E9E9E",
      name: "Benchmark",
      strokeWidth: 1,
      dot: false,
    });
  }

  // Calculate performance stats
  const startValue = data[0]?.value || 0;
  const endValue = data[data.length - 1]?.value || 0;
  const absoluteChange = endValue - startValue;
  const percentChange = startValue > 0 ? ((endValue - startValue) / startValue) * 100 : 0;
  const isPositive = absoluteChange >= 0;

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
            {title}
          </h3>
          <div className="mt-1 flex items-center gap-2">
            <span
              className={cn(
                "text-lg font-bold",
                isPositive ? "text-[#00C853]" : "text-[#F44336]"
              )}
            >
              {isPositive ? "+" : ""}${Math.abs(absoluteChange).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-sm font-medium",
                isPositive
                  ? "bg-[#00C853]/10 text-[#00C853]"
                  : "bg-[#F44336]/10 text-[#F44336]"
              )}
            >
              {isPositive ? "+" : ""}{percentChange.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-700">
          {(["1D", "1W", "1M", "3M", "1Y", "ALL"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                "rounded-md px-3 py-1 text-sm font-medium transition-colors",
                timeRange === range
                  ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-600 dark:text-white"
                  : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              )}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <LineChart
          data={data}
          lines={lines}
          height={300}
          showGrid={true}
          showLegend={showBenchmark}
          showTooltip={true}
          gradientFill={true}
        />
      </div>
    </motion.div>
  );
}

export default PerformanceChart;
