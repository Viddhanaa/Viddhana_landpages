"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ThumbsUp,
  ThumbsDown,
  MinusCircle,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import { VoteOption, Proposal } from "@/lib/types/governance";

interface VotingPanelProps {
  proposal: Proposal;
  userVotingPower: number;
  userCurrentVote?: VoteOption | null;
  onVote: (option: VoteOption, reason?: string) => Promise<void>;
}

const voteOptions: {
  value: VoteOption;
  label: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  borderColor: string;
}[] = [
  {
    value: "for",
    label: "Vote For",
    icon: ThumbsUp,
    color: "text-[#00C853]",
    bgColor: "bg-[#00C853]/10",
    borderColor: "border-[#00C853]",
  },
  {
    value: "against",
    label: "Vote Against",
    icon: ThumbsDown,
    color: "text-[#F44336]",
    bgColor: "bg-[#F44336]/10",
    borderColor: "border-[#F44336]",
  },
  {
    value: "abstain",
    label: "Abstain",
    icon: MinusCircle,
    color: "text-neutral-500",
    bgColor: "bg-neutral-100 dark:bg-neutral-800",
    borderColor: "border-neutral-400",
  },
];

export function VotingPanel({
  proposal,
  userVotingPower,
  userCurrentVote,
  onVote,
}: VotingPanelProps) {
  const [selectedOption, setSelectedOption] = useState<VoteOption | null>(
    userCurrentVote || null
  );
  const [reason, setReason] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasVoted, setHasVoted] = useState(!!userCurrentVote);

  const isVotingActive = proposal.status === "active";
  const now = new Date();
  const endDate = new Date(proposal.endDate);
  const isExpired = now >= endDate;

  const handleVote = async () => {
    if (!selectedOption) return;

    setIsSubmitting(true);
    try {
      await onVote(selectedOption, reason || undefined);
      setHasVoted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toLocaleString();
  };

  const totalVotes = proposal.votesFor + proposal.votesAgainst + proposal.votesAbstain;
  const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0;
  const againstPercentage =
    totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0;
  const abstainPercentage =
    totalVotes > 0 ? (proposal.votesAbstain / totalVotes) * 100 : 0;

  if (!isVotingActive || isExpired) {
    return (
      <Card variant="default">
        <CardHeader title="Voting Results" />
        <CardContent className="space-y-4">
          <div className="space-y-3">
            {/* For */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-[#00C853] font-medium flex items-center gap-1">
                  <ThumbsUp className="w-4 h-4" />
                  For
                </span>
                <span className="text-neutral-600 dark:text-neutral-400">
                  {formatNumber(proposal.votesFor)} ({forPercentage.toFixed(1)}%)
                </span>
              </div>
              <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${forPercentage}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-[#00C853]"
                />
              </div>
            </div>

            {/* Against */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-[#F44336] font-medium flex items-center gap-1">
                  <ThumbsDown className="w-4 h-4" />
                  Against
                </span>
                <span className="text-neutral-600 dark:text-neutral-400">
                  {formatNumber(proposal.votesAgainst)} (
                  {againstPercentage.toFixed(1)}%)
                </span>
              </div>
              <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${againstPercentage}%` }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="h-full bg-[#F44336]"
                />
              </div>
            </div>

            {/* Abstain */}
            <div>
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-neutral-500 font-medium flex items-center gap-1">
                  <MinusCircle className="w-4 h-4" />
                  Abstain
                </span>
                <span className="text-neutral-600 dark:text-neutral-400">
                  {formatNumber(proposal.votesAbstain)} (
                  {abstainPercentage.toFixed(1)}%)
                </span>
              </div>
              <div className="h-3 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${abstainPercentage}%` }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="h-full bg-neutral-400"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-500">Total Votes</span>
              <span className="font-semibold text-neutral-900 dark:text-white">
                {formatNumber(totalVotes)} VDH
              </span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-neutral-500">Quorum</span>
              <span
                className={cn(
                  "font-semibold",
                  proposal.quorum >= proposal.quorumRequired
                    ? "text-[#00C853]"
                    : "text-[#F44336]"
                )}
              >
                {((proposal.quorum / proposal.quorumRequired) * 100).toFixed(1)}%
                reached
              </span>
            </div>
          </div>

          {userCurrentVote && (
            <div className="p-3 rounded-lg bg-[#2196F3]/10 border border-[#2196F3]/20">
              <div className="flex items-center gap-2 text-sm text-[#2196F3]">
                <CheckCircle className="w-4 h-4" />
                <span>
                  You voted{" "}
                  <span className="font-semibold capitalize">{userCurrentVote}</span>
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="default">
      <CardHeader
        title="Cast Your Vote"
        subtitle={`Voting power: ${formatNumber(userVotingPower)} VDH`}
      />
      <CardContent className="space-y-4">
        {userVotingPower === 0 ? (
          <div className="p-4 rounded-lg bg-[#FF9800]/10 border border-[#FF9800]/20">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#FF9800] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-neutral-900 dark:text-white">
                  No Voting Power
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  You need to stake VDH tokens to participate in governance voting.
                </p>
              </div>
            </div>
          </div>
        ) : hasVoted ? (
          <div className="p-4 rounded-lg bg-[#00C853]/10 border border-[#00C853]/20">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-[#00C853]" />
              <div>
                <p className="font-medium text-neutral-900 dark:text-white">
                  Vote Submitted
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  You voted{" "}
                  <span className="font-semibold capitalize">{selectedOption}</span>{" "}
                  with {formatNumber(userVotingPower)} VDH
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Vote Options */}
            <div className="space-y-2">
              {voteOptions.map((option) => (
                <motion.button
                  key={option.value}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setSelectedOption(option.value)}
                  className={cn(
                    "w-full p-4 rounded-xl border-2 transition-all duration-200",
                    "flex items-center gap-3",
                    selectedOption === option.value
                      ? cn(option.borderColor, option.bgColor)
                      : "border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600"
                  )}
                >
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      option.bgColor
                    )}
                  >
                    <option.icon className={cn("w-5 h-5", option.color)} />
                  </div>
                  <span
                    className={cn(
                      "font-medium",
                      selectedOption === option.value
                        ? option.color
                        : "text-neutral-700 dark:text-neutral-300"
                    )}
                  >
                    {option.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Reason (optional) */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                Reason (optional)
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Share your reasoning for this vote..."
                rows={3}
                className={cn(
                  "w-full px-4 py-3 rounded-xl resize-none",
                  "bg-neutral-50 dark:bg-neutral-800",
                  "border-2 border-neutral-200 dark:border-neutral-700",
                  "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                  "placeholder:text-neutral-400",
                  "transition-all duration-200"
                )}
              />
            </div>
          </>
        )}
      </CardContent>
      {!hasVoted && userVotingPower > 0 && (
        <CardFooter>
          <Button
            variant="primary"
            fullWidth
            size="lg"
            onClick={handleVote}
            isLoading={isSubmitting}
            loadingText="Submitting Vote..."
            disabled={!selectedOption}
            className="bg-[#2196F3] hover:bg-[#1976D2]"
          >
            Submit Vote
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

export default VotingPanel;
