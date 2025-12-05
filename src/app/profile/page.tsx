"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Settings,
  Share2,
  Copy,
  Users,
  TrendingUp,
  TrendingDown,
  Award,
  Shield,
  Star,
  ExternalLink,
  Twitter,
  MessageCircle,
  Globe,
  Edit3,
  Camera,
  ChevronRight,
  Eye,
  EyeOff,
  Crown,
  Target,
  Sparkles,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReputationBadge, BadgeTierDisplay } from "@/components/shared/ReputationBadge";
import { AchievementBadge, AchievementUnlock, LevelUpAnimation } from "@/components/shared/AchievementBadge";
import { ActivityFeed, CompactActivityFeed } from "@/components/shared/ActivityFeed";
import { TraderCard } from "@/components/shared/TraderCard";
import { CopyTradingSettingsPanel } from "@/components/shared/CopyTradingSettings";
import {
  UserProfile,
  TraderProfile,
  ActivityItem,
  UserAchievement,
  ReputationLevel,
  calculateProgressToNextLevel,
  getReputationLevel,
} from "@/lib/types/social";
import { ACHIEVEMENTS, getAchievementById } from "@/lib/constants/achievements";

// Mock data for demonstration
const mockProfile: UserProfile = {
  id: "user-1",
  address: "0x1234...5678",
  username: "wealthbuilder",
  displayName: "Alex Chen",
  avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
  bio: "DeFi enthusiast and long-term investor. Building wealth through strategic diversification.",
  reputationScore: 1850,
  reputationLevel: ReputationLevel.Master,
  badgeTier: "Gold",
  joinedAt: new Date("2023-06-15"),
  isVerified: true,
  stats: {
    totalTrades: 156,
    winRate: 68.5,
    avgProfitPerTrade: 4.2,
    sixMonthReturn: 42.5,
    maxDrawdown: 12.3,
    sharpeRatio: 1.8,
    totalProfitLoss: 15420,
    bestTrade: 1250,
    worstTrade: -380,
    avgHoldingTime: 72,
    riskScore: 6,
  },
  followers: 1234,
  following: 89,
  copyTradingEnabled: true,
  copiers: 47,
  minCopyAmount: 100,
  showPortfolio: true,
  portfolioValue: 125000,
  portfolioChange24h: 2.34,
  achievements: ["first-investment", "profit-pioneer", "trading-apprentice", "gold-staker", "governance-participant"],
  featuredAchievement: "gold-staker",
  email: "alex@example.com",
  twitter: "@alexchen",
  discord: "alexchen#1234",
  telegram: "@alexchen",
  website: "https://alexchen.io",
  preferences: {
    showPortfolio: true,
    showActivity: true,
    showAchievements: true,
    allowCopyTrading: true,
    activityPrivacy: "public",
    notifications: {
      trades: true,
      followers: true,
      achievements: true,
      daoUpdates: true,
      copyTrading: true,
      email: true,
      push: true,
    },
  },
  activityFeed: [
    {
      id: "1",
      userId: "user-1",
      username: "wealthbuilder",
      userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      type: "trade",
      title: "Closed ETH Position",
      description: "Sold 2.5 ETH at $2,450 with +15% profit",
      metadata: { pnl: 15.2 },
      timestamp: new Date(Date.now() - 3600000),
      isPublic: true,
    },
    {
      id: "2",
      userId: "user-1",
      username: "wealthbuilder",
      userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      type: "achievement",
      title: "Unlocked Gold Staker",
      description: "Reached Gold staking tier with 50,000 VDH",
      metadata: { points: 100 },
      timestamp: new Date(Date.now() - 86400000),
      isPublic: true,
    },
    {
      id: "3",
      userId: "user-1",
      username: "wealthbuilder",
      userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      type: "stake",
      title: "Staked VDH Tokens",
      description: "Locked 10,000 VDH for 180 days",
      metadata: { amount: 10000 },
      timestamp: new Date(Date.now() - 172800000),
      isPublic: true,
    },
    {
      id: "4",
      userId: "user-1",
      username: "wealthbuilder",
      userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      type: "vote",
      title: "Voted on Proposal",
      description: "Participated in treasury allocation vote",
      metadata: {},
      timestamp: new Date(Date.now() - 259200000),
      isPublic: true,
    },
  ],
  userAchievements: [
    { achievementId: "first-investment", unlockedAt: new Date("2023-06-16"), progress: 1, maxProgress: 1, isCompleted: true, isFeatured: false },
    { achievementId: "profit-pioneer", unlockedAt: new Date("2023-06-18"), progress: 1, maxProgress: 1, isCompleted: true, isFeatured: false },
    { achievementId: "trading-apprentice", unlockedAt: new Date("2023-08-01"), progress: 10, maxProgress: 10, isCompleted: true, isFeatured: false },
    { achievementId: "gold-staker", unlockedAt: new Date("2023-12-01"), progress: 50000, maxProgress: 50000, isCompleted: true, isFeatured: true },
    { achievementId: "governance-participant", unlockedAt: new Date("2024-01-15"), progress: 10, maxProgress: 10, isCompleted: true, isFeatured: false },
    { achievementId: "trading-master", unlockedAt: new Date(), progress: 65, maxProgress: 100, isCompleted: false, isFeatured: false },
  ],
  totalAchievementPoints: 275,
  copyTradingSettings: [],
  activeCopyPositions: [],
  daoMemberships: [],
};

type ProfileTab = "overview" | "portfolio" | "achievements" | "activity" | "settings";

export default function ProfilePage() {
  const [profile] = useState<UserProfile>(mockProfile);
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
  const [showPortfolio, setShowPortfolio] = useState(profile.showPortfolio);
  const [showCopySettings, setShowCopySettings] = useState(false);
  const [showAchievementUnlock, setShowAchievementUnlock] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);

  const levelProgress = calculateProgressToNextLevel(profile.reputationScore);
  const levelConfig = getReputationLevel(profile.reputationScore);

  const tabs: { id: ProfileTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "overview", label: "Overview", icon: User },
    { id: "portfolio", label: "Portfolio", icon: TrendingUp },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "activity", label: "Activity", icon: Target },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero/Cover Section */}
      <div className="relative h-48 md:h-64 bg-gradient-to-r from-[#9C27B0]/30 via-[#00C853]/20 to-[#9C27B0]/30">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Edit Cover Button */}
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white"
          leftIcon={<Camera className="w-4 h-4" />}
        >
          Edit Cover
        </Button>
      </div>

      {/* Profile Header */}
      <div className="container-custom -mt-20 relative z-10">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Avatar */}
          <div className="relative">
            <motion.div
              className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-background shadow-xl"
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={profile.avatar}
                alt={profile.displayName}
                className="w-full h-full object-cover"
              />
            </motion.div>
            {profile.isVerified && (
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#2196F3] rounded-full flex items-center justify-center border-4 border-background">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="absolute bottom-0 left-0 bg-black/40 hover:bg-black/60 text-white rounded-full p-2"
            >
              <Edit3 className="w-4 h-4" />
            </Button>
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                    {profile.displayName}
                  </h1>
                  <ReputationBadge
                    score={profile.reputationScore}
                    size="md"
                    showLevel={false}
                    showScore={false}
                  />
                </div>
                <p className="text-neutral-500 mb-2">@{profile.username}</p>
                <p className="text-neutral-600 dark:text-neutral-400 max-w-xl mb-4">
                  {profile.bio}
                </p>

                {/* Social Links */}
                <div className="flex items-center gap-3 flex-wrap">
                  {profile.twitter && (
                    <a
                      href={`https://twitter.com/${profile.twitter.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-neutral-500 hover:text-[#1DA1F2] transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                      {profile.twitter}
                    </a>
                  )}
                  {profile.discord && (
                    <span className="flex items-center gap-1 text-sm text-neutral-500">
                      <MessageCircle className="w-4 h-4" />
                      {profile.discord}
                    </span>
                  )}
                  {profile.website && (
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-neutral-500 hover:text-[#9C27B0] transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      Website
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" leftIcon={<Share2 className="w-4 h-4" />}>
                  Share
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Edit3 className="w-4 h-4" />}
                  className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
                >
                  Edit Profile
                </Button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-6 mt-6 flex-wrap">
              <StatItem label="Reputation" value={profile.reputationScore.toLocaleString()} highlight />
              <StatItem label="Followers" value={profile.followers.toLocaleString()} />
              <StatItem label="Following" value={profile.following.toString()} />
              {profile.copyTradingEnabled && (
                <StatItem label="Copiers" value={profile.copiers.toString()} />
              )}
              <StatItem 
                label="6mo Return" 
                value={`${profile.stats.sixMonthReturn >= 0 ? "+" : ""}${profile.stats.sixMonthReturn}%`} 
                valueColor={profile.stats.sixMonthReturn >= 0 ? "text-[#00C853]" : "text-[#F44336]"}
              />
            </div>
          </div>
        </div>

        {/* Reputation Progress Bar */}
        <Card variant="default" className="mt-6">
          <CardContent className="py-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5" style={{ color: levelConfig.color }} />
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {levelConfig.level}
                </span>
                <Badge variant="wealth" size="sm">
                  {profile.reputationScore.toLocaleString()} pts
                </Badge>
              </div>
              {levelProgress.next && (
                <span className="text-sm text-neutral-500">
                  {levelProgress.next.minScore - profile.reputationScore} pts to {levelProgress.next.level}
                </span>
              )}
            </div>
            <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: levelConfig.color }}
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress.progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <div className="mt-6 border-b border-neutral-200 dark:border-neutral-700">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap",
                  "border-b-2 -mb-px",
                  activeTab === id
                    ? "border-[#9C27B0] text-[#9C27B0]"
                    : "border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100"
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="py-6">
          <AnimatePresence mode="wait">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6"
              >
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Portfolio Performance (opt-in) */}
                  <Card variant="elevated">
                    <CardHeader
                      title="Portfolio Performance"
                      subtitle={showPortfolio ? "Visible to others" : "Hidden from others"}
                      action={
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowPortfolio(!showPortfolio)}
                          leftIcon={showPortfolio ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        >
                          {showPortfolio ? "Public" : "Private"}
                        </Button>
                      }
                    />
                    <CardContent>
                      {showPortfolio ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <PerformanceStat
                            label="Portfolio Value"
                            value={`$${profile.portfolioValue?.toLocaleString()}`}
                            change={profile.portfolioChange24h}
                          />
                          <PerformanceStat
                            label="Win Rate"
                            value={`${profile.stats.winRate}%`}
                          />
                          <PerformanceStat
                            label="Total P&L"
                            value={`$${profile.stats.totalProfitLoss.toLocaleString()}`}
                            isPositive={profile.stats.totalProfitLoss > 0}
                          />
                          <PerformanceStat
                            label="Max Drawdown"
                            value={`${profile.stats.maxDrawdown}%`}
                            isNegative
                          />
                        </div>
                      ) : (
                        <div className="text-center py-8 text-neutral-500">
                          <EyeOff className="w-8 h-8 mx-auto mb-2 opacity-50" />
                          <p>Portfolio is set to private</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Copy Trading Settings */}
                  {profile.copyTradingEnabled && (
                    <Card variant="default">
                      <CardHeader
                        title="Copy Trading"
                        subtitle={`${profile.copiers} people are copying your trades`}
                        action={
                          <Badge variant="success" size="sm" dot>
                            Active
                          </Badge>
                        }
                      />
                      <CardContent>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-[#9C27B0]/5 border border-[#9C27B0]/20">
                          <div>
                            <p className="font-medium text-neutral-900 dark:text-neutral-100">
                              Allow others to copy your trades
                            </p>
                            <p className="text-sm text-neutral-500">
                              Min. copy amount: ${profile.minCopyAmount}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowCopySettings(true)}
                            leftIcon={<Settings className="w-4 h-4" />}
                          >
                            Settings
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Featured Achievements */}
                  <Card variant="default">
                    <CardHeader
                      title="Featured Achievements"
                      action={
                        <Button variant="ghost" size="sm" onClick={() => setActiveTab("achievements")}>
                          View All <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      }
                    />
                    <CardContent>
                      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
                        {profile.userAchievements
                          .filter((ua) => ua.isCompleted)
                          .slice(0, 5)
                          .map((ua) => {
                            const achievement = getAchievementById(ua.achievementId);
                            if (!achievement) return null;
                            return (
                              <AchievementBadge
                                key={ua.achievementId}
                                achievement={achievement}
                                userAchievement={ua}
                                size="md"
                              />
                            );
                          })}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Quick Stats */}
                  <Card variant="default">
                    <CardHeader title="Trading Stats" />
                    <CardContent className="space-y-3">
                      <QuickStat label="Total Trades" value={profile.stats.totalTrades.toString()} />
                      <QuickStat label="Avg. Profit/Trade" value={`${profile.stats.avgProfitPerTrade}%`} />
                      <QuickStat label="Best Trade" value={`+$${profile.stats.bestTrade}`} valueColor="text-[#00C853]" />
                      <QuickStat label="Worst Trade" value={`$${profile.stats.worstTrade}`} valueColor="text-[#F44336]" />
                      <QuickStat label="Risk Score" value={`${profile.stats.riskScore}/10`} />
                    </CardContent>
                  </Card>

                  {/* Recent Activity */}
                  <Card variant="default">
                    <CardHeader
                      title="Recent Activity"
                      action={
                        <Button variant="ghost" size="sm" onClick={() => setActiveTab("activity")}>
                          View All
                        </Button>
                      }
                    />
                    <CardContent noPadding>
                      <CompactActivityFeed
                        activities={profile.activityFeed}
                        limit={4}
                        onViewAll={() => setActiveTab("activity")}
                      />
                    </CardContent>
                  </Card>

                  {/* Followers/Following */}
                  <Card variant="default" className="p-4">
                    <div className="flex justify-around text-center">
                      <div className="cursor-pointer hover:opacity-80 transition-opacity">
                        <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                          {profile.followers.toLocaleString()}
                        </p>
                        <p className="text-sm text-neutral-500">Followers</p>
                      </div>
                      <div className="w-px bg-neutral-200 dark:bg-neutral-700" />
                      <div className="cursor-pointer hover:opacity-80 transition-opacity">
                        <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                          {profile.following}
                        </p>
                        <p className="text-sm text-neutral-500">Following</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Achievements Tab */}
            {activeTab === "achievements" && (
              <motion.div
                key="achievements"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                      Achievements
                    </h2>
                    <p className="text-neutral-500">
                      {profile.userAchievements.filter((a) => a.isCompleted).length} of{" "}
                      {ACHIEVEMENTS.length} unlocked
                    </p>
                  </div>
                  <Badge variant="wealth" size="lg">
                    <Sparkles className="w-4 h-4 mr-1" />
                    {profile.totalAchievementPoints} Points
                  </Badge>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {ACHIEVEMENTS.map((achievement) => {
                    const userAchievement = profile.userAchievements.find(
                      (ua) => ua.achievementId === achievement.id
                    );
                    return (
                      <AchievementBadge
                        key={achievement.id}
                        achievement={achievement}
                        userAchievement={userAchievement}
                        size="lg"
                        showProgress
                        onClick={() => {
                          if (userAchievement?.isCompleted) {
                            // Show achievement details
                          }
                        }}
                      />
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Activity Tab */}
            {activeTab === "activity" && (
              <motion.div
                key="activity"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <ActivityFeed
                  activities={profile.activityFeed}
                  showHeader={false}
                />
              </motion.div>
            )}

            {/* Portfolio Tab */}
            {activeTab === "portfolio" && (
              <motion.div
                key="portfolio"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-12"
              >
                <TrendingUp className="w-16 h-16 mx-auto mb-4 text-neutral-400" />
                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                  Portfolio Analytics
                </h3>
                <p className="text-neutral-500 max-w-md mx-auto">
                  Detailed portfolio breakdown and analytics coming soon.
                </p>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl"
              >
                <Card variant="default">
                  <CardHeader title="Profile Settings" />
                  <CardContent className="space-y-6">
                    {/* Privacy Settings */}
                    <SettingSection title="Privacy">
                      <SettingToggle
                        label="Show Portfolio"
                        description="Allow others to see your portfolio value and performance"
                        checked={profile.preferences.showPortfolio}
                        onChange={() => {}}
                      />
                      <SettingToggle
                        label="Show Activity"
                        description="Display your trading and governance activity"
                        checked={profile.preferences.showActivity}
                        onChange={() => {}}
                      />
                      <SettingToggle
                        label="Allow Copy Trading"
                        description="Let others copy your trades"
                        checked={profile.preferences.allowCopyTrading}
                        onChange={() => {}}
                      />
                    </SettingSection>

                    {/* Notification Settings */}
                    <SettingSection title="Notifications">
                      <SettingToggle
                        label="Trade Alerts"
                        description="Get notified when your trades execute"
                        checked={profile.preferences.notifications.trades}
                        onChange={() => {}}
                      />
                      <SettingToggle
                        label="New Followers"
                        description="Notifications when someone follows you"
                        checked={profile.preferences.notifications.followers}
                        onChange={() => {}}
                      />
                      <SettingToggle
                        label="Achievements"
                        description="Celebrate when you unlock achievements"
                        checked={profile.preferences.notifications.achievements}
                        onChange={() => {}}
                      />
                    </SettingSection>
                  </CardContent>
                  <CardFooter align="right">
                    <Button variant="primary" className="bg-[#9C27B0] hover:bg-[#7B1FA2]">
                      Save Changes
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Achievement Unlock Animation */}
      <AnimatePresence>
        {showAchievementUnlock && (
          <AchievementUnlock
            achievement={ACHIEVEMENTS[0]}
            onComplete={() => setShowAchievementUnlock(false)}
          />
        )}
      </AnimatePresence>

      {/* Level Up Animation */}
      <AnimatePresence>
        {showLevelUp && (
          <LevelUpAnimation
            previousLevel="Expert"
            newLevel="Master"
            newLevelColor="#9C27B0"
            onComplete={() => setShowLevelUp(false)}
          />
        )}
      </AnimatePresence>

      {/* Copy Trading Settings Modal */}
      <AnimatePresence>
        {showCopySettings && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CopyTradingSettingsPanel
              traderId={profile.id}
              traderName={profile.displayName}
              onSave={() => setShowCopySettings(false)}
              onCancel={() => setShowCopySettings(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper Components
interface StatItemProps {
  label: string;
  value: string;
  highlight?: boolean;
  valueColor?: string;
}

function StatItem({ label, value, highlight, valueColor }: StatItemProps) {
  return (
    <div className={cn("text-center", highlight && "text-[#9C27B0]")}>
      <p className={cn("text-xl font-bold", valueColor || (highlight ? "text-[#9C27B0]" : "text-neutral-900 dark:text-neutral-100"))}>
        {value}
      </p>
      <p className="text-sm text-neutral-500">{label}</p>
    </div>
  );
}

interface PerformanceStatProps {
  label: string;
  value: string;
  change?: number;
  isPositive?: boolean;
  isNegative?: boolean;
}

function PerformanceStat({ label, value, change, isPositive, isNegative }: PerformanceStatProps) {
  return (
    <div className="p-3 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
      <p className="text-xs text-neutral-500 mb-1">{label}</p>
      <p className={cn(
        "text-lg font-bold",
        isPositive ? "text-[#00C853]" : isNegative ? "text-[#F44336]" : "text-neutral-900 dark:text-neutral-100"
      )}>
        {value}
      </p>
      {change !== undefined && (
        <div className={cn("flex items-center gap-1 text-xs", change >= 0 ? "text-[#00C853]" : "text-[#F44336]")}>
          {change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {change >= 0 ? "+" : ""}{change}% 24h
        </div>
      )}
    </div>
  );
}

interface QuickStatProps {
  label: string;
  value: string;
  valueColor?: string;
}

function QuickStat({ label, value, valueColor }: QuickStatProps) {
  return (
    <div className="flex justify-between py-2 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
      <span className="text-neutral-500">{label}</span>
      <span className={cn("font-medium", valueColor || "text-neutral-900 dark:text-neutral-100")}>{value}</span>
    </div>
  );
}

interface SettingSectionProps {
  title: string;
  children: React.ReactNode;
}

function SettingSection({ title, children }: SettingSectionProps) {
  return (
    <div>
      <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-4">{title}</h4>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

interface SettingToggleProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function SettingToggle({ label, description, checked, onChange }: SettingToggleProps) {
  return (
    <div className="flex items-center justify-between py-2">
      <div>
        <p className="font-medium text-neutral-900 dark:text-neutral-100">{label}</p>
        <p className="text-sm text-neutral-500">{description}</p>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={cn(
          "w-12 h-6 rounded-full transition-colors duration-200",
          checked ? "bg-[#9C27B0]" : "bg-neutral-300 dark:bg-neutral-600"
        )}
      >
        <motion.div
          className="w-5 h-5 bg-white rounded-full shadow-md"
          animate={{ x: checked ? 26 : 2 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}
