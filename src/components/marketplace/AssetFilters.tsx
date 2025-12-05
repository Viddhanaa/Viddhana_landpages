"use client";

import React from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from "lucide-react";
import { AssetCategory, AssetFilter, SortOption } from "@/lib/types/rwa";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/utils";

interface AssetFiltersProps {
  filters: AssetFilter;
  onFilterChange: (filters: AssetFilter) => void;
  onClearFilters: () => void;
  sortOption: SortOption;
  onSortChange: (sort: SortOption) => void;
  isOpen?: boolean;
  onToggle?: () => void;
}

const riskLevels = ["Low", "Medium", "Medium-High", "High"] as const;

const sortOptions: SortOption[] = [
  { field: "apy", direction: "desc", label: "Highest APY" },
  { field: "apy", direction: "asc", label: "Lowest APY" },
  { field: "price", direction: "desc", label: "Highest Price" },
  { field: "price", direction: "asc", label: "Lowest Price" },
  { field: "volume24h", direction: "desc", label: "Highest Volume" },
  { field: "createdAt", direction: "desc", label: "Newest First" },
  { field: "marketCap", direction: "desc", label: "Market Cap" },
];

export const AssetFilters: React.FC<AssetFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  sortOption,
  onSortChange,
  isOpen = true,
  onToggle,
}) => {
  const [expandedSections, setExpandedSections] = React.useState({
    yield: true,
    risk: true,
    investment: true,
    sort: true,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleYieldChange = (type: "min" | "max", value: number) => {
    onFilterChange({
      ...filters,
      [type === "min" ? "minYield" : "maxYield"]: value,
    });
  };

  const handleRiskToggle = (risk: (typeof riskLevels)[number]) => {
    const currentRisks = filters.riskLevel || [];
    const newRisks = currentRisks.includes(risk)
      ? currentRisks.filter((r) => r !== risk)
      : [...currentRisks, risk];
    onFilterChange({ ...filters, riskLevel: newRisks.length > 0 ? newRisks : undefined });
  };

  const handleInvestmentChange = (type: "min" | "max", value: number) => {
    onFilterChange({
      ...filters,
      [type === "min" ? "minInvestment" : "maxInvestment"]: value,
    });
  };

  const hasActiveFilters =
    filters.minYield !== undefined ||
    filters.maxYield !== undefined ||
    (filters.riskLevel && filters.riskLevel.length > 0) ||
    filters.minInvestment !== undefined ||
    filters.maxInvestment !== undefined ||
    filters.verified !== undefined;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        "bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden",
        "lg:sticky lg:top-4"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-neutral-800">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-[#9C27B0]" />
          <h3 className="font-semibold text-white">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-neutral-400 hover:text-white transition-colors flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      <div className="p-4 space-y-6">
        {/* Sort Section */}
        <div>
          <button
            onClick={() => toggleSection("sort")}
            className="flex items-center justify-between w-full text-left mb-3"
          >
            <span className="text-sm font-medium text-neutral-300">Sort By</span>
            {expandedSections.sort ? (
              <ChevronUp className="w-4 h-4 text-neutral-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-neutral-500" />
            )}
          </button>
          {expandedSections.sort && (
            <div className="space-y-2">
              {sortOptions.map((option) => (
                <button
                  key={`${option.field}-${option.direction}`}
                  onClick={() => onSortChange(option)}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors",
                    sortOption.field === option.field &&
                      sortOption.direction === option.direction
                      ? "bg-[#9C27B0]/20 text-[#9C27B0]"
                      : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Yield Range Section */}
        <div>
          <button
            onClick={() => toggleSection("yield")}
            className="flex items-center justify-between w-full text-left mb-3"
          >
            <span className="text-sm font-medium text-neutral-300">APY Range</span>
            {expandedSections.yield ? (
              <ChevronUp className="w-4 h-4 text-neutral-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-neutral-500" />
            )}
          </button>
          {expandedSections.yield && (
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="text-xs text-neutral-500 block mb-1">Min %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={filters.minYield || ""}
                    onChange={(e) =>
                      handleYieldChange("min", parseFloat(e.target.value) || 0)
                    }
                    placeholder="5"
                    className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white text-sm focus:outline-none focus:border-[#9C27B0] transition-colors"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-neutral-500 block mb-1">Max %</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={filters.maxYield || ""}
                    onChange={(e) =>
                      handleYieldChange("max", parseFloat(e.target.value) || 0)
                    }
                    placeholder="20"
                    className="w-full px-3 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white text-sm focus:outline-none focus:border-[#9C27B0] transition-colors"
                  />
                </div>
              </div>
              {/* Quick APY filters */}
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "5-10%", min: 5, max: 10 },
                  { label: "10-15%", min: 10, max: 15 },
                  { label: "15%+", min: 15, max: undefined },
                ].map((range) => (
                  <button
                    key={range.label}
                    onClick={() => {
                      onFilterChange({
                        ...filters,
                        minYield: range.min,
                        maxYield: range.max,
                      });
                    }}
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                      filters.minYield === range.min && filters.maxYield === range.max
                        ? "bg-[#9C27B0] text-white"
                        : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                    )}
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Risk Level Section */}
        <div>
          <button
            onClick={() => toggleSection("risk")}
            className="flex items-center justify-between w-full text-left mb-3"
          >
            <span className="text-sm font-medium text-neutral-300">Risk Level</span>
            {expandedSections.risk ? (
              <ChevronUp className="w-4 h-4 text-neutral-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-neutral-500" />
            )}
          </button>
          {expandedSections.risk && (
            <div className="space-y-2">
              {riskLevels.map((risk) => {
                const isSelected = filters.riskLevel?.includes(risk);
                const riskColors = {
                  Low: "border-green-500 bg-green-500/20 text-green-500",
                  Medium: "border-yellow-500 bg-yellow-500/20 text-yellow-500",
                  "Medium-High": "border-orange-500 bg-orange-500/20 text-orange-500",
                  High: "border-red-500 bg-red-500/20 text-red-500",
                };
                return (
                  <button
                    key={risk}
                    onClick={() => handleRiskToggle(risk)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg border transition-all",
                      isSelected
                        ? riskColors[risk]
                        : "border-neutral-700 bg-neutral-800 text-neutral-400 hover:border-neutral-600"
                    )}
                  >
                    <div
                      className={cn(
                        "w-4 h-4 rounded border-2 flex items-center justify-center transition-colors",
                        isSelected ? "border-current bg-current/20" : "border-neutral-600"
                      )}
                    >
                      {isSelected && (
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                    <span className="text-sm">{risk}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Min Investment Section */}
        <div>
          <button
            onClick={() => toggleSection("investment")}
            className="flex items-center justify-between w-full text-left mb-3"
          >
            <span className="text-sm font-medium text-neutral-300">Min Investment</span>
            {expandedSections.investment ? (
              <ChevronUp className="w-4 h-4 text-neutral-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-neutral-500" />
            )}
          </button>
          {expandedSections.investment && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Any", value: undefined },
                  { label: "$50", value: 50 },
                  { label: "$100", value: 100 },
                  { label: "$500", value: 500 },
                  { label: "$1,000", value: 1000 },
                ].map((option) => (
                  <button
                    key={option.label}
                    onClick={() =>
                      onFilterChange({ ...filters, minInvestment: option.value })
                    }
                    className={cn(
                      "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                      filters.minInvestment === option.value
                        ? "bg-[#4CAF50] text-white"
                        : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Verified Only Toggle */}
        <div className="flex items-center justify-between py-3 border-t border-neutral-800">
          <span className="text-sm text-neutral-300">Verified Only</span>
          <button
            onClick={() =>
              onFilterChange({
                ...filters,
                verified: filters.verified === true ? undefined : true,
              })
            }
            className={cn(
              "relative w-11 h-6 rounded-full transition-colors",
              filters.verified ? "bg-[#4CAF50]" : "bg-neutral-700"
            )}
          >
            <motion.div
              animate={{ x: filters.verified ? 20 : 2 }}
              className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AssetFilters;
