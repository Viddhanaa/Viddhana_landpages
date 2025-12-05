"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  ChevronRight,
  ChevronLeft,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Clock,
  DollarSign,
  Brain,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  RiskProfile,
  RiskAssessmentAnswers,
  RiskAssessmentResult,
} from "@/lib/types/ai";
import { calculateRiskProfile } from "@/lib/services/prometheus";

interface RiskAssessmentProps {
  onComplete: (result: RiskAssessmentResult) => void;
  onCancel?: () => void;
}

interface Question {
  id: keyof RiskAssessmentAnswers;
  title: string;
  description?: string;
  type: "select" | "slider" | "boolean";
  options?: { value: string; label: string; description?: string }[];
  min?: number;
  max?: number;
}

const questions: Question[] = [
  {
    id: "investmentHorizon",
    title: "What is your investment time horizon?",
    description: "How long do you plan to keep your money invested?",
    type: "select",
    options: [
      { value: "short", label: "Short-term", description: "Less than 1 year" },
      { value: "medium", label: "Medium-term", description: "1-5 years" },
      { value: "long", label: "Long-term", description: "More than 5 years" },
    ],
  },
  {
    id: "primaryGoal",
    title: "What is your primary investment goal?",
    description: "Choose the option that best describes your objective",
    type: "select",
    options: [
      {
        value: "preservation",
        label: "Capital Preservation",
        description: "Protect my money, even if it means lower returns",
      },
      {
        value: "income",
        label: "Income Generation",
        description: "Generate regular income from my investments",
      },
      {
        value: "growth",
        label: "Balanced Growth",
        description: "Grow my wealth with moderate risk",
      },
      {
        value: "aggressive_growth",
        label: "Maximum Growth",
        description: "Maximize returns, willing to accept high risk",
      },
    ],
  },
  {
    id: "financialCapacity",
    title: "How would you rate your financial capacity to handle losses?",
    description: "Consider your income, savings, and financial obligations",
    type: "slider",
    min: 1,
    max: 10,
  },
  {
    id: "riskTolerance",
    title: "How comfortable are you with investment volatility?",
    description: "Rate your emotional tolerance for portfolio value swings",
    type: "slider",
    min: 1,
    max: 10,
  },
  {
    id: "investmentExperience",
    title: "What is your investment experience level?",
    type: "select",
    options: [
      {
        value: "beginner",
        label: "Beginner",
        description: "New to investing or less than 2 years",
      },
      {
        value: "intermediate",
        label: "Intermediate",
        description: "2-5 years of active investing",
      },
      {
        value: "advanced",
        label: "Advanced",
        description: "5+ years with diverse investment types",
      },
    ],
  },
  {
    id: "incomeStability",
    title: "How stable is your current income?",
    type: "select",
    options: [
      {
        value: "unstable",
        label: "Variable/Uncertain",
        description: "Freelance, commission-based, or uncertain",
      },
      {
        value: "stable",
        label: "Stable",
        description: "Regular salary with job security",
      },
      {
        value: "very_stable",
        label: "Very Stable",
        description: "Multiple income sources or guaranteed income",
      },
    ],
  },
  {
    id: "emergencyFund",
    title: "Do you have an emergency fund?",
    description: "At least 3-6 months of expenses saved",
    type: "boolean",
  },
  {
    id: "lossReaction",
    title: "If your portfolio dropped 20% in a month, what would you do?",
    type: "select",
    options: [
      {
        value: "sell_all",
        label: "Sell Everything",
        description: "Exit to prevent further losses",
      },
      {
        value: "sell_some",
        label: "Sell Some",
        description: "Reduce exposure partially",
      },
      {
        value: "hold",
        label: "Hold Steady",
        description: "Wait for recovery",
      },
      {
        value: "buy_more",
        label: "Buy More",
        description: "Take advantage of lower prices",
      },
    ],
  },
];

const getProfileColor = (profile: RiskProfile): string => {
  switch (profile) {
    case RiskProfile.CONSERVATIVE:
      return "#2196F3";
    case RiskProfile.MODERATE_CONSERVATIVE:
      return "#00BCD4";
    case RiskProfile.MODERATE:
      return "#4CAF50";
    case RiskProfile.MODERATE_AGGRESSIVE:
      return "#FF9800";
    case RiskProfile.AGGRESSIVE:
      return "#F44336";
    default:
      return "#2196F3";
  }
};

const getProfileDescription = (profile: RiskProfile): string => {
  switch (profile) {
    case RiskProfile.CONSERVATIVE:
      return "You prefer stability and capital preservation over growth. Your portfolio will focus on bonds, dividend stocks, and low-volatility assets.";
    case RiskProfile.MODERATE_CONSERVATIVE:
      return "You seek modest growth while limiting downside risk. A balanced approach with a tilt toward safer assets suits you.";
    case RiskProfile.MODERATE:
      return "You're comfortable with market fluctuations for potential growth. A diversified 60/40 portfolio aligns with your goals.";
    case RiskProfile.MODERATE_AGGRESSIVE:
      return "You're willing to accept higher volatility for better growth potential. Growth stocks and emerging markets may be suitable.";
    case RiskProfile.AGGRESSIVE:
      return "You prioritize maximum growth and can handle significant volatility. High-growth stocks, crypto, and alternatives may suit you.";
    default:
      return "";
  }
};

export function RiskAssessment({ onComplete, onCancel }: RiskAssessmentProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Partial<RiskAssessmentAnswers>>({
    financialCapacity: 5,
    riskTolerance: 5,
  });
  const [result, setResult] = useState<RiskAssessmentResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: string | number | boolean) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // Calculate result
      const riskResult = calculateRiskProfile(answers as RiskAssessmentAnswers);
      setResult(riskResult);
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleComplete = () => {
    if (result) {
      onComplete(result);
    }
  };

  const isAnswered = answers[question.id] !== undefined;

  if (showResult && result) {
    return (
      <Card variant="elevated" className="bg-neutral-900 border-neutral-800 max-w-2xl mx-auto">
        <CardContent className="p-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div
              className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${getProfileColor(result.profile)}20` }}
            >
              <Shield
                className="w-12 h-12"
                style={{ color: getProfileColor(result.profile) }}
              />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">
              Your Risk Profile
            </h2>
            <p
              className="text-xl font-semibold mb-4"
              style={{ color: getProfileColor(result.profile) }}
            >
              {result.profile.replace(/_/g, " ")}
            </p>
            <p className="text-neutral-400 mb-8 max-w-md mx-auto">
              {getProfileDescription(result.profile)}
            </p>

            {/* Score Breakdown */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-lg bg-neutral-800">
                <DollarSign className="w-5 h-5 mx-auto mb-2 text-[#2196F3]" />
                <p className="text-2xl font-bold text-white">
                  {result.breakdown.capacity.toFixed(0)}%
                </p>
                <p className="text-xs text-neutral-400">Financial Capacity</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-800">
                <TrendingUp className="w-5 h-5 mx-auto mb-2 text-[#00C853]" />
                <p className="text-2xl font-bold text-white">
                  {result.breakdown.tolerance.toFixed(0)}%
                </p>
                <p className="text-xs text-neutral-400">Risk Tolerance</p>
              </div>
              <div className="p-4 rounded-lg bg-neutral-800">
                <Brain className="w-5 h-5 mx-auto mb-2 text-[#FFD600]" />
                <p className="text-2xl font-bold text-white">
                  {result.breakdown.knowledge.toFixed(0)}%
                </p>
                <p className="text-xs text-neutral-400">Knowledge Level</p>
              </div>
            </div>

            {/* Overall Score */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-neutral-400">Risk Score</span>
                <span className="text-white font-medium">{result.score}/100</span>
              </div>
              <div className="h-3 bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, #2196F3, ${getProfileColor(result.profile)})`,
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-neutral-500 mt-1">
                <span>Conservative</span>
                <span>Aggressive</span>
              </div>
            </div>

            {/* Recommendations */}
            <div className="text-left p-4 rounded-lg bg-neutral-800/50 mb-6">
              <h3 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#FFD600]" />
                Recommended Actions
              </h3>
              <ul className="space-y-2">
                {result.recommendations.slice(0, 3).map((rec, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2 text-sm text-neutral-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00C853] flex-shrink-0 mt-0.5" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <Button
              onClick={handleComplete}
              fullWidth
              className="bg-gradient-to-r from-[#2196F3] to-[#00C853]"
            >
              Continue with This Profile
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="bg-neutral-900 border-neutral-800 max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="h-1 bg-neutral-800">
        <motion.div
          className="h-full bg-gradient-to-r from-[#2196F3] to-[#00C853]"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <CardHeader
        title={
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#2196F3]" />
            <span>Risk Assessment</span>
          </div>
        }
        subtitle={`Question ${currentQuestion + 1} of ${questions.length}`}
      />

      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold text-white mb-2">
              {question.title}
            </h2>
            {question.description && (
              <p className="text-neutral-400 text-sm mb-6">
                {question.description}
              </p>
            )}

            {/* Select Options */}
            {question.type === "select" && question.options && (
              <div className="space-y-3">
                {question.options.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      answers[question.id] === option.value
                        ? "border-[#2196F3] bg-[#2196F3]/10"
                        : "border-neutral-700 bg-neutral-800 hover:border-neutral-600"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{option.label}</p>
                        {option.description && (
                          <p className="text-sm text-neutral-400 mt-1">
                            {option.description}
                          </p>
                        )}
                      </div>
                      {answers[question.id] === option.value && (
                        <CheckCircle2 className="w-5 h-5 text-[#2196F3]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Slider */}
            {question.type === "slider" && (
              <div className="py-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-neutral-400">Low</span>
                  <span className="text-3xl font-bold text-white">
                    {answers[question.id] as number}
                  </span>
                  <span className="text-sm text-neutral-400">High</span>
                </div>
                <input
                  type="range"
                  min={question.min || 1}
                  max={question.max || 10}
                  value={(answers[question.id] as number) || 5}
                  onChange={(e) => handleAnswer(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-[#2196F3]"
                />
                <div className="flex justify-between mt-2">
                  {Array.from({ length: (question.max || 10) - (question.min || 1) + 1 }, (_, i) => (
                    <span
                      key={i}
                      className="text-xs text-neutral-500"
                    >
                      {(question.min || 1) + i}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Boolean */}
            {question.type === "boolean" && (
              <div className="flex gap-4">
                <button
                  onClick={() => handleAnswer(true)}
                  className={`flex-1 p-6 rounded-lg border-2 transition-all ${
                    answers[question.id] === true
                      ? "border-[#00C853] bg-[#00C853]/10"
                      : "border-neutral-700 bg-neutral-800 hover:border-neutral-600"
                  }`}
                >
                  <CheckCircle2
                    className={`w-8 h-8 mx-auto mb-2 ${
                      answers[question.id] === true
                        ? "text-[#00C853]"
                        : "text-neutral-500"
                    }`}
                  />
                  <p className="font-medium text-white">Yes</p>
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className={`flex-1 p-6 rounded-lg border-2 transition-all ${
                    answers[question.id] === false
                      ? "border-[#F44336] bg-[#F44336]/10"
                      : "border-neutral-700 bg-neutral-800 hover:border-neutral-600"
                  }`}
                >
                  <AlertCircle
                    className={`w-8 h-8 mx-auto mb-2 ${
                      answers[question.id] === false
                        ? "text-[#F44336]"
                        : "text-neutral-500"
                    }`}
                  />
                  <p className="font-medium text-white">No</p>
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </CardContent>

      <CardFooter align="between">
        <Button
          variant="ghost"
          onClick={currentQuestion === 0 ? onCancel : handleBack}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          {currentQuestion === 0 ? "Cancel" : "Back"}
        </Button>
        <Button
          onClick={handleNext}
          disabled={!isAnswered}
          className="bg-[#2196F3] hover:bg-[#1976D2]"
        >
          {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export default RiskAssessment;
