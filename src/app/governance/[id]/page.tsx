"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  ExternalLink,
  Share2,
  MessageSquare,
  Users,
  Calendar,
  AlertCircle,
  Send,
  ThumbsUp,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { VotingPanel } from "@/components/governance/VotingPanel";
import { cn } from "@/components/ui/utils";
import {
  Proposal,
  ProposalStatus,
  VoteOption,
  DiscussionComment,
} from "@/lib/types/governance";

// Mock proposal data
const mockProposal: Proposal = {
  id: "1",
  title: "Increase Staking Rewards by 2% for Platinum Tier",
  summary:
    "This proposal aims to increase the staking rewards for Platinum tier members from 3% to 5% bonus yield to incentivize long-term holding and reduce token velocity.",
  description: `
## Motivation

The current staking reward structure provides a 3% bonus yield for Platinum tier members. While this has been effective in attracting initial stakers, we've observed that many users are unstaking after short periods, leading to high token velocity and price volatility.

## Proposal

We propose to increase the Platinum tier bonus yield from 3% to 5%. This 2% increase is designed to:

1. **Incentivize longer lock periods** - Higher rewards encourage users to stake for extended periods
2. **Reduce token velocity** - With better rewards, fewer tokens will be actively traded
3. **Reward loyal holders** - Our most committed community members deserve better recognition
4. **Maintain competitive advantage** - Other platforms offer similar or higher rates

## Implementation

The change would be implemented through a parameter update to the StakingRewards contract:
- Update \`platinumBonusRate\` from 300 (3%) to 500 (5%)
- Effective immediately upon proposal execution

## Risk Assessment

- **Treasury Impact**: Estimated additional 50,000 VDH monthly in rewards
- **Inflation**: Minimal impact due to already planned emissions
- **Security**: No smart contract changes required, only parameter update

## Timeline

- Voting Period: 7 days
- Implementation: Immediate upon passing
- Monitoring: 30-day review period
  `,
  proposer: {
    address: "0x1234567890abcdef1234567890abcdef12345678",
    name: "CryptoWhale.eth",
    avatar: undefined,
  },
  type: "parameter",
  status: "active",
  createdAt: new Date("2024-10-01"),
  startDate: new Date("2024-10-02"),
  endDate: new Date("2024-10-09"),
  votesFor: 45000000,
  votesAgainst: 12000000,
  votesAbstain: 3000000,
  totalVotes: 156,
  quorum: 60000000,
  quorumRequired: 12500000,
  executionActions: [
    {
      id: "1",
      type: "parameterChange",
      target: "0xStakingRewardsContract",
      description: "Update platinumBonusRate from 300 to 500",
    },
  ],
  discussion: [
    {
      id: "1",
      proposalId: "1",
      author: {
        address: "0xabc123",
        name: "DeFiMaster",
      },
      content:
        "This is a great proposal! The increased rewards will definitely help with retention. I've been a Platinum holder for 6 months and this would make my stake even more valuable.",
      createdAt: new Date("2024-10-02T10:30:00"),
      likes: 24,
      replies: [
        {
          id: "1-1",
          proposalId: "1",
          author: {
            address: "0xdef456",
            name: "TokenAnalyst",
          },
          content:
            "Agreed! The math checks out too. 2% additional yield for the commitment level required makes sense.",
          createdAt: new Date("2024-10-02T11:15:00"),
          likes: 8,
          replies: [],
        },
      ],
    },
    {
      id: "2",
      proposalId: "1",
      author: {
        address: "0xghi789",
      },
      content:
        "What about the impact on lower tiers? Will they also see increases in the future?",
      createdAt: new Date("2024-10-02T14:45:00"),
      likes: 12,
      replies: [],
    },
  ],
};

export default function ProposalDetailPage() {
  const params = useParams();
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [userVotingPower] = useState(75000);
  const [userVote, setUserVote] = useState<VoteOption | null>(null);
  const [newComment, setNewComment] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);

  useEffect(() => {
    // In real app, fetch proposal by ID
    setProposal(mockProposal);
  }, [params.id]);

  if (!proposal) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[#2196F3] border-t-transparent rounded-full" />
      </div>
    );
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toLocaleString();
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTimeRemaining = () => {
    const now = new Date();
    const end = new Date(proposal.endDate);
    const diff = end.getTime() - now.getTime();

    if (diff <= 0) return "Voting ended";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days} days, ${hours} hours remaining`;
    if (hours > 0) return `${hours} hours, ${minutes} minutes remaining`;
    return `${minutes} minutes remaining`;
  };

  const statusConfig: Record<
    ProposalStatus,
    { icon: React.ElementType; color: string; bgColor: string; label: string }
  > = {
    draft: {
      icon: AlertCircle,
      color: "text-neutral-500",
      bgColor: "bg-neutral-100",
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
      bgColor: "bg-neutral-100",
      label: "Cancelled",
    },
  };

  const status = statusConfig[proposal.status];
  const StatusIcon = status.icon;

  const handleVote = async (option: VoteOption, reason?: string) => {
    console.log("Voting:", option, reason);
    await new Promise((r) => setTimeout(r, 2000));
    setUserVote(option);
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return;
    setIsSubmittingComment(true);
    await new Promise((r) => setTimeout(r, 1000));
    // Add comment logic here
    setNewComment("");
    setIsSubmittingComment(false);
  };

  const renderComment = (comment: DiscussionComment, depth = 0) => (
    <div
      key={comment.id}
      className={cn("relative", depth > 0 && "ml-8 mt-4")}
    >
      {depth > 0 && (
        <div className="absolute left-[-20px] top-0 bottom-0 w-[2px] bg-neutral-200 dark:bg-neutral-700" />
      )}
      <div className="flex gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2196F3] to-[#1976D2] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
          {comment.author.name?.[0] || comment.author.address.slice(0, 2)}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-neutral-900 dark:text-white">
              {comment.author.name ||
                `${comment.author.address.slice(0, 6)}...${comment.author.address.slice(-4)}`}
            </span>
            <span className="text-xs text-neutral-500">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-neutral-700 dark:text-neutral-300 text-sm mb-2">
            {comment.content}
          </p>
          <div className="flex items-center gap-4 text-sm">
            <button className="flex items-center gap-1 text-neutral-500 hover:text-[#2196F3] transition-colors">
              <Heart className="w-4 h-4" />
              <span>{comment.likes}</span>
            </button>
            <button className="text-neutral-500 hover:text-[#2196F3] transition-colors">
              Reply
            </button>
          </div>
        </div>
      </div>
      {comment.replies?.map((reply) => renderComment(reply, depth + 1))}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2196F3] to-[#1565C0] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button
            onClick={() => (window.location.href = "/governance")}
            className="flex items-center gap-2 text-blue-100 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Governance</span>
          </button>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
                    status.bgColor,
                    status.color
                  )}
                >
                  <StatusIcon className="w-4 h-4" />
                  {status.label}
                </span>
                <span className="text-sm text-blue-200 bg-blue-500/30 px-2 py-1 rounded-full">
                  {proposal.type.charAt(0).toUpperCase() + proposal.type.slice(1)}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-3">
                {proposal.title}
              </h1>
              <p className="text-blue-100">{proposal.summary}</p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
                leftIcon={<Share2 className="w-4 h-4" />}
              >
                Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
                leftIcon={<ExternalLink className="w-4 h-4" />}
              >
                Etherscan
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Countdown Banner */}
        {proposal.status === "active" && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-xl bg-gradient-to-r from-[#2196F3]/10 to-[#FFD700]/10 border border-[#2196F3]/20 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#2196F3]" />
              <span className="font-medium text-neutral-900 dark:text-white">
                {getTimeRemaining()}
              </span>
            </div>
            <div className="text-sm text-neutral-500">
              Ends: {formatDate(proposal.endDate)}
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Proposal Details */}
            <Card variant="default">
              <CardHeader title="Proposal Details" />
              <CardContent>
                <div className="prose prose-neutral dark:prose-invert max-w-none">
                  <div
                    className="text-neutral-700 dark:text-neutral-300"
                    dangerouslySetInnerHTML={{
                      __html: proposal.description
                        .replace(/## /g, '<h3 class="text-lg font-semibold mt-6 mb-3 text-neutral-900 dark:text-white">')
                        .replace(/\n\n/g, "</p><p class='my-3'>")
                        .replace(/\n- /g, "</p><li class='ml-4'>")
                        .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded text-sm">$1</code>')
                        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"),
                    }}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Execution Actions */}
            {proposal.executionActions && proposal.executionActions.length > 0 && (
              <Card variant="outlined">
                <CardHeader title="Execution Actions" />
                <CardContent>
                  <div className="space-y-3">
                    {proposal.executionActions.map((action, index) => (
                      <div
                        key={action.id}
                        className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <span className="w-6 h-6 rounded-full bg-[#2196F3]/10 flex items-center justify-center text-xs font-bold text-[#2196F3]">
                            {index + 1}
                          </span>
                          <span className="text-sm font-medium text-neutral-900 dark:text-white capitalize">
                            {action.type.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                        </div>
                        <p className="text-sm text-neutral-600 dark:text-neutral-400 ml-9">
                          {action.description}
                        </p>
                        <p className="text-xs font-mono text-neutral-500 mt-2 ml-9">
                          Target: {action.target}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Discussion */}
            <Card variant="default">
              <CardHeader
                title="Discussion"
                subtitle={`${proposal.discussion.length} comments`}
                action={
                  <div className="flex items-center gap-1 text-sm text-neutral-500">
                    <MessageSquare className="w-4 h-4" />
                    <span>{proposal.discussion.length}</span>
                  </div>
                }
              />
              <CardContent className="space-y-6">
                {/* Comment Input */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFC000] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    Y
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share your thoughts on this proposal..."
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
                    <div className="flex justify-end mt-2">
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={handleSubmitComment}
                        isLoading={isSubmittingComment}
                        disabled={!newComment.trim()}
                        rightIcon={<Send className="w-4 h-4" />}
                        className="bg-[#2196F3] hover:bg-[#1976D2]"
                      >
                        Comment
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Comments List */}
                <div className="space-y-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                  {proposal.discussion.length > 0 ? (
                    proposal.discussion.map((comment) => renderComment(comment))
                  ) : (
                    <div className="text-center py-8">
                      <MessageSquare className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-3" />
                      <p className="text-neutral-500">
                        No comments yet. Be the first to share your thoughts!
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Voting Panel */}
            <VotingPanel
              proposal={proposal}
              userVotingPower={userVotingPower}
              userCurrentVote={userVote}
              onVote={handleVote}
            />

            {/* Proposal Info */}
            <Card variant="outlined">
              <CardHeader title="Proposal Info" />
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Proposer</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-neutral-900 dark:text-white">
                      {proposal.proposer.name ||
                        `${proposal.proposer.address.slice(0, 6)}...`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Created</span>
                  <span className="text-neutral-900 dark:text-white">
                    {new Date(proposal.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Voting Start</span>
                  <span className="text-neutral-900 dark:text-white">
                    {new Date(proposal.startDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Voting End</span>
                  <span className="text-neutral-900 dark:text-white">
                    {new Date(proposal.endDate).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  <span className="text-neutral-500">Total Voters</span>
                  <span className="font-medium text-neutral-900 dark:text-white">
                    {proposal.totalVotes}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Quorum Status</span>
                  <span
                    className={cn(
                      "font-medium",
                      proposal.quorum >= proposal.quorumRequired
                        ? "text-[#00C853]"
                        : "text-[#FF9800]"
                    )}
                  >
                    {((proposal.quorum / proposal.quorumRequired) * 100).toFixed(0)}%{" "}
                    {proposal.quorum >= proposal.quorumRequired
                      ? "Reached"
                      : "Needed"}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Related Proposals */}
            <Card variant="outlined">
              <CardHeader title="Related Proposals" />
              <CardContent>
                <div className="space-y-3">
                  <a
                    href="#"
                    className="block p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <p className="font-medium text-sm text-neutral-900 dark:text-white mb-1">
                      Increase Diamond Tier Rewards
                    </p>
                    <p className="text-xs text-neutral-500">Passed - 2 weeks ago</p>
                  </a>
                  <a
                    href="#"
                    className="block p-3 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <p className="font-medium text-sm text-neutral-900 dark:text-white mb-1">
                      Staking Reward Distribution Update
                    </p>
                    <p className="text-xs text-neutral-500">
                      Executed - 1 month ago
                    </p>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
