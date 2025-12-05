"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileText,
  DollarSign,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ChallengeActivationProps {
  onComplete: (depositAmount: number) => void;
  onCancel: () => void;
}

const terms = [
  {
    title: "Deposit Requirements",
    points: [
      "Minimum deposit: $50",
      "Maximum deposit: $100",
      "Deposit is fully refundable",
    ],
  },
  {
    title: "Challenge Duration",
    points: [
      "30-day trading period",
      "Starts immediately upon activation",
      "Cannot be paused or extended",
    ],
  },
  {
    title: "Profit & Loss",
    points: [
      "Keep 100% of all profits",
      "Losses covered up to $100",
      "Payout within 3 business days",
    ],
  },
  {
    title: "AI Trading",
    points: [
      "Prometheus AI trades on your behalf",
      "Diversified across stocks and crypto",
      "Risk-managed according to market conditions",
    ],
  },
];

const steps = [
  { id: 1, title: "Review Terms", icon: FileText },
  { id: 2, title: "Deposit", icon: DollarSign },
  { id: 3, title: "Confirm", icon: ShieldCheck },
  { id: 4, title: "Success", icon: Sparkles },
];

export function ChallengeActivation({ onComplete, onCancel }: ChallengeActivationProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [depositAmount, setDepositAmount] = useState<number>(75);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    if (currentStep === 1 && !agreedToTerms) {
      setError("Please agree to the terms and conditions");
      return;
    }
    if (currentStep === 2) {
      if (depositAmount < 50 || depositAmount > 100) {
        setError("Deposit must be between $50 and $100");
        return;
      }
    }
    setError(null);
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setError(null);
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleConfirm = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setCurrentStep(4);
    } catch {
      setError("Failed to process. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleComplete = () => {
    onComplete(depositAmount);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center">
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    currentStep >= step.id
                      ? "bg-gradient-to-br from-[#FFD600] to-[#FFA000]"
                      : "bg-neutral-800"
                  }`}
                  animate={{
                    scale: currentStep === step.id ? 1.1 : 1,
                  }}
                >
                  {currentStep > step.id ? (
                    <CheckCircle2 className="w-6 h-6 text-neutral-900" />
                  ) : (
                    <step.icon
                      className={`w-6 h-6 ${
                        currentStep >= step.id
                          ? "text-neutral-900"
                          : "text-neutral-500"
                      }`}
                    />
                  )}
                </motion.div>
                <span
                  className={`text-xs mt-2 ${
                    currentStep >= step.id ? "text-white" : "text-neutral-500"
                  }`}
                >
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-4 bg-neutral-800">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#FFD600] to-[#FFA000]"
                    initial={{ width: "0%" }}
                    animate={{
                      width: currentStep > step.id ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <Card variant="elevated" className="bg-neutral-900 border-neutral-800">
        <AnimatePresence mode="wait">
          {/* Step 1: Review Terms */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CardHeader
                title="Review Terms & Conditions"
                subtitle="Please read carefully before proceeding"
              />
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {terms.map((term) => (
                    <div
                      key={term.title}
                      className="p-4 rounded-lg bg-neutral-800/50"
                    >
                      <h4 className="font-semibold text-white mb-2">
                        {term.title}
                      </h4>
                      <ul className="space-y-1">
                        {term.points.map((point) => (
                          <li
                            key={point}
                            className="text-sm text-neutral-400 flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#00C853]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <label className="flex items-start gap-3 p-4 rounded-lg bg-neutral-800/30 border border-neutral-700 cursor-pointer hover:border-[#FFD600]/30 transition-colors">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-neutral-600 text-[#FFD600] focus:ring-[#FFD600]/50"
                  />
                  <span className="text-sm text-neutral-300">
                    I have read and agree to the WealthForge Challenge terms and
                    conditions. I understand that AI trading involves risk and that
                    past performance does not guarantee future results.
                  </span>
                </label>
              </CardContent>
            </motion.div>
          )}

          {/* Step 2: Deposit */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CardHeader
                title="Choose Your Deposit"
                subtitle="Select an amount between $50 and $100"
              />
              <CardContent>
                <div className="space-y-6">
                  {/* Preset Amounts */}
                  <div className="grid grid-cols-3 gap-4">
                    {[50, 75, 100].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => setDepositAmount(amount)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          depositAmount === amount
                            ? "border-[#FFD600] bg-[#FFD600]/10"
                            : "border-neutral-700 bg-neutral-800 hover:border-neutral-600"
                        }`}
                      >
                        <span className="text-2xl font-bold text-white">
                          ${amount}
                        </span>
                        {amount === 50 && (
                          <p className="text-xs text-neutral-400 mt-1">Minimum</p>
                        )}
                        {amount === 75 && (
                          <p className="text-xs text-[#FFD600] mt-1">Popular</p>
                        )}
                        {amount === 100 && (
                          <p className="text-xs text-neutral-400 mt-1">Maximum</p>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div>
                    <label className="block text-sm text-neutral-400 mb-2">
                      Or enter custom amount
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500" />
                      <Input
                        type="number"
                        min={50}
                        max={100}
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(Number(e.target.value))}
                        className="pl-10 bg-neutral-800 border-neutral-700 text-white"
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="p-4 rounded-lg bg-[#2196F3]/10 border border-[#2196F3]/20">
                    <h4 className="font-semibold text-[#2196F3] mb-2">
                      Deposit Summary
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-neutral-300">
                        <span>Deposit Amount</span>
                        <span>${depositAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-neutral-300">
                        <span>Loss Protection</span>
                        <span className="text-[#00C853]">Up to $100</span>
                      </div>
                      <div className="flex justify-between text-neutral-300">
                        <span>Profit Share</span>
                        <span className="text-[#FFD600]">100% Yours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </motion.div>
          )}

          {/* Step 3: Confirm */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CardHeader
                title="Confirm Activation"
                subtitle="Review your challenge details"
              />
              <CardContent>
                <div className="space-y-4">
                  <div className="p-6 rounded-xl bg-gradient-to-br from-[#FFD600]/10 to-[#2196F3]/10 border border-[#FFD600]/20">
                    <div className="text-center mb-6">
                      <p className="text-sm text-neutral-400 mb-1">
                        Your Deposit
                      </p>
                      <p className="text-4xl font-bold text-white">
                        ${depositAmount.toFixed(2)}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-3 rounded-lg bg-neutral-800/50">
                        <p className="text-2xl font-bold text-[#FFD600]">30</p>
                        <p className="text-xs text-neutral-400">Days</p>
                      </div>
                      <div className="p-3 rounded-lg bg-neutral-800/50">
                        <p className="text-2xl font-bold text-[#00C853]">100%</p>
                        <p className="text-xs text-neutral-400">Profit Share</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-neutral-800/50 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#00C853] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-white">
                        Loss Protection Active
                      </p>
                      <p className="text-xs text-neutral-400">
                        Losses up to $100 are covered. You can withdraw at any time.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-[#2196F3]/10 border border-[#2196F3]/20 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-[#2196F3] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#2196F3]">
                        Ready to Start
                      </p>
                      <p className="text-xs text-neutral-400">
                        Once confirmed, Prometheus AI will begin trading immediately.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <CardContent className="py-12">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      delay: 0.2,
                    }}
                    className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#FFD600] to-[#FFA000] mb-6"
                  >
                    <CheckCircle2 className="w-10 h-10 text-neutral-900" />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-2">
                      Challenge Activated!
                    </h2>
                    <p className="text-neutral-400 mb-6">
                      Your 30-day WealthForge Challenge has begun.
                      <br />
                      Prometheus AI is now trading on your behalf.
                    </p>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C853]/10 text-[#00C853] text-sm mb-8">
                      <Sparkles className="w-4 h-4" />
                      <span>AI Trading Active</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-white">
                          ${depositAmount}
                        </p>
                        <p className="text-xs text-neutral-400">Deposited</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-[#FFD600]">30</p>
                        <p className="text-xs text-neutral-400">Days</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-[#00C853]">$100</p>
                        <p className="text-xs text-neutral-400">Protection</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Display */}
        {error && (
          <div className="px-6 pb-4">
            <div className="p-3 rounded-lg bg-[#F44336]/10 border border-[#F44336]/20 flex items-center gap-2 text-[#F44336]">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">{error}</span>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <CardFooter align="between">
          {currentStep < 4 ? (
            <>
              <Button
                variant="ghost"
                onClick={currentStep === 1 ? onCancel : handleBack}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {currentStep === 1 ? "Cancel" : "Back"}
              </Button>

              {currentStep === 3 ? (
                <Button
                  onClick={handleConfirm}
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-[#FFD600] to-[#FFA000] text-neutral-900 font-bold"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 mr-2" />
                      Confirm & Start
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="bg-gradient-to-r from-[#FFD600] to-[#FFA000] text-neutral-900 font-bold"
                >
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </>
          ) : (
            <Button
              onClick={handleComplete}
              fullWidth
              className="bg-gradient-to-r from-[#FFD600] to-[#FFA000] text-neutral-900 font-bold"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

export default ChallengeActivation;
