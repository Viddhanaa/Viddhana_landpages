import { NextRequest, NextResponse } from "next/server";
import {
  processPrometheusChat,
  generatePortfolioRecommendations,
  generateAlerts,
  generateMarketInsights,
  getDailyTip,
} from "@/lib/services/prometheus";
import { RiskProfile, PrometheusContext } from "@/lib/types/ai";

// Mock context for demo purposes
const getMockContext = (): PrometheusContext => ({
  userId: "demo_user",
  riskProfile: RiskProfile.MODERATE,
  portfolioValue: 5000,
  activeAlerts: [],
  recentTrades: [
    {
      id: "trade_1",
      asset: "SPY",
      type: "buy",
      amount: 2,
      price: 450,
      timestamp: new Date(Date.now() - 86400000),
      executedBy: "ai",
      reason: "Positive market momentum detected",
    },
    {
      id: "trade_2",
      asset: "BTC",
      type: "buy",
      amount: 0.01,
      price: 42000,
      timestamp: new Date(Date.now() - 172800000),
      executedBy: "ai",
      reason: "Technical breakout pattern",
    },
  ],
  goals: [
    {
      id: "goal_1",
      name: "Emergency Fund",
      targetAmount: 10000,
      currentAmount: 5000,
      deadline: new Date(Date.now() + 365 * 86400000),
      priority: "high",
    },
  ],
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, message, context: userContext } = body;

    const context = userContext || getMockContext();

    switch (action) {
      case "chat": {
        if (!message) {
          return NextResponse.json(
            { error: "Message is required for chat action" },
            { status: 400 }
          );
        }
        const response = await processPrometheusChat(message, context);
        return NextResponse.json({ success: true, data: response });
      }

      case "recommendations": {
        const recommendations = generatePortfolioRecommendations(context);
        return NextResponse.json({ success: true, data: recommendations });
      }

      case "alerts": {
        const alerts = generateAlerts(context);
        return NextResponse.json({ success: true, data: alerts });
      }

      case "insights": {
        const insights = generateMarketInsights();
        return NextResponse.json({ success: true, data: insights });
      }

      case "daily-tip": {
        const tip = getDailyTip();
        return NextResponse.json({ success: true, data: tip });
      }

      default:
        return NextResponse.json(
          { error: "Invalid action. Supported: chat, recommendations, alerts, insights, daily-tip" },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error("Prometheus API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const action = searchParams.get("action");

  const context = getMockContext();

  switch (action) {
    case "insights": {
      const insights = generateMarketInsights();
      return NextResponse.json({ success: true, data: insights });
    }

    case "daily-tip": {
      const tip = getDailyTip();
      return NextResponse.json({ success: true, data: tip });
    }

    case "status": {
      return NextResponse.json({
        success: true,
        data: {
          status: "active",
          version: "1.0.0",
          lastUpdate: new Date().toISOString(),
          capabilities: [
            "portfolio-analysis",
            "risk-assessment",
            "trade-execution",
            "market-insights",
            "alerts",
          ],
        },
      });
    }

    default:
      return NextResponse.json({
        success: true,
        data: {
          message: "Prometheus AI API",
          endpoints: {
            "POST /api/prometheus": {
              actions: ["chat", "recommendations", "alerts", "insights", "daily-tip"],
            },
            "GET /api/prometheus": {
              actions: ["insights", "daily-tip", "status"],
            },
          },
        },
      });
  }
}
