// Prometheus AI Service for VIDDHANA Platform

import {
  RiskProfile,
  RiskAssessmentAnswers,
  RiskAssessmentResult,
  PortfolioRecommendation,
  Alert,
  PrometheusContext,
  MarketInsight,
  ChatMessage,
  Trade,
} from "../types/ai";

/**
 * Calculate risk profile based on assessment answers
 */
export function calculateRiskProfile(
  answers: RiskAssessmentAnswers
): RiskAssessmentResult {
  let score = 0;
  const maxScore = 100;

  // Investment Horizon (max 20 points)
  const horizonScores = { short: 5, medium: 12, long: 20 };
  score += horizonScores[answers.investmentHorizon];

  // Financial Capacity (max 15 points)
  score += (answers.financialCapacity / 10) * 15;

  // Risk Tolerance (max 20 points)
  score += (answers.riskTolerance / 10) * 20;

  // Investment Experience (max 15 points)
  const experienceScores = { beginner: 5, intermediate: 10, advanced: 15 };
  score += experienceScores[answers.investmentExperience];

  // Income Stability (max 10 points)
  const stabilityScores = { unstable: 3, stable: 7, very_stable: 10 };
  score += stabilityScores[answers.incomeStability];

  // Emergency Fund (max 5 points)
  score += answers.emergencyFund ? 5 : 0;

  // Loss Reaction (max 10 points)
  const reactionScores = { sell_all: 2, sell_some: 5, hold: 8, buy_more: 10 };
  score += reactionScores[answers.lossReaction];

  // Primary Goal (max 5 points)
  const goalScores = {
    preservation: 1,
    income: 2,
    growth: 4,
    aggressive_growth: 5,
  };
  score += goalScores[answers.primaryGoal];

  // Normalize score
  const normalizedScore = Math.min(Math.round(score), maxScore);

  // Determine profile
  let profile: RiskProfile;
  if (normalizedScore <= 25) {
    profile = RiskProfile.CONSERVATIVE;
  } else if (normalizedScore <= 45) {
    profile = RiskProfile.MODERATE_CONSERVATIVE;
  } else if (normalizedScore <= 65) {
    profile = RiskProfile.MODERATE;
  } else if (normalizedScore <= 85) {
    profile = RiskProfile.MODERATE_AGGRESSIVE;
  } else {
    profile = RiskProfile.AGGRESSIVE;
  }

  // Calculate breakdown
  const breakdown = {
    capacity:
      ((answers.financialCapacity / 10) * 100 +
        (answers.emergencyFund ? 100 : 0) +
        stabilityScores[answers.incomeStability] * 10) /
      3,
    tolerance:
      ((answers.riskTolerance / 10) * 100 +
        reactionScores[answers.lossReaction] * 10) /
      2,
    knowledge: experienceScores[answers.investmentExperience] * (100 / 15),
  };

  // Generate recommendations
  const recommendations = generateRiskRecommendations(profile, answers);

  return {
    profile,
    score: normalizedScore,
    breakdown,
    recommendations,
  };
}

function generateRiskRecommendations(
  profile: RiskProfile,
  answers: RiskAssessmentAnswers
): string[] {
  const recommendations: string[] = [];

  // Profile-based recommendations
  switch (profile) {
    case RiskProfile.CONSERVATIVE:
      recommendations.push(
        "Focus on capital preservation with bonds and stable dividend stocks"
      );
      recommendations.push(
        "Keep 70-80% in fixed income and 20-30% in equities"
      );
      break;
    case RiskProfile.MODERATE_CONSERVATIVE:
      recommendations.push(
        "Balance between growth and stability with a 40/60 equity-bond split"
      );
      recommendations.push(
        "Consider high-quality dividend stocks for income"
      );
      break;
    case RiskProfile.MODERATE:
      recommendations.push(
        "Diversified portfolio with 60/40 equity-bond allocation"
      );
      recommendations.push(
        "Include international exposure for diversification"
      );
      break;
    case RiskProfile.MODERATE_AGGRESSIVE:
      recommendations.push(
        "Growth-focused with 75/25 equity-bond allocation"
      );
      recommendations.push(
        "Consider small-cap and emerging market exposure"
      );
      break;
    case RiskProfile.AGGRESSIVE:
      recommendations.push(
        "Maximize growth potential with 90%+ equity allocation"
      );
      recommendations.push(
        "Explore alternative investments and crypto allocation"
      );
      break;
  }

  // Specific recommendations based on answers
  if (!answers.emergencyFund) {
    recommendations.push(
      "Build an emergency fund of 3-6 months expenses before investing more"
    );
  }

  if (answers.investmentExperience === "beginner") {
    recommendations.push(
      "Start with index funds and ETFs for broad market exposure"
    );
  }

  if (answers.investmentHorizon === "short") {
    recommendations.push(
      "Keep funds more liquid given your short time horizon"
    );
  }

  return recommendations.slice(0, 5);
}

/**
 * Generate portfolio recommendations based on current holdings and risk profile
 */
export function generatePortfolioRecommendations(
  context: PrometheusContext
): PortfolioRecommendation[] {
  const recommendations: PortfolioRecommendation[] = [];
  const { riskProfile, portfolioValue } = context;

  // Target allocations based on risk profile
  const targetAllocations = getTargetAllocations(riskProfile);

  // Generate rebalancing recommendations
  recommendations.push({
    id: `rec_${Date.now()}_1`,
    type: "rebalance",
    asset: "Portfolio",
    assetType: "etf",
    currentAllocation: 100,
    recommendedAllocation: 100,
    action: `Rebalance to ${riskProfile.toLowerCase().replace("_", " ")} allocation`,
    reason: `Your portfolio should align with your ${riskProfile} risk profile`,
    urgency: "medium",
    potentialImpact: "Optimized risk-adjusted returns",
    createdAt: new Date(),
  });

  // Diversification check
  if (portfolioValue > 1000) {
    recommendations.push({
      id: `rec_${Date.now()}_2`,
      type: "diversify",
      asset: "International ETF",
      assetType: "etf",
      recommendedAllocation: targetAllocations.international,
      action: "Add international market exposure",
      reason: "Diversification reduces overall portfolio risk",
      urgency: "low",
      potentialImpact: "Reduced correlation risk",
      createdAt: new Date(),
    });
  }

  return recommendations;
}

function getTargetAllocations(profile: RiskProfile): Record<string, number> {
  const allocations: Record<RiskProfile, Record<string, number>> = {
    [RiskProfile.CONSERVATIVE]: {
      stocks: 20,
      bonds: 60,
      cash: 15,
      international: 5,
    },
    [RiskProfile.MODERATE_CONSERVATIVE]: {
      stocks: 35,
      bonds: 45,
      cash: 10,
      international: 10,
    },
    [RiskProfile.MODERATE]: {
      stocks: 50,
      bonds: 30,
      cash: 5,
      international: 15,
    },
    [RiskProfile.MODERATE_AGGRESSIVE]: {
      stocks: 65,
      bonds: 15,
      cash: 5,
      international: 15,
    },
    [RiskProfile.AGGRESSIVE]: {
      stocks: 80,
      bonds: 5,
      cash: 5,
      international: 10,
    },
  };

  return allocations[profile];
}

/**
 * Generate alerts based on market conditions and portfolio status
 */
export function generateAlerts(context: PrometheusContext): Alert[] {
  const alerts: Alert[] = [];
  const { portfolioValue, recentTrades } = context;

  // Check for significant portfolio changes
  if (recentTrades.length > 0) {
    const recentLosses = recentTrades.filter(
      (t) => t.type === "sell" && t.amount * t.price < 0
    );

    if (recentLosses.length >= 3) {
      alerts.push({
        id: `alert_${Date.now()}_1`,
        type: "warning",
        title: "Multiple Losses Detected",
        message:
          "You've experienced several losses recently. Consider reviewing your strategy.",
        actionRequired: true,
        actionLabel: "Review Strategy",
        actionUrl: "/portfolio/review",
        dismissed: false,
        createdAt: new Date(),
      });
    }
  }

  // Portfolio value alerts
  if (portfolioValue < 100) {
    alerts.push({
      id: `alert_${Date.now()}_2`,
      type: "info",
      title: "Low Portfolio Value",
      message:
        "Consider adding more funds to diversify your portfolio effectively.",
      actionRequired: false,
      dismissed: false,
      createdAt: new Date(),
    });
  }

  // Positive alert for consistent growth
  alerts.push({
    id: `alert_${Date.now()}_3`,
    type: "positive",
    title: "AI Trading Active",
    message:
      "Prometheus AI is actively monitoring markets and optimizing your portfolio.",
    actionRequired: false,
    dismissed: false,
    createdAt: new Date(),
  });

  return alerts;
}

/**
 * Generate rebalancing suggestions
 */
export function generateRebalancingSuggestions(
  currentAllocations: Record<string, number>,
  targetAllocations: Record<string, number>
): Array<{ asset: string; current: number; target: number; action: string }> {
  const suggestions: Array<{
    asset: string;
    current: number;
    target: number;
    action: string;
  }> = [];

  for (const [asset, target] of Object.entries(targetAllocations)) {
    const current = currentAllocations[asset] || 0;
    const diff = target - current;

    if (Math.abs(diff) > 5) {
      suggestions.push({
        asset,
        current,
        target,
        action: diff > 0 ? `Increase by ${diff.toFixed(1)}%` : `Decrease by ${Math.abs(diff).toFixed(1)}%`,
      });
    }
  }

  return suggestions.sort((a, b) => Math.abs(b.target - b.current) - Math.abs(a.target - a.current));
}

/**
 * Generate market insights
 */
export function generateMarketInsights(): MarketInsight[] {
  // In production, this would fetch real market data
  return [
    {
      id: "insight_1",
      asset: "S&P 500",
      sentiment: "bullish",
      confidence: 72,
      summary: "Strong momentum with positive earnings season outlook",
      factors: [
        "Positive earnings surprises",
        "Fed policy expectations",
        "Strong consumer spending",
      ],
      updatedAt: new Date(),
    },
    {
      id: "insight_2",
      asset: "Bitcoin",
      sentiment: "neutral",
      confidence: 55,
      summary: "Consolidating after recent rally, awaiting catalyst",
      factors: [
        "Institutional adoption",
        "Regulatory uncertainty",
        "Technical resistance levels",
      ],
      updatedAt: new Date(),
    },
    {
      id: "insight_3",
      asset: "Treasury Bonds",
      sentiment: "bearish",
      confidence: 65,
      summary: "Yield pressure expected with inflation concerns",
      factors: [
        "Interest rate expectations",
        "Inflation data",
        "Supply dynamics",
      ],
      updatedAt: new Date(),
    },
  ];
}

/**
 * Process chat message and generate AI response
 */
export async function processPrometheusChat(
  message: string,
  context: PrometheusContext
): Promise<ChatMessage> {
  // Simple intent detection
  const lowerMessage = message.toLowerCase();

  let response: string;
  let suggestions: string[] = [];

  if (
    lowerMessage.includes("portfolio") ||
    lowerMessage.includes("holdings")
  ) {
    response = `Your portfolio is currently valued at $${context.portfolioValue.toLocaleString()}. Based on your ${context.riskProfile} risk profile, I'm actively managing your investments to optimize returns while managing risk.`;
    suggestions = [
      "Show my allocation",
      "Rebalancing suggestions",
      "Recent trades",
    ];
  } else if (lowerMessage.includes("risk") || lowerMessage.includes("safe")) {
    response = `Your risk profile is set to ${context.riskProfile.replace("_", " ")}. This means I'll prioritize ${
      context.riskProfile === RiskProfile.CONSERVATIVE
        ? "capital preservation"
        : context.riskProfile === RiskProfile.AGGRESSIVE
          ? "growth opportunities"
          : "a balance of growth and stability"
    } in my trading decisions.`;
    suggestions = ["Change my risk profile", "What does this mean?", "Show recommendations"];
  } else if (lowerMessage.includes("trade") || lowerMessage.includes("buy") || lowerMessage.includes("sell")) {
    response = `I've made ${context.recentTrades.length} trades recently. All trades are executed based on market conditions and your risk profile. Would you like to see the details?`;
    suggestions = ["Show recent trades", "Explain last trade", "Trading strategy"];
  } else if (lowerMessage.includes("help") || lowerMessage.includes("what can you do")) {
    response = `I'm Prometheus, your AI investment assistant. I can help you with:\n\n- Portfolio analysis and recommendations\n- Risk assessment and management\n- Market insights and alerts\n- Trade execution and monitoring\n\nWhat would you like to know more about?`;
    suggestions = ["Portfolio overview", "Market insights", "My risk profile"];
  } else {
    response = `I understand you're asking about "${message}". As your AI assistant, I'm here to help with investment decisions and portfolio management. Could you tell me more about what you'd like to know?`;
    suggestions = ["Portfolio overview", "Risk assessment", "Market insights"];
  }

  return {
    id: `msg_${Date.now()}`,
    role: "assistant",
    content: response,
    timestamp: new Date(),
    metadata: {
      suggestions,
    },
  };
}

/**
 * Get educational content for daily tips
 */
export function getDailyTip(): { title: string; content: string; category: string } {
  const tips = [
    {
      title: "The Power of Compound Interest",
      content: "Even small, consistent investments can grow significantly over time. A $100 monthly investment at 8% annual return becomes over $18,000 in 10 years.",
      category: "basics",
    },
    {
      title: "Diversification Matters",
      content: "Don't put all your eggs in one basket. Spreading investments across different asset classes reduces risk without necessarily reducing returns.",
      category: "strategy",
    },
    {
      title: "Emotion is the Enemy",
      content: "The best investors stick to their strategy during market volatility. Panic selling often locks in losses that patient investors avoid.",
      category: "psychology",
    },
    {
      title: "Time in Market vs. Timing Market",
      content: "Research shows that staying invested beats trying to time the market. Missing just the 10 best days in a decade can halve your returns.",
      category: "strategy",
    },
    {
      title: "Understanding Risk Tolerance",
      content: "Your risk tolerance isn't just about how much loss you can handle—it's about how much volatility you can stomach without making poor decisions.",
      category: "risk",
    },
  ];

  const dayIndex = new Date().getDate() % tips.length;
  return tips[dayIndex];
}
