"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { TimeRange } from "@/lib/types/rwa";
import { cn } from "@/components/ui/utils";

interface PriceChartProps {
  assetSymbol: string;
  currentPrice: number;
  priceChange24h: number;
  basePrice: number;
}

const timeRanges: { value: TimeRange; label: string; days: number }[] = [
  { value: "1D", label: "1D", days: 1 },
  { value: "1W", label: "1W", days: 7 },
  { value: "1M", label: "1M", days: 30 },
  { value: "3M", label: "3M", days: 90 },
  { value: "1Y", label: "1Y", days: 365 },
  { value: "ALL", label: "ALL", days: 730 },
];

// Generate mock price data
const generatePriceData = (basePrice: number, days: number) => {
  const data = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const pointsPerDay = days <= 1 ? 24 : days <= 7 ? 4 : 1;
  const totalPoints = days * pointsPerDay;
  const intervalMs = (days * dayMs) / totalPoints;

  let price = basePrice * 0.85; // Start 15% lower

  for (let i = totalPoints; i >= 0; i--) {
    const trend = 0.15 / totalPoints; // Upward trend
    const volatility = 0.02 * basePrice;
    const noise = (Math.random() - 0.5) * volatility;
    
    price = price + price * trend + noise;
    price = Math.max(price, basePrice * 0.5); // Floor at 50% of base
    price = Math.min(price, basePrice * 1.5); // Cap at 150% of base

    data.push({
      timestamp: now - i * intervalMs,
      price: Math.round(price * 100) / 100,
    });
  }

  // Ensure last point is close to current price
  data[data.length - 1].price = basePrice;

  return data;
};

export const PriceChart: React.FC<PriceChartProps> = ({
  assetSymbol,
  currentPrice,
  priceChange24h,
  basePrice,
}) => {
  const [selectedRange, setSelectedRange] = useState<TimeRange>("1M");
  const [hoveredPoint, setHoveredPoint] = useState<{
    price: number;
    timestamp: number;
    x: number;
    y: number;
  } | null>(null);

  const rangeConfig = timeRanges.find((r) => r.value === selectedRange)!;
  const priceData = useMemo(
    () => generatePriceData(basePrice, rangeConfig.days),
    [basePrice, rangeConfig.days]
  );

  const minPrice = Math.min(...priceData.map((d) => d.price));
  const maxPrice = Math.max(...priceData.map((d) => d.price));
  const priceRange = maxPrice - minPrice;

  // Calculate chart dimensions
  const chartWidth = 600;
  const chartHeight = 200;
  const padding = { top: 20, right: 20, bottom: 30, left: 60 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  // Generate SVG path
  const pathData = priceData
    .map((point, index) => {
      const x = (index / (priceData.length - 1)) * innerWidth + padding.left;
      const y =
        chartHeight -
        padding.bottom -
        ((point.price - minPrice) / priceRange) * innerHeight;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  // Generate area path (filled area under the line)
  const areaPath = `${pathData} L ${chartWidth - padding.right} ${chartHeight - padding.bottom} L ${padding.left} ${chartHeight - padding.bottom} Z`;

  const isPositive = priceChange24h >= 0;
  const lineColor = isPositive ? "#4CAF50" : "#F44336";
  const gradientId = `chart-gradient-${assetSymbol}`;

  const formatPrice = (price: number) =>
    `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    if (rangeConfig.days <= 1) {
      return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    }
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    
    const relativeX = x - padding.left;
    const index = Math.round((relativeX / innerWidth) * (priceData.length - 1));
    
    if (index >= 0 && index < priceData.length) {
      const point = priceData[index];
      const pointX = (index / (priceData.length - 1)) * innerWidth + padding.left;
      const pointY =
        chartHeight -
        padding.bottom -
        ((point.price - minPrice) / priceRange) * innerHeight;

      setHoveredPoint({
        price: point.price,
        timestamp: point.timestamp,
        x: pointX,
        y: pointY,
      });
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">{assetSymbol} Price</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-2xl font-bold text-white">{formatPrice(currentPrice)}</span>
              <span
                className={cn(
                  "px-2 py-0.5 rounded text-sm font-medium",
                  isPositive ? "bg-[#4CAF50]/20 text-[#4CAF50]" : "bg-red-500/20 text-red-500"
                )}
              >
                {isPositive ? "+" : ""}
                {priceChange24h.toFixed(2)}%
              </span>
            </div>
          </div>

          {/* Time Range Selector */}
          <div className="flex bg-neutral-800 rounded-lg p-1">
            {timeRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => setSelectedRange(range.value)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  selectedRange === range.value
                    ? "bg-[#9C27B0] text-white"
                    : "text-neutral-400 hover:text-white"
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="p-4">
        <div className="relative">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-auto"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            {/* Gradient Definition */}
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={lineColor} stopOpacity="0.3" />
                <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Grid Lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
              <g key={ratio}>
                <line
                  x1={padding.left}
                  y1={padding.top + innerHeight * ratio}
                  x2={chartWidth - padding.right}
                  y2={padding.top + innerHeight * ratio}
                  stroke="#374151"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding.left - 10}
                  y={padding.top + innerHeight * ratio + 4}
                  textAnchor="end"
                  fill="#9CA3AF"
                  fontSize="10"
                >
                  {formatPrice(maxPrice - priceRange * ratio)}
                </text>
              </g>
            ))}

            {/* Area Fill */}
            <motion.path
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              d={areaPath}
              fill={`url(#${gradientId})`}
            />

            {/* Price Line */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              d={pathData}
              fill="none"
              stroke={lineColor}
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Hover Point */}
            {hoveredPoint && (
              <g>
                {/* Vertical Line */}
                <line
                  x1={hoveredPoint.x}
                  y1={padding.top}
                  x2={hoveredPoint.x}
                  y2={chartHeight - padding.bottom}
                  stroke="#9C27B0"
                  strokeDasharray="4 4"
                  strokeOpacity="0.5"
                />
                {/* Point Circle */}
                <circle
                  cx={hoveredPoint.x}
                  cy={hoveredPoint.y}
                  r="6"
                  fill={lineColor}
                  stroke="#fff"
                  strokeWidth="2"
                />
              </g>
            )}
          </svg>

          {/* Tooltip */}
          {hoveredPoint && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute pointer-events-none bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 shadow-lg"
              style={{
                left: `${(hoveredPoint.x / chartWidth) * 100}%`,
                top: `${(hoveredPoint.y / chartHeight) * 100 - 15}%`,
                transform: "translate(-50%, -100%)",
              }}
            >
              <p className="text-white font-medium">{formatPrice(hoveredPoint.price)}</p>
              <p className="text-xs text-neutral-400">{formatDate(hoveredPoint.timestamp)}</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Stats Row */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "High", value: formatPrice(maxPrice) },
            { label: "Low", value: formatPrice(minPrice) },
            { label: "Open", value: formatPrice(priceData[0].price) },
            { label: "Close", value: formatPrice(priceData[priceData.length - 1].price) },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xs text-neutral-400">{stat.label}</p>
              <p className="text-sm font-medium text-white mt-1">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PriceChart;
