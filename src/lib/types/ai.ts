// AI Types for VIDDHANA Platform

export enum RiskProfile {
  CONSERVATIVE = "CONSERVATIVE",
  MODERATE_CONSERVATIVE = "MODERATE_CONSERVATIVE",
  MODERATE = "MODERATE",
  MODERATE_AGGRESSIVE = "MODERATE_AGGRESSIVE",
  AGGRESSIVE = "AGGRESSIVE",
}

export interface RiskAssessmentAnswers {
  investmentHorizon: "short" | "medium" | "long"; // <1yr, 1-5yr, 5+yr
  financialCapacity: number; // 1-10 scale
  riskTolerance: number; // 1-10 scale
  investmentExperience: "beginner" | "intermediate" | "advanced";
  incomeStability: "unstable" | "stable" | "very_stable";
  emergencyFund: boolean;
  lossReaction: "sell_all" | "sell_some" | "hold" | "buy_more";
  primaryGoal: "preservation" | "income" | "growth" | "aggressive_growth";
}

export interface RiskAssessmentResult {
  profile: RiskProfile;
  score: number; // 0-100
  breakdown: {
    capacity: number;
    tolerance: number;
    knowledge: number;
  };
  recommendations: string[];
}

export interface PortfolioRecommendation {
  id: string;
  type: "rebalance" | "buy" | "sell" | "hold" | "diversify";
  asset: string;
  assetType: "stock" | "crypto" | "bond" | "etf" | "mutual_fund";
  currentAllocation?: number;
  recommendedAllocation?: number;
  action: string;
  reason: string;
  urgency: "low" | "medium" | "high";
  potentialImpact: string;
  createdAt: Date;
}

export interface Alert {
  id: string;
  type: "critical" | "warning" | "info" | "positive";
  title: string;
  message: string;
  asset?: string;
  actionRequired: boolean;
  actionLabel?: string;
  actionUrl?: string;
  dismissed: boolean;
  createdAt: Date;
  expiresAt?: Date;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  metadata?: {
    intent?: string;
    entities?: Record<string, string>;
    suggestions?: string[];
  };
}

export interface PrometheusContext {
  userId: string;
  riskProfile: RiskProfile;
  portfolioValue: number;
  activeAlerts: Alert[];
  recentTrades: Trade[];
  goals: InvestmentGoal[];
}

export interface Trade {
  id: string;
  asset: string;
  type: "buy" | "sell";
  amount: number;
  price: number;
  timestamp: Date;
  executedBy: "user" | "ai";
  reason?: string;
}

export interface InvestmentGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: Date;
  priority: "low" | "medium" | "high";
}

export interface MarketInsight {
  id: string;
  asset: string;
  sentiment: "bearish" | "neutral" | "bullish";
  confidence: number; // 0-100
  summary: string;
  factors: string[];
  updatedAt: Date;
}

export interface WealthForgeChallenge {
  id: string;
  userId: string;
  status: "pending" | "active" | "completed" | "failed";
  depositAmount: number;
  startDate: Date;
  endDate: Date;
  currentValue: number;
  profitLoss: number;
  profitLossPercentage: number;
  trades: Trade[];
  dailySnapshots: DailySnapshot[];
}

export interface DailySnapshot {
  date: Date;
  portfolioValue: number;
  profitLoss: number;
  profitLossPercentage: number;
}

export interface LeaderboardEntry {
  rank: number;
  anonymousId: string;
  profitLossPercentage: number;
  daysActive: number;
  isCurrentUser?: boolean;
}

export interface EducationalContent {
  id: string;
  title: string;
  description: string;
  type: "tip" | "article" | "video" | "quiz";
  category: "basics" | "strategy" | "risk" | "analysis" | "psychology";
  duration?: string;
  url?: string;
}

export interface DailyTip {
  id: string;
  title: string;
  content: string;
  category: string;
  date: Date;
}
