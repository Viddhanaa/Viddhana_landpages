"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Activity,
  Wrench,
  Shield,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Calendar,
  Gauge,
} from "lucide-react";
import { DePINStatus } from "@/lib/types/rwa";
import { cn } from "@/components/ui/utils";

interface DePINVerificationProps {
  status: DePINStatus;
  assetName: string;
}

export const DePINVerification: React.FC<DePINVerificationProps> = ({
  status,
  assetName,
}) => {
  const getPerformanceColor = (score: number) => {
    if (score >= 90) return "text-[#4CAF50]";
    if (score >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  const getPerformanceBg = (score: number) => {
    if (score >= 90) return "bg-[#4CAF50]";
    if (score >= 70) return "bg-yellow-500";
    return "bg-red-500";
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const verificationItems = [
    {
      icon: MapPin,
      title: "Location Verified",
      status: status.locationVerified,
      details: status.locationDetails,
      statusText: status.locationVerified ? "Verified" : "Pending",
    },
    {
      icon: Activity,
      title: "Performance Score",
      status: status.performanceScore >= 70,
      details: `Uptime: ${status.performanceMetrics.uptime}% | Efficiency: ${status.performanceMetrics.efficiency}%`,
      statusText: `${status.performanceScore}/100`,
      customStatus: (
        <div className={cn("font-bold", getPerformanceColor(status.performanceScore))}>
          {status.performanceScore}/100
        </div>
      ),
    },
    {
      icon: Wrench,
      title: "Maintenance Status",
      status: true,
      details: `Last: ${formatDate(status.lastMaintenanceDate)} | Next: ${formatDate(status.nextMaintenanceDate)}`,
      statusText: "Up to date",
    },
    {
      icon: Shield,
      title: "Insurance Coverage",
      status: true,
      details: `${status.insuranceProvider} | Expires: ${formatDate(status.insuranceExpiryDate)}`,
      statusText: formatCurrency(status.insuranceCoverage),
    },
  ];

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#9C27B0]" />
            DePIN Verification
          </h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
            <span className="text-sm text-[#4CAF50]">Live Data</span>
          </div>
        </div>
      </div>

      {/* Overall Performance Score */}
      <div className="p-4 border-b border-neutral-800">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-neutral-400">Overall Score</span>
          <span className={cn("text-2xl font-bold", getPerformanceColor(status.performanceScore))}>
            {status.performanceScore}%
          </span>
        </div>
        <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${status.performanceScore}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={cn("h-full rounded-full", getPerformanceBg(status.performanceScore))}
          />
        </div>
      </div>

      {/* Verification Items */}
      <div className="p-4 space-y-4">
        {verificationItems.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3"
          >
            {/* Icon */}
            <div
              className={cn(
                "p-2 rounded-lg flex-shrink-0",
                item.status ? "bg-[#4CAF50]/20" : "bg-yellow-500/20"
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5",
                  item.status ? "text-[#4CAF50]" : "text-yellow-500"
                )}
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">{item.title}</span>
                {item.customStatus || (
                  <div className="flex items-center gap-1">
                    {item.status ? (
                      <CheckCircle2 className="w-4 h-4 text-[#4CAF50]" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                    )}
                    <span
                      className={cn(
                        "text-sm font-medium",
                        item.status ? "text-[#4CAF50]" : "text-yellow-500"
                      )}
                    >
                      {item.statusText}
                    </span>
                  </div>
                )}
              </div>
              <p className="text-xs text-neutral-400 mt-1 line-clamp-2">{item.details}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Real-time Metrics */}
      <div className="p-4 border-t border-neutral-800">
        <div className="flex items-center gap-2 mb-3">
          <Gauge className="w-4 h-4 text-[#9C27B0]" />
          <span className="text-sm font-medium text-white">Real-time Metrics</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-neutral-800/50 rounded-lg p-3 text-center">
            <p className="text-xs text-neutral-400">Uptime</p>
            <p className="text-lg font-bold text-[#4CAF50]">
              {status.performanceMetrics.uptime}%
            </p>
          </div>
          <div className="bg-neutral-800/50 rounded-lg p-3 text-center">
            <p className="text-xs text-neutral-400">Efficiency</p>
            <p className="text-lg font-bold text-[#9C27B0]">
              {status.performanceMetrics.efficiency}%
            </p>
          </div>
          <div className="bg-neutral-800/50 rounded-lg p-3 text-center">
            <p className="text-xs text-neutral-400">Output</p>
            <p className="text-xs font-bold text-white mt-1">
              {status.performanceMetrics.lastOutput.split(" ")[0]}
            </p>
          </div>
        </div>
      </div>

      {/* Last Audit Info */}
      <div className="p-4 border-t border-neutral-800">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-neutral-400">
            <Calendar className="w-4 h-4" />
            <span>Last Audit: {formatDate(status.lastAuditDate)}</span>
          </div>
          <span className="text-neutral-300">{status.auditor}</span>
        </div>
      </div>

      {/* View Dashboard Link */}
      <div className="p-4 border-t border-neutral-800">
        <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#9C27B0]/20 hover:bg-[#9C27B0]/30 rounded-lg text-[#9C27B0] font-medium transition-colors">
          <ExternalLink className="w-4 h-4" />
          View Real-time Dashboard
        </button>
      </div>
    </div>
  );
};

export default DePINVerification;
