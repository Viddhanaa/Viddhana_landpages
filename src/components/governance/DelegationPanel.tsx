"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  ArrowRight,
  Search,
  Check,
  X,
  ExternalLink,
  AlertCircle,
  Vote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import { Delegate, Delegation } from "@/lib/types/governance";

interface DelegationPanelProps {
  userVotingPower: number;
  currentDelegation?: Delegation | null;
  delegates: Delegate[];
  onDelegate: (delegateAddress: string) => Promise<void>;
  onUndelegate: () => Promise<void>;
}

export function DelegationPanel({
  userVotingPower,
  currentDelegation,
  delegates,
  onDelegate,
  onUndelegate,
}: DelegationPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDelegate, setSelectedDelegate] = useState<Delegate | null>(null);
  const [customAddress, setCustomAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmUndelegate, setShowConfirmUndelegate] = useState(false);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toLocaleString();
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const filteredDelegates = delegates.filter(
    (d) =>
      d.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelegate = async () => {
    const address = selectedDelegate?.address || customAddress;
    if (!address) return;

    setIsSubmitting(true);
    try {
      await onDelegate(address);
      setSelectedDelegate(null);
      setCustomAddress("");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUndelegate = async () => {
    setIsSubmitting(true);
    try {
      await onUndelegate();
      setShowConfirmUndelegate(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (userVotingPower === 0) {
    return (
      <Card variant="default">
        <CardContent className="py-8 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
            <Vote className="w-6 h-6 text-neutral-400" />
          </div>
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
            No Voting Power
          </h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Stake VDH tokens to gain voting power and delegate to others.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (currentDelegation && currentDelegation.active) {
    return (
      <Card variant="default">
        <CardHeader title="Your Delegation" />
        <CardContent className="space-y-4">
          <div className="p-4 rounded-xl bg-[#2196F3]/10 border border-[#2196F3]/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                Delegated To
              </span>
              <span className="text-xs text-[#00C853] font-medium flex items-center gap-1">
                <Check className="w-3 h-3" />
                Active
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2196F3] to-[#1976D2] flex items-center justify-center text-white font-bold">
                {currentDelegation.delegateName?.[0] ||
                  currentDelegation.delegate.slice(0, 2)}
              </div>
              <div>
                <p className="font-semibold text-neutral-900 dark:text-white">
                  {currentDelegation.delegateName ||
                    formatAddress(currentDelegation.delegate)}
                </p>
                <p className="text-sm text-neutral-500">
                  {formatNumber(currentDelegation.votingPower)} VDH voting power
                </p>
              </div>
            </div>
          </div>

          {showConfirmUndelegate ? (
            <div className="p-4 rounded-xl bg-[#F44336]/10 border border-[#F44336]/20">
              <div className="flex items-start gap-3 mb-4">
                <AlertCircle className="w-5 h-5 text-[#F44336] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-neutral-900 dark:text-white">
                    Remove Delegation?
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                    This will return voting power to your wallet. You can
                    re-delegate at any time.
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowConfirmUndelegate(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleUndelegate}
                  isLoading={isSubmitting}
                  loadingText="Removing..."
                >
                  Remove Delegation
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowConfirmUndelegate(true)}
              leftIcon={<X className="w-4 h-4" />}
              className="text-[#F44336] border-[#F44336] hover:bg-[#F44336]/10"
            >
              Remove Delegation
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="default">
      <CardHeader
        title="Delegate Voting Power"
        subtitle={`${formatNumber(userVotingPower)} VDH available to delegate`}
      />
      <CardContent className="space-y-4">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Delegate your voting power to a trusted representative who will vote on
          your behalf. You can reclaim your voting power at any time.
        </p>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search delegates or enter address..."
            className={cn(
              "w-full pl-10 pr-4 py-3 rounded-xl",
              "bg-neutral-50 dark:bg-neutral-800",
              "border-2 border-neutral-200 dark:border-neutral-700",
              "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
              "placeholder:text-neutral-400",
              "transition-all duration-200"
            )}
          />
        </div>

        {/* Custom Address */}
        {searchQuery.startsWith("0x") && searchQuery.length === 42 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl border-2 border-[#2196F3] bg-[#2196F3]/10"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-500">Custom Address</p>
                <p className="font-mono text-sm text-neutral-900 dark:text-white">
                  {formatAddress(searchQuery)}
                </p>
              </div>
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  setCustomAddress(searchQuery);
                  setSelectedDelegate(null);
                }}
                className="bg-[#2196F3] hover:bg-[#1976D2]"
              >
                Select
              </Button>
            </div>
          </motion.div>
        )}

        {/* Delegate List */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {filteredDelegates.map((delegate) => (
            <motion.button
              key={delegate.address}
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => {
                setSelectedDelegate(delegate);
                setCustomAddress("");
              }}
              className={cn(
                "w-full p-4 rounded-xl border-2 transition-all duration-200 text-left",
                selectedDelegate?.address === delegate.address
                  ? "border-[#2196F3] bg-[#2196F3]/10"
                  : "border-neutral-200 dark:border-neutral-700 hover:border-[#2196F3]/50"
              )}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFC000] flex items-center justify-center text-white font-bold flex-shrink-0">
                  {delegate.name?.[0] || delegate.address.slice(0, 2)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-neutral-900 dark:text-white truncate">
                      {delegate.name || formatAddress(delegate.address)}
                    </p>
                    {selectedDelegate?.address === delegate.address && (
                      <Check className="w-5 h-5 text-[#2196F3] flex-shrink-0" />
                    )}
                  </div>
                  {delegate.bio && (
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-1 mb-2">
                      {delegate.bio}
                    </p>
                  )}
                  <div className="flex items-center gap-4 text-xs text-neutral-500">
                    <span>{formatNumber(delegate.votingPower)} VP</span>
                    <span>{delegate.delegatorsCount} delegators</span>
                    <span>{delegate.participationRate.toFixed(0)}% participation</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
          {filteredDelegates.length === 0 && !searchQuery.startsWith("0x") && (
            <p className="text-center text-sm text-neutral-500 py-4">
              No delegates found. Try a different search or enter a custom address.
            </p>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          variant="primary"
          fullWidth
          size="lg"
          onClick={handleDelegate}
          isLoading={isSubmitting}
          loadingText="Delegating..."
          disabled={!selectedDelegate && !customAddress}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="bg-[#2196F3] hover:bg-[#1976D2]"
        >
          Delegate Voting Power
        </Button>
      </CardFooter>
    </Card>
  );
}

export default DelegationPanel;
