"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  MessageSquare,
  Users,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import { Proposal, ProposalStatus } from "@/lib/types/governance";

interface ProposalCardProps {
  proposal: Proposal;
  onClick?: () => void;
}

const statusConfig: Record<
  ProposalStatus,
  { icon: React.ElementType; color: string; bgColor: string; label: string }
> = {
  draft: {
    icon: AlertCircle,
    color: "text-neutral-500",
    bgColor: "bg-neutral-100 dark:bg-neutral-800",
    label: "Draft",
  },
  active: {
    icon: Clock,
    color: "text-[#2196F3]",
    bgColor: "bg-[#2196F3]/10",
    label: "Active",
  },
  passed: {
    icon: CheckCircle,
    color: "text-[#00C853]",
    bgColor: "bg-[#00C853]/10",
    label: "Passed",
  },
  rejected: {
    icon: XCircle,
    color: "text-[#F44336]",
    bgColor: "bg-[#F44336]/10",
    label: "Rejected",
  },
  executed: {
    icon: CheckCircle,
    color: "text-[#9C27B0]",
    bgColor: "bg-[#9C27B0]/10",
    label: "Executed",
  },
  cancelled: {
    icon: XCircle,
    color: "text-neutral-500",
    bgColor: "bg-neutral-100 dark:bg-neutral-800",
    label: "Cancelled",
  },
};

export function ProposalCard({ proposal, onClick }: ProposalCardProps) {
  const status = statusConfig[proposal.status];
  const StatusIcon = status.icon;

  const totalVotes = proposal.votesFor + proposal.votesAgainst + proposal.votesAbstain;
  const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0;
  const againstPercentage =
    totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0;
  const abstainPercentage =
    totalVotes > 0 ? (proposal.votesAbstain / totalVotes) * 100 : 0;

  const quorumPercentage = Math.min(
    (proposal.quorum / proposal.quorumRequired) * 100,
    100
  );

  const getTimeRemaining = () => {
    const now = new Date();
    const end = new Date(proposal.endDate);
    const diff = end.getTime() - now.getTime();

    if (diff <= 0) return "Ended";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="cursor-pointer"
    >
      <Card
        variant="default"
        hoverable
        className="overflow-hidden hover:border-[#2196F3]/30"
      >
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                    status.bgColor,
                    status.color
                  )}
                >
                  <StatusIcon className="w-3.5 h-3.5" />
                  {status.label}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded-full">
                  {proposal.type.charAt(0).toUpperCase() + proposal.type.slice(1)}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white truncate">
                {proposal.title}
              </h3>
            </div>
            {proposal.status === "active" && (
              <div className="text-right flex-shrink-0 ml-4">
                <p className="text-sm font-medium text-[#2196F3]">
                  {getTimeRemaining()}
                </p>
              </div>
            )}
          </div>

          {/* Summary */}
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
            {proposal.summary}
          </p>

          {/* Voting Progress */}
          <div className="space-y-3 mb-4">
            {/* Vote Bar */}
            <div className="relative h-3 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-[#00C853] transition-all duration-300"
                style={{ width: `${forPercentage}%` }}
              />
              <div
                className="absolute top-0 h-full bg-[#F44336] transition-all duration-300"
                style={{
                  left: `${forPercentage}%`,
                  width: `${againstPercentage}%`,
                }}
              />
              <div
                className="absolute top-0 h-full bg-neutral-400 transition-all duration-300"
                style={{
                  left: `${forPercentage + againstPercentage}%`,
                  width: `${abstainPercentage}%`,
                }}
              />
            </div>

            {/* Vote Counts */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4 text-[#00C853]" />
                  <span className="text-neutral-600 dark:text-neutral-400">
                    {formatNumber(proposal.votesFor)}
                  </span>
                  <span className="text-neutral-400">
                    ({forPercentage.toFixed(1)}%)
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ThumbsDown className="w-4 h-4 text-[#F44336]" />
                  <span className="text-neutral-600 dark:text-neutral-400">
                    {formatNumber(proposal.votesAgainst)}
                  </span>
                  <span className="text-neutral-400">
                    ({againstPercentage.toFixed(1)}%)
                  </span>
                </div>
              </div>
              <div className="text-neutral-500 text-xs">
                Quorum: {quorumPercentage.toFixed(0)}%
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span>{proposal.totalVotes} votes</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4" />
                <span>{proposal.discussion.length} comments</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#2196F3] font-medium">
              <span>View Details</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Proposer */}
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#2196F3] to-[#1976D2] flex items-center justify-center text-white text-xs font-bold">
              {proposal.proposer.name?.[0] ||
                proposal.proposer.address.slice(0, 2)}
            </div>
            <span className="text-sm text-neutral-600 dark:text-neutral-400">
              by{" "}
              <span className="font-medium text-neutral-900 dark:text-white">
                {proposal.proposer.name ||
                  `${proposal.proposer.address.slice(0, 6)}...${proposal.proposer.address.slice(-4)}`}
              </span>
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default ProposalCard;
