"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Plus,
  Users,
  TrendingUp,
  Target,
  Shield,
  Grid,
  List,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DAOCard } from "./DAOCard";
import { CommunityDAO as CommunityDAOType, DAOType } from "@/lib/types/social";

export interface CommunityDAOPanelProps {
  daos: CommunityDAOType[];
  userDAOs?: CommunityDAOType[];
  onJoinDAO?: (daoId: string) => void;
  onViewDAO?: (daoId: string) => void;
  onCreateDAO?: () => void;
  className?: string;
}

const daoTypes: { value: DAOType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "investment-club", label: "Investment Club" },
  { value: "yield-farming", label: "Yield Farming" },
  { value: "venture-capital", label: "Venture Capital" },
  { value: "social-trading", label: "Social Trading" },
  { value: "charity", label: "Charity" },
  { value: "general", label: "General" },
];

type SortOption = "members" | "poolValue" | "returns" | "newest";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "members", label: "Most Members" },
  { value: "poolValue", label: "Highest Pool" },
  { value: "returns", label: "Best Returns" },
  { value: "newest", label: "Newest" },
];

export function CommunityDAO({
  daos,
  userDAOs = [],
  onJoinDAO,
  onViewDAO,
  onCreateDAO,
  className,
}: CommunityDAOPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<DAOType | "all">("all");
  const [sortBy, setSortBy] = useState<SortOption>("members");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showOpenOnly, setShowOpenOnly] = useState(false);

  // Filter and sort DAOs
  const filteredDAOs = daos
    .filter((dao) => {
      const matchesSearch =
        dao.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dao.mission.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === "all" || dao.type === typeFilter;
      const matchesOpen = !showOpenOnly || dao.isOpen;
      return matchesSearch && matchesType && matchesOpen;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "members":
          return b.memberCount - a.memberCount;
        case "poolValue":
          return b.poolValue - a.poolValue;
        case "returns":
          return b.totalReturns - a.totalReturns;
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
            Community DAOs
          </h2>
          <p className="text-neutral-500 mt-1">
            Join or create investment communities
          </p>
        </div>
        <Button
          variant="primary"
          onClick={onCreateDAO}
          leftIcon={<Plus className="w-4 h-4" />}
          className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
        >
          Create DAO
        </Button>
      </div>

      {/* User's DAOs */}
      {userDAOs.length > 0 && (
        <Card variant="elevated">
          <CardHeader
            title="Your DAOs"
            subtitle={`You are a member of ${userDAOs.length} DAO${userDAOs.length > 1 ? "s" : ""}`}
          />
          <CardContent noPadding>
            <div className="flex overflow-x-auto gap-4 p-4 scrollbar-thin">
              {userDAOs.map((dao) => (
                <DAOCard
                  key={dao.id}
                  dao={dao}
                  isCompact
                  onView={onViewDAO}
                  className="min-w-[280px]"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search and Filters */}
      <Card variant="default">
        <CardContent>
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search DAOs by name or mission..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn(
                "w-full pl-10 pr-4 py-3 rounded-lg",
                "bg-neutral-100 dark:bg-neutral-800",
                "border border-neutral-200 dark:border-neutral-700",
                "text-neutral-900 dark:text-neutral-100",
                "placeholder-neutral-500",
                "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50 focus:border-[#9C27B0]",
                "transition-all duration-200"
              )}
            />
          </div>

          {/* Filters Row */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              {/* Type Filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as DAOType | "all")}
                className={cn(
                  "px-3 py-2 rounded-lg",
                  "bg-neutral-100 dark:bg-neutral-800",
                  "border border-neutral-200 dark:border-neutral-700",
                  "text-sm font-medium text-neutral-700 dark:text-neutral-300",
                  "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50"
                )}
              >
                {daoTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className={cn(
                  "px-3 py-2 rounded-lg",
                  "bg-neutral-100 dark:bg-neutral-800",
                  "border border-neutral-200 dark:border-neutral-700",
                  "text-sm font-medium text-neutral-700 dark:text-neutral-300",
                  "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50"
                )}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {/* Open Only Toggle */}
              <Badge
                variant={showOpenOnly ? "wealth" : "neutral"}
                className="cursor-pointer"
                onClick={() => setShowOpenOnly(!showOpenOnly)}
              >
                Open to Join
              </Badge>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-neutral-800">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  viewMode === "grid"
                    ? "bg-white dark:bg-neutral-700 shadow-sm"
                    : "hover:bg-neutral-200 dark:hover:bg-neutral-600"
                )}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  viewMode === "list"
                    ? "bg-white dark:bg-neutral-700 shadow-sm"
                    : "hover:bg-neutral-200 dark:hover:bg-neutral-600"
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Members"
          value={daos.reduce((acc, dao) => acc + dao.memberCount, 0).toLocaleString()}
        />
        <StatCard
          icon={Target}
          label="Active DAOs"
          value={daos.filter((d) => d.status === "active").length.toString()}
        />
        <StatCard
          icon={TrendingUp}
          label="Total Pool Value"
          value={`$${formatValue(daos.reduce((acc, dao) => acc + dao.poolValue, 0))}`}
        />
        <StatCard
          icon={Shield}
          label="Avg. Return"
          value={`${(daos.reduce((acc, dao) => acc + dao.totalReturns, 0) / daos.length).toFixed(1)}%`}
        />
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">
          Showing{" "}
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
            {filteredDAOs.length}
          </span>{" "}
          DAOs
        </p>
      </div>

      {/* DAOs Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDAOs.map((dao) => (
            <DAOCard
              key={dao.id}
              dao={dao}
              onJoin={onJoinDAO}
              onView={onViewDAO}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredDAOs.map((dao) => (
            <DAOCard
              key={dao.id}
              dao={dao}
              isCompact
              onView={onViewDAO}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredDAOs.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <Users className="w-8 h-8 text-neutral-400" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
            No DAOs found
          </h3>
          <p className="text-neutral-500 max-w-md mx-auto mb-6">
            No DAOs match your current filters. Try adjusting your search or create your own!
          </p>
          <Button
            variant="primary"
            onClick={onCreateDAO}
            leftIcon={<Plus className="w-4 h-4" />}
            className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
          >
            Create a DAO
          </Button>
        </motion.div>
      )}
    </div>
  );
}

// Helper Components
interface StatCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}

function StatCard({ icon: Icon, label, value }: StatCardProps) {
  return (
    <Card variant="default" className="p-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#9C27B0]/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#9C27B0]" />
        </div>
        <div>
          <p className="text-xs text-neutral-500">{label}</p>
          <p className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
            {value}
          </p>
        </div>
      </div>
    </Card>
  );
}

function formatValue(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`;
  }
  return value.toLocaleString();
}

export default CommunityDAO;
