/**
 * @fileoverview Staking hook for VIDDHANA platform
 * @description Manages VDH token staking operations
 */

import { useState, useCallback, useMemo } from 'react';
import { useAccount } from 'wagmi';
import { calculateStakingRewards } from '../utils/calculations';
import { STAKING_TIERS, StakeTierName, BASE_APY } from '../types/staking';

export interface StakePosition {
  id: string;
  amount: number;
  tier: StakeTierName | null;
  lockDuration: number;
  startDate: Date;
  endDate: Date;
  rewards: number;
  apy: number;
  isActive: boolean;
  isUnlocked: boolean;
}

export interface StakingStats {
  totalStaked: number;
  totalRewards: number;
  pendingRewards: number;
  currentTier: StakeTierName | null;
  apy: number;
  positions: StakePosition[];
}

export interface UseStakingReturn {
  stats: StakingStats;
  positions: StakePosition[];
  isLoading: boolean;
  error: Error | null;
  stake: (amount: number, lockDuration: number) => Promise<boolean>;
  unstake: (positionId: string) => Promise<boolean>;
  claimRewards: () => Promise<boolean>;
  compound: () => Promise<boolean>;
  getTierForAmount: (amount: number) => StakeTierName | null;
  calculateRewards: (amount: number, duration: number) => number;
}

const DEFAULT_STATS: StakingStats = {
  totalStaked: 0,
  totalRewards: 0,
  pendingRewards: 0,
  currentTier: null,
  apy: BASE_APY,
  positions: [],
};

/** Helper to find tier from STAKING_TIERS array by amount */
function findTierForAmount(amount: number): { tier: StakeTierName | null; tierData: typeof STAKING_TIERS[0] | null } {
  // Sort by requiredStake descending to find highest qualifying tier
  const sortedTiers = [...STAKING_TIERS].sort((a, b) => b.requiredStake - a.requiredStake);
  for (const tierData of sortedTiers) {
    if (amount >= tierData.requiredStake) {
      return { tier: tierData.name, tierData };
    }
  }
  return { tier: null, tierData: null };
}

export function useStaking(): UseStakingReturn {
  const { isConnected } = useAccount();
  const [stats, setStats] = useState<StakingStats>(DEFAULT_STATS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const positions = useMemo(() => stats.positions, [stats.positions]);

  const getTierForAmount = useCallback((amount: number): StakeTierName | null => {
    return findTierForAmount(amount).tier;
  }, []);

  const calculateRewardsInternal = useCallback((amount: number, duration: number): number => {
    const { tierData } = findTierForAmount(amount);
    const apy = BASE_APY + (tierData?.yieldBonus ?? 0);
    return calculateStakingRewards(amount, apy, duration);
  }, []);

  const stake = useCallback(async (amount: number, lockDuration: number): Promise<boolean> => {
    if (!isConnected) {
      setError(new Error('Wallet not connected'));
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { tier, tierData } = findTierForAmount(amount);
      const apy = BASE_APY + (tierData?.yieldBonus ?? 0);
      const now = new Date();
      const endDate = new Date(now.getTime() + lockDuration * 24 * 60 * 60 * 1000);
      
      const newPosition: StakePosition = {
        id: `stake_${Date.now()}`,
        amount,
        tier,
        lockDuration,
        startDate: now,
        endDate,
        rewards: 0,
        apy,
        isActive: true,
        isUnlocked: false,
      };

      setStats(prev => ({
        ...prev,
        totalStaked: prev.totalStaked + amount,
        currentTier: getTierForAmount(prev.totalStaked + amount),
        positions: [...prev.positions, newPosition],
      }));

      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Staking failed'));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [isConnected, getTierForAmount]);

  const unstake = useCallback(async (positionId: string): Promise<boolean> => {
    if (!isConnected) {
      setError(new Error('Wallet not connected'));
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const position = stats.positions.find(p => p.id === positionId);
      if (!position) {
        throw new Error('Position not found');
      }

      setStats(prev => ({
        ...prev,
        totalStaked: prev.totalStaked - position.amount,
        positions: prev.positions.filter(p => p.id !== positionId),
      }));

      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unstaking failed'));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [isConnected, stats.positions]);

  const claimRewards = useCallback(async (): Promise<boolean> => {
    if (!isConnected) {
      setError(new Error('Wallet not connected'));
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      setStats(prev => ({
        ...prev,
        totalRewards: prev.totalRewards + prev.pendingRewards,
        pendingRewards: 0,
      }));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Claim failed'));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [isConnected]);

  const compound = useCallback(async (): Promise<boolean> => {
    if (!isConnected) {
      setError(new Error('Wallet not connected'));
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      setStats(prev => ({
        ...prev,
        totalStaked: prev.totalStaked + prev.pendingRewards,
        pendingRewards: 0,
      }));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Compound failed'));
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [isConnected]);

  return {
    stats,
    positions,
    isLoading,
    error,
    stake,
    unstake,
    claimRewards,
    compound,
    getTierForAmount,
    calculateRewards: calculateRewardsInternal,
  };
}

export default useStaking;
