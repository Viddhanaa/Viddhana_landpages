"use client";

import React from "react";
import { motion } from "framer-motion";
import { PieChart, PieChartDataPoint } from "@/components/charts/PieChart";
import { cn } from "@/components/ui/utils";

export interface AllocationChartProps {
  data: PieChartDataPoint[];
  title?: string;
  className?: string;
}

export function AllocationChart({
  data,
  title = "Portfolio Allocation",
  className,
}: AllocationChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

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
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
        {title}
      </h3>

      <div className="mt-4">
        <PieChart
          data={data}
          height={250}
          innerRadius={50}
          outerRadius={90}
          showLegend={false}
          showLabels={true}
        />
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-medium text-neutral-700 dark:text-neutral-300">
                {item.name}
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                ${item.value.toLocaleString()} ({((item.value / total) * 100).toFixed(1)}%)
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default AllocationChart;
