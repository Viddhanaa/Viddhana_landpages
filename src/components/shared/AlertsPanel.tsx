"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  X,
  Bell,
  ChevronRight,
  ExternalLink,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert } from "@/lib/types/ai";

interface AlertsPanelProps {
  alerts?: Alert[];
  onDismiss?: (id: string) => void;
  onAction?: (alert: Alert) => void;
  maxVisible?: number;
  showHeader?: boolean;
}

const mockAlerts: Alert[] = [
  {
    id: "alert_1",
    type: "critical",
    title: "Significant Portfolio Deviation",
    message:
      "Your portfolio has deviated 15% from target allocation. Rebalancing recommended.",
    asset: "Portfolio",
    actionRequired: true,
    actionLabel: "Rebalance Now",
    actionUrl: "/portfolio/rebalance",
    dismissed: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "alert_2",
    type: "warning",
    title: "Market Volatility Alert",
    message:
      "VIX index has spiked 25%. Consider reviewing your risk exposure.",
    actionRequired: false,
    dismissed: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "alert_3",
    type: "info",
    title: "New Feature Available",
    message:
      "Tax-loss harvesting is now available for your account. Enable it to optimize your returns.",
    actionRequired: true,
    actionLabel: "Learn More",
    actionUrl: "/settings/tax",
    dismissed: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: "alert_4",
    type: "positive",
    title: "Goal Milestone Reached",
    message:
      "Congratulations! You've reached 65% of your Emergency Fund goal.",
    asset: "Emergency Fund",
    actionRequired: false,
    dismissed: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
];

const alertConfig = {
  critical: {
    icon: AlertTriangle,
    bgColor: "bg-[#F44336]/10",
    borderColor: "border-[#F44336]/30",
    textColor: "text-[#F44336]",
    iconBg: "bg-[#F44336]/20",
  },
  warning: {
    icon: AlertCircle,
    bgColor: "bg-[#FF9800]/10",
    borderColor: "border-[#FF9800]/30",
    textColor: "text-[#FF9800]",
    iconBg: "bg-[#FF9800]/20",
  },
  info: {
    icon: Info,
    bgColor: "bg-[#FFD600]/10",
    borderColor: "border-[#FFD600]/30",
    textColor: "text-[#FFD600]",
    iconBg: "bg-[#FFD600]/20",
  },
  positive: {
    icon: CheckCircle2,
    bgColor: "bg-[#00C853]/10",
    borderColor: "border-[#00C853]/30",
    textColor: "text-[#00C853]",
    iconBg: "bg-[#00C853]/20",
  },
};

const formatTimeAgo = (date: Date): string => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
};

export function AlertsPanel({
  alerts = mockAlerts,
  onDismiss,
  onAction,
  maxVisible = 10,
  showHeader = true,
}: AlertsPanelProps) {
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const visibleAlerts = alerts
    .filter((alert) => !alert.dismissed && !dismissedIds.has(alert.id))
    .slice(0, maxVisible);

  const handleDismiss = (id: string) => {
    setDismissedIds((prev) => new Set([...prev, id]));
    onDismiss?.(id);
  };

  const handleAction = (alert: Alert) => {
    if (alert.actionUrl) {
      window.location.href = alert.actionUrl;
    }
    onAction?.(alert);
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const alertCounts = {
    critical: visibleAlerts.filter((a) => a.type === "critical").length,
    warning: visibleAlerts.filter((a) => a.type === "warning").length,
    info: visibleAlerts.filter((a) => a.type === "info").length,
    positive: visibleAlerts.filter((a) => a.type === "positive").length,
  };

  if (visibleAlerts.length === 0) {
    return (
      <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
        {showHeader && (
          <CardHeader
            title={
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-neutral-500" />
                <span>Alerts</span>
              </div>
            }
          />
        )}
        <CardContent>
          <div className="text-center py-8">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-[#00C853]" />
            <p className="text-neutral-400">All clear! No alerts at this time.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
      {showHeader && (
        <CardHeader
          title={
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#FFD600]" />
              <span>Sentinel Alerts</span>
              <span className="px-2 py-0.5 text-xs rounded-full bg-[#FFD600]/20 text-[#FFD600]">
                {visibleAlerts.length}
              </span>
            </div>
          }
          action={
            <div className="flex items-center gap-2">
              {alertCounts.critical > 0 && (
                <span className="w-2 h-2 rounded-full bg-[#F44336] animate-pulse" />
              )}
              <Button
                variant="ghost"
                size="sm"
                className="text-neutral-400 hover:text-white"
                onClick={() => setDismissedIds(new Set(visibleAlerts.map((a) => a.id)))}
              >
                Dismiss All
              </Button>
            </div>
          }
        />
      )}
      <CardContent noPadding>
        <div className="divide-y divide-neutral-800">
          <AnimatePresence>
            {visibleAlerts.map((alert, index) => {
              const config = alertConfig[alert.type];
              const Icon = config.icon;
              const isExpanded = expandedIds.has(alert.id);

              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className={`p-4 ${config.bgColor} border-l-4 ${config.borderColor}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${config.iconBg} flex-shrink-0`}>
                      <Icon className={`w-4 h-4 ${config.textColor}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-medium text-white text-sm">
                            {alert.title}
                          </h4>
                          {alert.asset && (
                            <span className="text-xs text-neutral-500">
                              {alert.asset}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-neutral-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTimeAgo(new Date(alert.createdAt))}
                          </span>
                          <button
                            onClick={() => handleDismiss(alert.id)}
                            className="p-1 rounded-md hover:bg-neutral-700/50 text-neutral-500 hover:text-white transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className={`text-sm text-neutral-300 mt-1 ${!isExpanded && "line-clamp-2"}`}>
                        {alert.message}
                      </p>

                      {alert.message.length > 100 && (
                        <button
                          onClick={() => toggleExpanded(alert.id)}
                          className="text-xs text-[#2196F3] mt-1 hover:underline"
                        >
                          {isExpanded ? "Show less" : "Show more"}
                        </button>
                      )}

                      {alert.actionRequired && alert.actionLabel && (
                        <div className="mt-3">
                          <Button
                            size="sm"
                            onClick={() => handleAction(alert)}
                            className={`${
                              alert.type === "critical"
                                ? "bg-[#F44336] hover:bg-[#D32F2F]"
                                : alert.type === "warning"
                                  ? "bg-[#FF9800] hover:bg-[#F57C00] text-neutral-900"
                                  : "bg-[#2196F3] hover:bg-[#1976D2]"
                            }`}
                          >
                            {alert.actionLabel}
                            {alert.actionUrl ? (
                              <ExternalLink className="w-3 h-3 ml-1" />
                            ) : (
                              <ChevronRight className="w-3 h-3 ml-1" />
                            )}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {alerts.length > maxVisible && (
          <div className="p-4 text-center border-t border-neutral-800">
            <Button variant="ghost" size="sm" className="text-[#2196F3]">
              View All {alerts.length} Alerts
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default AlertsPanel;
