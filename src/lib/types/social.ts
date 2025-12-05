// Social Types for VIDDHANA Platform SocialFi Features

// ============================================
// Reputation System
// ============================================

export enum ReputationLevel {
  Novice = 'Novice',
  Contributor = 'Contributor',
  Expert = 'Expert',
  Master = 'Master',
  Legend = 'Legend',
}

export interface ReputationLevelConfig {
  level: ReputationLevel;
  minScore: number;
  maxScore: number;
  color: string;
  badgeColor: string;
  glowColor: string;
  icon: string;
  description: string;
}

export const REPUTATION_LEVELS: ReputationLevelConfig[] = [
  {
    level: ReputationLevel.Novice,
    minScore: 0,
    maxScore: 499,
    color: '#CD7F32',
    badgeColor: 'from-amber-600 to-amber-800',
    glowColor: 'rgba(205, 127, 50, 0.5)',
    icon: 'seedling',
    description: 'Just starting your journey',
  },
  {
    level: ReputationLevel.Contributor,
    minScore: 500,
    maxScore: 999,
    color: '#C0C0C0',
    badgeColor: 'from-gray-300 to-gray-500',
    glowColor: 'rgba(192, 192, 192, 0.5)',
    icon: 'star',
    description: 'Active community participant',
  },
  {
    level: ReputationLevel.Expert,
    minScore: 1000,
    maxScore: 1749,
    color: '#FFD700',
    badgeColor: 'from-yellow-400 to-yellow-600',
    glowColor: 'rgba(255, 215, 0, 0.5)',
    icon: 'award',
    description: 'Proven track record',
  },
  {
    level: ReputationLevel.Master,
    minScore: 1750,
    maxScore: 2499,
    color: '#9C27B0',
    badgeColor: 'from-purple-500 to-purple-700',
    glowColor: 'rgba(156, 39, 176, 0.5)',
    icon: 'crown',
    description: 'Top-tier community leader',
  },
  {
    level: ReputationLevel.Legend,
    minScore: 2500,
    maxScore: Infinity,
    color: '#00C853',
    badgeColor: 'from-emerald-400 to-teal-600',
    glowColor: 'rgba(0, 200, 83, 0.6)',
    icon: 'trophy',
    description: 'Legendary status achieved',
  },
];

// ============================================
// Badge Tiers
// ============================================

export type BadgeTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface BadgeTierConfig {
  tier: BadgeTier;
  color: string;
  gradient: string;
  glowColor: string;
  minReputation: number;
}

export const BADGE_TIERS: BadgeTierConfig[] = [
  {
    tier: 'Bronze',
    color: '#CD7F32',
    gradient: 'from-amber-600 via-amber-500 to-amber-700',
    glowColor: 'rgba(205, 127, 50, 0.4)',
    minReputation: 0,
  },
  {
    tier: 'Silver',
    color: '#C0C0C0',
    gradient: 'from-gray-300 via-white to-gray-400',
    glowColor: 'rgba(192, 192, 192, 0.5)',
    minReputation: 500,
  },
  {
    tier: 'Gold',
    color: '#FFD700',
    gradient: 'from-yellow-300 via-yellow-400 to-amber-500',
    glowColor: 'rgba(255, 215, 0, 0.5)',
    minReputation: 1000,
  },
  {
    tier: 'Platinum',
    color: '#E5E4E2',
    gradient: 'from-gray-200 via-blue-100 to-gray-300',
    glowColor: 'rgba(229, 228, 226, 0.6)',
    minReputation: 1750,
  },
  {
    tier: 'Diamond',
    color: '#B9F2FF',
    gradient: 'from-cyan-300 via-sky-200 to-blue-400',
    glowColor: 'rgba(185, 242, 255, 0.6)',
    minReputation: 2500,
  },
];

// ============================================
// Trader Profile
// ============================================

export interface TraderProfile {
  id: string;
  address: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  reputationScore: number;
  reputationLevel: ReputationLevel;
  badgeTier: BadgeTier;
  joinedAt: Date;
  isVerified: boolean;
  
  // Performance Metrics
  stats: TraderStats;
  
  // Social
  followers: number;
  following: number;
  isFollowing?: boolean;
  
  // Copy Trading
  copyTradingEnabled: boolean;
  copiers: number;
  minCopyAmount: number;
  
  // Portfolio
  showPortfolio: boolean;
  portfolioValue?: number;
  portfolioChange24h?: number;
  
  // Achievements
  achievements: string[];
  featuredAchievement?: string;
}

export interface TraderStats {
  totalTrades: number;
  winRate: number;
  avgProfitPerTrade: number;
  sixMonthReturn: number;
  maxDrawdown: number;
  sharpeRatio: number;
  totalProfitLoss: number;
  bestTrade: number;
  worstTrade: number;
  avgHoldingTime: number; // in hours
  riskScore: number; // 1-10
}

// ============================================
// Copy Trading
// ============================================

export interface CopyTradingSettings {
  enabled: boolean;
  traderId: string;
  maxPerTrade: number; // percentage 1-10%
  maxAllocation: number; // percentage 5-25%
  enableRiskFilter: boolean;
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
  allowedAssets: AssetType[];
  stopLossPercentage: number;
  dailyTradeLimit: number;
  autoCopyNewTrades: boolean;
  copyOnlyProfitable: boolean;
  minTradeSize: number;
  maxTradeSize: number;
}

export type AssetType = 
  | 'cryptocurrency'
  | 'tokenized-stocks'
  | 'real-estate'
  | 'commodities'
  | 'bonds'
  | 'etfs'
  | 'stablecoins';

export const ASSET_TYPES: { value: AssetType; label: string }[] = [
  { value: 'cryptocurrency', label: 'Cryptocurrency' },
  { value: 'tokenized-stocks', label: 'Tokenized Stocks' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'commodities', label: 'Commodities' },
  { value: 'bonds', label: 'Bonds' },
  { value: 'etfs', label: 'ETFs' },
  { value: 'stablecoins', label: 'Stablecoins' },
];

export interface CopyPosition {
  id: string;
  traderId: string;
  traderName: string;
  originalTradeId: string;
  asset: string;
  side: 'buy' | 'sell';
  amount: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercentage: number;
  openedAt: Date;
  status: 'open' | 'closed' | 'pending';
}

// ============================================
// Community DAO
// ============================================

export type DAOType = 
  | 'investment-club'
  | 'yield-farming'
  | 'venture-capital'
  | 'social-trading'
  | 'charity'
  | 'general';

export type GovernanceType = 
  | 'token-weighted'
  | 'quadratic'
  | 'one-person-one-vote'
  | 'reputation-weighted';

export interface CommunityDAO {
  id: string;
  name: string;
  slug: string;
  mission: string;
  description: string;
  avatar: string;
  coverImage: string;
  type: DAOType;
  
  // Governance
  governanceType: GovernanceType;
  proposalThreshold: number;
  votingPeriod: number; // in hours
  quorumPercentage: number;
  
  // Stats
  memberCount: number;
  poolValue: number;
  totalInvested: number;
  totalReturns: number;
  avgMemberReturn: number;
  
  // Investment Strategy
  investmentStrategy: InvestmentStrategy;
  
  // Status
  status: 'active' | 'inactive' | 'closed';
  createdAt: Date;
  createdBy: string;
  
  // Membership
  isMember?: boolean;
  isAdmin?: boolean;
  minContribution: number;
  maxMembers: number;
  isOpen: boolean;
}

export interface InvestmentStrategy {
  focus: string[];
  riskLevel: 'conservative' | 'moderate' | 'aggressive';
  timeHorizon: 'short' | 'medium' | 'long';
  targetReturn: number;
  maxDrawdown: number;
  rebalanceFrequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  assetAllocation: AssetAllocation[];
}

export interface AssetAllocation {
  assetType: AssetType;
  targetPercentage: number;
  minPercentage: number;
  maxPercentage: number;
}

export interface DAOMember {
  userId: string;
  daoId: string;
  contribution: number;
  sharePercentage: number;
  joinedAt: Date;
  role: 'member' | 'admin' | 'founder';
  votingPower: number;
  proposalsCreated: number;
  votesCast: number;
}

export interface DAOProposal {
  id: string;
  daoId: string;
  title: string;
  description: string;
  type: 'investment' | 'governance' | 'membership' | 'strategy';
  createdBy: string;
  createdAt: Date;
  votingEndsAt: Date;
  status: 'active' | 'passed' | 'rejected' | 'executed';
  votesFor: number;
  votesAgainst: number;
  quorumReached: boolean;
}

// ============================================
// Activity Feed
// ============================================

export type ActivityType = 
  | 'trade'
  | 'vote'
  | 'post'
  | 'follow'
  | 'achievement'
  | 'dao-join'
  | 'dao-create'
  | 'stake'
  | 'unstake'
  | 'copy-trade'
  | 'proposal'
  | 'level-up';

export interface ActivityItem {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  type: ActivityType;
  title: string;
  description: string;
  metadata: Record<string, unknown>;
  timestamp: Date;
  isPublic: boolean;
  
  // Optional linked entities
  tradeId?: string;
  proposalId?: string;
  daoId?: string;
  achievementId?: string;
}

// ============================================
// Achievements
// ============================================

export type AchievementCategory = 
  | 'trading'
  | 'staking'
  | 'governance'
  | 'social'
  | 'education'
  | 'special';

export type AchievementRarity = 
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'epic'
  | 'legendary';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  points: number;
  
  // Unlock requirements
  requirement: AchievementRequirement;
  
  // Visual
  color: string;
  gradient: string;
  glowEffect: boolean;
  animationType: 'pulse' | 'shine' | 'rotate' | 'bounce' | 'none';
}

export interface AchievementRequirement {
  type: 'count' | 'value' | 'milestone' | 'special';
  metric: string;
  target: number;
  description: string;
}

export interface UserAchievement {
  achievementId: string;
  unlockedAt: Date;
  progress: number;
  maxProgress: number;
  isCompleted: boolean;
  isFeatured: boolean;
}

// ============================================
// User Profile
// ============================================

export interface UserProfile extends TraderProfile {
  email?: string;
  twitter?: string;
  discord?: string;
  telegram?: string;
  website?: string;
  
  // Preferences
  preferences: UserPreferences;
  
  // Activity
  activityFeed: ActivityItem[];
  
  // Achievements
  userAchievements: UserAchievement[];
  totalAchievementPoints: number;
  
  // Copy Trading
  copyTradingSettings: CopyTradingSettings[];
  activeCopyPositions: CopyPosition[];
  
  // DAOs
  daoMemberships: DAOMember[];
}

export interface UserPreferences {
  showPortfolio: boolean;
  showActivity: boolean;
  showAchievements: boolean;
  allowCopyTrading: boolean;
  activityPrivacy: 'public' | 'followers' | 'private';
  notifications: NotificationPreferences;
}

export interface NotificationPreferences {
  trades: boolean;
  followers: boolean;
  achievements: boolean;
  daoUpdates: boolean;
  copyTrading: boolean;
  email: boolean;
  push: boolean;
}

// ============================================
// Helper Functions
// ============================================

export function getReputationLevel(score: number): ReputationLevelConfig {
  const level = REPUTATION_LEVELS.find(
    (l) => score >= l.minScore && score <= l.maxScore
  );
  return level || REPUTATION_LEVELS[0];
}

export function getBadgeTier(reputation: number): BadgeTierConfig {
  const tiers = [...BADGE_TIERS].reverse();
  const tier = tiers.find((t) => reputation >= t.minReputation);
  return tier || BADGE_TIERS[0];
}

export function formatReputation(score: number): string {
  if (score >= 1000) {
    return `${(score / 1000).toFixed(1)}k`;
  }
  return score.toString();
}

export function calculateProgressToNextLevel(score: number): {
  current: ReputationLevelConfig;
  next: ReputationLevelConfig | null;
  progress: number;
} {
  const current = getReputationLevel(score);
  const currentIndex = REPUTATION_LEVELS.findIndex(
    (l) => l.level === current.level
  );
  const next =
    currentIndex < REPUTATION_LEVELS.length - 1
      ? REPUTATION_LEVELS[currentIndex + 1]
      : null;

  if (!next) {
    return { current, next: null, progress: 100 };
  }

  const progress =
    ((score - current.minScore) / (next.minScore - current.minScore)) * 100;
  return { current, next, progress };
}
