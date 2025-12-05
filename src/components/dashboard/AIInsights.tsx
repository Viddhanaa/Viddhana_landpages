"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Button } from "@/components/ui/button";

export type InsightType = "opportunity" | "warning" | "recommendation" | "trend";

export interface Insight {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  confidence?: number;
}

export interface AIInsightsProps {
  insights: Insight[];
  title?: string;
  className?: string;
}

const insightIcons: Record<InsightType, typeof Sparkles> = {
  opportunity: Sparkles,
  warning: AlertTriangle,
  recommendation: Lightbulb,
  trend: TrendingUp,
};

const insightColors: Record<InsightType, { bg: string; text: string; border: string }> = {
  opportunity: {
    bg: "bg-[#00C853]/10",
    text: "text-[#00C853]",
    border: "border-[#00C853]/30",
  },
  warning: {
    bg: "bg-[#FFD600]/10",
    text: "text-[#FFD600]",
    border: "border-[#FFD600]/30",
  },
  recommendation: {
    bg: "bg-[#2196F3]/10",
    text: "text-[#2196F3]",
    border: "border-[#2196F3]/30",
  },
  trend: {
    bg: "bg-[#9C27B0]/10",
    text: "text-[#9C27B0]",
    border: "border-[#9C27B0]/30",
  },
};

export function AIInsights({
  insights,
  title = "Prometheus AI Insights",
  className,
}: AIInsightsProps) {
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
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#9C27B0] to-[#7B1FA2]">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
          {title}
        </h3>
      </div>

      <div className="mt-4 space-y-3">
        {insights.map((insight, index) => {
          const Icon = insightIcons[insight.type];
          const colors = insightColors[insight.type];

          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={cn(
                "rounded-lg border p-4",
                colors.border,
                colors.bg
              )}
            >
              <div className="flex items-start gap-3">
                <Icon className={cn("h-5 w-5 mt-0.5 flex-shrink-0", colors.text)} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-neutral-900 dark:text-white">
                      {insight.title}
                    </h4>
                    {insight.confidence && (
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {insight.confidence}% confidence
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
                    {insight.description}
                  </p>
                  {insight.action && (
                    <button
                      onClick={insight.action.onClick}
                      className={cn(
                        "mt-2 inline-flex items-center gap-1 text-sm font-medium transition-colors",
                        colors.text
                      )}
                    >
                      {insight.action.label}
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}

        {insights.length === 0 && (
          <div className="py-6 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-neutral-400" />
            <p className="mt-2 text-neutral-500 dark:text-neutral-400">
              No new insights at the moment
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
        <Button variant="ghost" size="sm" fullWidth>
          View All Insights
          <ChevronRight className="ml-1 h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}

export default AIInsights;
