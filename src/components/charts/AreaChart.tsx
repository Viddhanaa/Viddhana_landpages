"use client";

import React from "react";
import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { cn } from "@/components/ui/utils";

export interface AreaChartDataPoint {
  name: string;
  [key: string]: string | number;
}

export interface AreaConfig {
  dataKey: string;
  color: string;
  name?: string;
  fillOpacity?: number;
  strokeWidth?: number;
}

export interface AreaChartProps {
  data: AreaChartDataPoint[];
  areas: AreaConfig[];
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  xAxisDataKey?: string;
  stacked?: boolean;
  className?: string;
}

export function AreaChart({
  data,
  areas,
  height = 300,
  showGrid = true,
  showLegend = false,
  showTooltip = true,
  xAxisDataKey = "name",
  stacked = false,
  className,
}: AreaChartProps) {
  return (
    <div className={cn("w-full", className)}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsAreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            {areas.map((area) => (
              <linearGradient
                key={`gradient-${area.dataKey}`}
                id={`gradient-${area.dataKey}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={area.color}
                  stopOpacity={area.fillOpacity || 0.3}
                />
                <stop offset="95%" stopColor={area.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          {showGrid && (
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="currentColor"
              className="text-neutral-200 dark:text-neutral-700"
            />
          )}
          <XAxis
            dataKey={xAxisDataKey}
            stroke="currentColor"
            className="text-neutral-500 dark:text-neutral-400"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="currentColor"
            className="text-neutral-500 dark:text-neutral-400"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) =>
              typeof value === "number" ? `$${value.toLocaleString()}` : value
            }
          />
          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--tooltip-bg)",
                border: "1px solid var(--tooltip-border)",
                borderRadius: "8px",
                color: "var(--tooltip-text)",
              }}
              labelStyle={{ color: "var(--tooltip-label)" }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
            />
          )}
          {showLegend && <Legend />}
          {areas.map((area) => (
            <Area
              key={area.dataKey}
              type="monotone"
              dataKey={area.dataKey}
              stroke={area.color}
              strokeWidth={area.strokeWidth || 2}
              fill={`url(#gradient-${area.dataKey})`}
              name={area.name || area.dataKey}
              stackId={stacked ? "1" : undefined}
            />
          ))}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AreaChart;
