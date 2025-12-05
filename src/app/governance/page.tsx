"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Vote,
  Users,
  FileText,
  TrendingUp,
  Plus,
  Filter,
  Search,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { ProposalCard } from "@/components/governance/ProposalCard";
import { CreateProposal } from "@/components/governance/CreateProposal";
import { DelegationPanel } from "@/components/governance/DelegationPanel";
import { cn } from "@/components/ui/utils";
import {
  Proposal,
  ProposalStatus,
  GovernanceStats,
  Delegate,
  CreateProposalForm,
} from "@/lib/types/governance";

// Mock data
const mockStats: GovernanceStats = {
  totalProposals: 47,
  activeProposals: 3,
  passedProposals: 32,
  rejectedProposals: 12,
  totalVotingPower: 125000000,
  userVotingPower: 75000,
  participationRate: 68.5,
  averageTurnout: 42.3,
};

const mockProposals: Proposal[] = [
  {
    id: "1",
    title: "Increase Staking Rewards by 2% for Platinum Tier",
    summary:
      "This proposal aims to increase the staking rewards for Platinum tier members from 3% to 5% bonus yield to incentivize long-term holding and reduce token velocity.",
    description: "Full description here...",
    proposer: {
      address: "0x1234567890abcdef1234567890abcdef12345678",
      name: "CryptoWhale.eth",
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
    discussion: [],
  },
  {
    id: "2",
    title: "Treasury Allocation for Developer Grants Program",
    summary:
      "Allocate 500,000 VDH from the treasury to fund a developer grants program for building ecosystem tools and integrations.",
    description: "Full description here...",
    proposer: {
      address: "0xabcdef1234567890abcdef1234567890abcdef12",
      name: "DevDAO",
    },
    type: "treasury",
    status: "active",
    createdAt: new Date("2024-09-28"),
    startDate: new Date("2024-09-29"),
    endDate: new Date("2024-10-06"),
    votesFor: 38000000,
    votesAgainst: 22000000,
    votesAbstain: 8000000,
    totalVotes: 234,
    quorum: 68000000,
    quorumRequired: 12500000,
    discussion: [{ id: "1", proposalId: "2", author: { address: "0x123" }, content: "Great idea!", createdAt: new Date(), likes: 5, replies: [] }],
  },
  {
    id: "3",
    title: "Reduce Transaction Fee to 0.2%",
    summary:
      "Proposal to reduce the platform transaction fee from 0.3% to 0.2% to remain competitive with other platforms.",
    description: "Full description here...",
    proposer: {
      address: "0x9876543210fedcba9876543210fedcba98765432",
    },
    type: "parameter",
    status: "passed",
    createdAt: new Date("2024-09-15"),
    startDate: new Date("2024-09-16"),
    endDate: new Date("2024-09-23"),
    votesFor: 72000000,
    votesAgainst: 15000000,
    votesAbstain: 5000000,
    totalVotes: 312,
    quorum: 92000000,
    quorumRequired: 12500000,
    discussion: [],
  },
  {
    id: "4",
    title: "Add Support for Layer 2 Networks",
    summary:
      "Implement support for Arbitrum and Optimism to reduce gas costs for users.",
    description: "Full description here...",
    proposer: {
      address: "0xfedcba9876543210fedcba9876543210fedcba98",
      name: "TechLead.eth",
    },
    type: "upgrade",
    status: "rejected",
    createdAt: new Date("2024-09-01"),
    startDate: new Date("2024-09-02"),
    endDate: new Date("2024-09-09"),
    votesFor: 25000000,
    votesAgainst: 48000000,
    votesAbstain: 12000000,
    totalVotes: 189,
    quorum: 85000000,
    quorumRequired: 12500000,
    discussion: [],
  },
];

const mockDelegates: Delegate[] = [
  {
    address: "0x1234567890abcdef1234567890abcdef12345678",
    name: "CryptoWhale.eth",
    bio: "Long-term VIDDHANA supporter focused on sustainable growth",
    votingPower: 15000000,
    delegatorsCount: 234,
    proposalsCreated: 5,
    votesParticipated: 42,
    participationRate: 95,
  },
  {
    address: "0xabcdef1234567890abcdef1234567890abcdef12",
    name: "DevDAO",
    bio: "Developer collective building on VIDDHANA",
    votingPower: 8500000,
    delegatorsCount: 156,
    proposalsCreated: 3,
    votesParticipated: 38,
    participationRate: 88,
  },
  {
    address: "0x9876543210fedcba9876543210fedcba98765432",
    name: "GovernanceGuru",
    bio: "Active governance participant since day one",
    votingPower: 5200000,
    delegatorsCount: 89,
    proposalsCreated: 8,
    votesParticipated: 47,
    participationRate: 100,
  },
];

type TabType = "active" | "passed" | "rejected" | "all";

export default function GovernancePage() {
  const [stats] = useState<GovernanceStats>(mockStats);
  const [proposals] = useState<Proposal[]>(mockProposals);
  const [delegates] = useState<Delegate[]>(mockDelegates);
  const [activeTab, setActiveTab] = useState<TabType>("active");
  const [showCreateProposal, setShowCreateProposal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toString();
  };

  const filterProposals = (status: TabType) => {
    let filtered = proposals;
    if (status !== "all") {
      filtered = proposals.filter((p) => p.status === status);
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.summary.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  };

  const handleCreateProposal = async (form: CreateProposalForm) => {
    console.log("Creating proposal:", form);
    await new Promise((r) => setTimeout(r, 2000));
    setShowCreateProposal(false);
  };

  const handleDelegate = async (address: string) => {
    console.log("Delegating to:", address);
    await new Promise((r) => setTimeout(r, 2000));
  };

  const handleUndelegate = async () => {
    console.log("Undelegating");
    await new Promise((r) => setTimeout(r, 2000));
  };

  const handleProposalClick = (id: string) => {
    window.location.href = `/governance/${id}`;
  };

  const tabs: { id: TabType; label: string; count: number }[] = [
    { id: "active", label: "Active", count: stats.activeProposals },
    { id: "passed", label: "Passed", count: stats.passedProposals },
    { id: "rejected", label: "Rejected", count: stats.rejectedProposals },
    { id: "all", label: "All", count: stats.totalProposals },
  ];

  const statCards = [
    {
      title: "Total Proposals",
      value: stats.totalProposals,
      icon: FileText,
      color: "#2196F3",
    },
    {
      title: "Your Voting Power",
      value: formatNumber(stats.userVotingPower),
      subValue: "VDH",
      icon: Vote,
      color: "#FFD700",
    },
    {
      title: "Participation Rate",
      value: `${stats.participationRate}%`,
      icon: Users,
      color: "#00C853",
    },
    {
      title: "Average Turnout",
      value: `${stats.averageTurnout}%`,
      icon: TrendingUp,
      color: "#9C27B0",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2196F3] to-[#1565C0] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Governance</h1>
              <p className="text-blue-100">
                Participate in VIDDHANA protocol governance and shape the future
              </p>
            </div>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setShowCreateProposal(true)}
              leftIcon={<Plus className="w-5 h-5" />}
              className="bg-white text-[#2196F3] hover:bg-blue-50"
            >
              Create Proposal
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 -mt-16">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="elevated">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-1">
                        {stat.title}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                          {stat.value}
                        </p>
                        {stat.subValue && (
                          <span className="text-sm text-neutral-500">
                            {stat.subValue}
                          </span>
                        )}
                      </div>
                    </div>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${stat.color}20` }}
                    >
                      <stat.icon
                        className="w-6 h-6"
                        style={{ color: stat.color }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Create Proposal Modal/Section */}
        {showCreateProposal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <CreateProposal
              userStake={stats.userVotingPower}
              onSubmit={handleCreateProposal}
              onCancel={() => setShowCreateProposal(false)}
            />
          </motion.div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Proposals Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs and Search */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                      activeTab === tab.id
                        ? "bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm"
                        : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                    )}
                  >
                    {tab.label}
                    <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-neutral-200 dark:bg-neutral-600">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search proposals..."
                  className={cn(
                    "pl-10 pr-4 py-2 rounded-xl w-full sm:w-64",
                    "bg-white dark:bg-neutral-800",
                    "border border-neutral-200 dark:border-neutral-700",
                    "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                    "placeholder:text-neutral-400",
                    "transition-all duration-200"
                  )}
                />
              </div>
            </div>

            {/* Proposals List */}
            <div className="space-y-4">
              {filterProposals(activeTab).length > 0 ? (
                filterProposals(activeTab).map((proposal, index) => (
                  <motion.div
                    key={proposal.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ProposalCard
                      proposal={proposal}
                      onClick={() => handleProposalClick(proposal.id)}
                    />
                  </motion.div>
                ))
              ) : (
                <Card variant="default">
                  <CardContent className="py-12 text-center">
                    <FileText className="w-12 h-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                      No Proposals Found
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400">
                      {searchQuery
                        ? "Try a different search term"
                        : `No ${activeTab === "all" ? "" : activeTab} proposals yet`}
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Delegation Panel */}
            <DelegationPanel
              userVotingPower={stats.userVotingPower}
              currentDelegation={null}
              delegates={delegates}
              onDelegate={handleDelegate}
              onUndelegate={handleUndelegate}
            />

            {/* Governance Info */}
            <Card variant="outlined">
              <CardHeader title="How Governance Works" />
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#2196F3]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-[#2196F3]">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-white">
                        Stake VDH
                      </p>
                      <p>Stake tokens to gain voting power</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#2196F3]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-[#2196F3]">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-white">
                        Vote or Delegate
                      </p>
                      <p>Vote directly or delegate to a representative</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#2196F3]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-[#2196F3]">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-neutral-900 dark:text-white">
                        Create Proposals
                      </p>
                      <p>Platinum tier can submit proposals</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Voting Period</span>
                    <span className="font-medium">7 days</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-neutral-500">Quorum Required</span>
                    <span className="font-medium">10%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-neutral-500">Min. Stake to Propose</span>
                    <span className="font-medium">250K VDH</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
