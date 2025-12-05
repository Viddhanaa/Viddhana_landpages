// Staking Types for VIDDHANA Platform

export type StakeTierName = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface StakeTier {
  name: StakeTierName;
  requiredStake: number;
  feeDiscount: number; // percentage
  yieldBonus: number; // percentage
  color: string;
  icon: string;
  benefits: string[];
}

export interface LockPeriod {
  id: string;
  days: number;
  label: string;
  multiplier: number; // APY multiplier
}

export interface StakePosition {
  id: string;
  amount: number;
  lockPeriodDays: number;
  startDate: Date;
  endDate: Date;
  apy: number;
  rewardsEarned: number;
  claimedRewards: number;
  status: 'active' | 'unlocked' | 'withdrawn';
}

export interface StakingStats {
  totalStaked: number;
  totalStakedUSD: number;
  yourStake: number;
  yourStakeUSD: number;
  rewardsEarned: number;
  rewardsEarnedUSD: number;
  currentAPY: number;
  currentTier: StakeTierName | null;
  nextTier: StakeTierName | null;
  stakeToNextTier: number;
}

export interface StakingReward {
  id: string;
  amount: number;
  earnedAt: Date;
  claimed: boolean;
  claimedAt?: Date;
  stakePositionId: string;
}

export interface StakingCalculation {
  stakeAmount: number;
  lockPeriodDays: number;
  baseAPY: number;
  tierBonus: number;
  lockMultiplier: number;
  effectiveAPY: number;
  projectedRewards: {
    daily: number;
    weekly: number;
    monthly: number;
    yearly: number;
    atUnlock: number;
  };
  tierUnlocked: StakeTierName | null;
}

// Staking tiers configuration
export const STAKING_TIERS: StakeTier[] = [
  {
    name: 'Bronze',
    requiredStake: 1000,
    feeDiscount: 5,
    yieldBonus: 0.5,
    color: '#CD7F32',
    icon: 'shield',
    benefits: ['5% fee discount', '+0.5% yield bonus', 'Basic governance voting'],
  },
  {
    name: 'Silver',
    requiredStake: 10000,
    feeDiscount: 15,
    yieldBonus: 1.0,
    color: '#C0C0C0',
    icon: 'shield',
    benefits: ['15% fee discount', '+1.0% yield bonus', 'Priority support', 'Early feature access'],
  },
  {
    name: 'Gold',
    requiredStake: 50000,
    feeDiscount: 25,
    yieldBonus: 2.0,
    color: '#FFD700',
    icon: 'crown',
    benefits: ['25% fee discount', '+2.0% yield bonus', 'Exclusive pools access', 'Premium analytics'],
  },
  {
    name: 'Platinum',
    requiredStake: 250000,
    feeDiscount: 40,
    yieldBonus: 3.0,
    color: '#E5E4E2',
    icon: 'gem',
    benefits: ['40% fee discount', '+3.0% yield bonus', 'VIP events access', 'Governance proposal creation'],
  },
  {
    name: 'Diamond',
    requiredStake: 1000000,
    feeDiscount: 50,
    yieldBonus: 5.0,
    color: '#B9F2FF',
    icon: 'diamond',
    benefits: ['50% fee discount', '+5.0% yield bonus', 'All platform benefits', 'Strategic partnership opportunities'],
  },
];

export const LOCK_PERIODS: LockPeriod[] = [
  { id: 'flexible', days: 0, label: 'Flexible', multiplier: 1.0 },
  { id: '30days', days: 30, label: '30 Days', multiplier: 1.25 },
  { id: '90days', days: 90, label: '90 Days', multiplier: 1.5 },
  { id: '180days', days: 180, label: '180 Days', multiplier: 1.75 },
  { id: '365days', days: 365, label: '1 Year', multiplier: 2.0 },
];

export const BASE_APY = 8.0; // Base APY percentage
