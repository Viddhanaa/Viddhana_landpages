"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { RWAAsset, AssetCategory, AssetFilter, SortOption } from "@/lib/types/rwa";
import { mockAssets, getFeaturedAssets } from "@/lib/constants/mockAssets";
import { AssetCard } from "@/components/marketplace/AssetCard";
import { AssetFilters } from "@/components/marketplace/AssetFilters";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/utils";

const categories = [
  { value: "all", label: "All Assets" },
  { value: AssetCategory.SOLAR, label: "Solar" },
  { value: AssetCategory.REAL_ESTATE, label: "Real Estate" },
  { value: AssetCategory.FIVE_G, label: "5G" },
  { value: AssetCategory.EV_CHARGING, label: "EV Charging" },
  { value: AssetCategory.AGRICULTURAL, label: "Agricultural" },
  { value: AssetCategory.DATA_CENTERS, label: "Data Centers" },
];

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [filters, setFilters] = useState<AssetFilter>({});
  const [sortOption, setSortOption] = useState<SortOption>({
    field: "apy",
    direction: "desc",
    label: "Highest APY",
  });
  const [showFilters, setShowFilters] = useState(true);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const featuredAssets = getFeaturedAssets();

  // Filter and sort assets
  const filteredAssets = useMemo(() => {
    let result = [...mockAssets];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (asset) =>
          asset.name.toLowerCase().includes(query) ||
          asset.symbol.toLowerCase().includes(query) ||
          asset.description.toLowerCase().includes(query) ||
          asset.location.city.toLowerCase().includes(query) ||
          asset.location.country.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((asset) => asset.category === selectedCategory);
    }

    // APY filter
    if (filters.minYield !== undefined) {
      result = result.filter((asset) => asset.apy >= filters.minYield!);
    }
    if (filters.maxYield !== undefined) {
      result = result.filter((asset) => asset.apy <= filters.maxYield!);
    }

    // Risk level filter
    if (filters.riskLevel && filters.riskLevel.length > 0) {
      result = result.filter((asset) => filters.riskLevel!.includes(asset.riskLevel));
    }

    // Min investment filter
    if (filters.minInvestment !== undefined) {
      result = result.filter((asset) => asset.minInvestment <= filters.minInvestment!);
    }

    // Verified filter
    if (filters.verified === true) {
      result = result.filter((asset) => asset.verified);
    }

    // Sort
    result.sort((a, b) => {
      const aValue = a[sortOption.field];
      const bValue = b[sortOption.field];
      
      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortOption.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      return sortOption.direction === "asc"
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

    return result;
  }, [searchQuery, selectedCategory, filters, sortOption]);

  const handleClearFilters = () => {
    setFilters({});
    setSearchQuery("");
    setSelectedCategory("all");
  };

  const nextSlide = () => {
    setCarouselIndex((prev) =>
      prev >= featuredAssets.length - 3 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCarouselIndex((prev) =>
      prev <= 0 ? featuredAssets.length - 3 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-neutral-950">
      {/* Header */}
      <div className="border-b border-neutral-800 bg-neutral-900/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Title */}
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-[#9C27B0]" />
                RWA Marketplace
              </h1>
              <p className="text-sm text-neutral-400 mt-1">
                Trade tokenized real-world assets with DePIN verification
              </p>
            </div>

            {/* Search Bar */}
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search assets by name, symbol, or location..."
                  className="w-full pl-10 pr-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#9C27B0] transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  "p-2.5 rounded-lg border transition-colors lg:hidden",
                  showFilters
                    ? "bg-[#9C27B0] border-[#9C27B0] text-white"
                    : "bg-neutral-800 border-neutral-700 text-neutral-400"
                )}
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
                  selectedCategory === category.value
                    ? "bg-[#9C27B0] text-white"
                    : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Carousel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#4CAF50]" />
            Featured Assets
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: -carouselIndex * (100 / 3) + "%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="flex gap-6"
            style={{ width: `${(featuredAssets.length / 3) * 100}%` }}
          >
            {featuredAssets.map((asset) => (
              <div
                key={asset.id}
                className="w-full"
                style={{ flex: `0 0 ${100 / featuredAssets.length}%` }}
              >
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#9C27B0] to-[#4CAF50] rounded-xl opacity-50 blur-sm" />
                  <div className="relative">
                    <AssetCard asset={asset} />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="hidden lg:block w-72 flex-shrink-0"
              >
                <AssetFilters
                  filters={filters}
                  onFilterChange={setFilters}
                  onClearFilters={handleClearFilters}
                  sortOption={sortOption}
                  onSortChange={setSortOption}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Asset Grid */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-neutral-400">
                Showing{" "}
                <span className="text-white font-medium">{filteredAssets.length}</span>{" "}
                assets
              </p>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="hidden lg:flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                {showFilters ? "Hide Filters" : "Show Filters"}
              </button>
            </div>

            {/* Grid */}
            {filteredAssets.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredAssets.map((asset, index) => (
                  <motion.div
                    key={asset.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <AssetCard asset={asset} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-neutral-500" />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">No assets found</h3>
                <p className="text-neutral-400 mb-4">
                  Try adjusting your search or filters
                </p>
                <Button variant="outline" onClick={handleClearFilters}>
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 lg:hidden"
            onClick={() => setShowFilters(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute left-0 top-0 bottom-0 w-80 max-w-full overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <AssetFilters
                filters={filters}
                onFilterChange={setFilters}
                onClearFilters={handleClearFilters}
                sortOption={sortOption}
                onSortChange={setSortOption}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
