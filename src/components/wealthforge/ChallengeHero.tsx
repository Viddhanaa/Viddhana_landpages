"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  TrendingUp,
  Clock,
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Lock,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ChallengeHeroProps {
  onStartChallenge: () => void;
  isEnrolled?: boolean;
}

const features = [
  {
    icon: DollarSign,
    title: "Low Entry",
    description: "Start with just $50-100 deposit",
  },
  {
    icon: Clock,
    title: "30 Days",
    description: "Full month of AI-powered trading",
  },
  {
    icon: TrendingUp,
    title: "Keep 100% Profits",
    description: "All gains are yours to keep",
  },
  {
    icon: Shield,
    title: "Losses Covered",
    description: "Up to $100 loss protection",
  },
];

const benefits = [
  "AI Prometheus trades 24/7 on your behalf",
  "Real market experience with safety net",
  "Learn investing through daily insights",
  "No hidden fees or charges",
  "Full transparency on all trades",
];

export function ChallengeHero({ onStartChallenge, isEnrolled = false }: ChallengeHeroProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 py-16 lg:py-24">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FFD600]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#2196F3]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD600]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFD600]/10 border border-[#FFD600]/20 mb-6">
                <Sparkles className="w-4 h-4 text-[#FFD600]" />
                <span className="text-sm font-medium text-[#FFD600]">
                  Limited Time Offer
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Risk-Free{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD600] to-[#FFA000]">
                  30-Day
                </span>{" "}
                Trading Trial
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-xl lg:max-w-none">
                Experience AI-powered trading with complete peace of mind.
                Deposit $50-100, let Prometheus AI trade for you, and keep all
                your profits. We cover losses up to $100.
              </p>

              {/* Benefits list */}
              <ul className="space-y-3 mb-8">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 text-neutral-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#00C853] flex-shrink-0" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.div
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                <Button
                  size="lg"
                  onClick={onStartChallenge}
                  disabled={isEnrolled}
                  className="bg-gradient-to-r from-[#FFD600] to-[#FFA000] hover:from-[#FFA000] hover:to-[#FF8F00] text-neutral-900 font-bold px-8 py-6 text-lg shadow-lg shadow-[#FFD600]/25"
                >
                  {isEnrolled ? (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Already Enrolled
                    </>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      Start the Challenge
                      <motion.span
                        animate={{ x: isHovered ? 5 : 0 }}
                        className="ml-2"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </motion.span>
                    </>
                  )}
                </Button>
              </motion.div>

              <p className="mt-4 text-sm text-neutral-400">
                No credit card required. Cancel anytime within 30 days.
              </p>
            </motion.div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              >
                <Card
                  variant="elevated"
                  className="bg-neutral-800/50 backdrop-blur-sm border border-neutral-700/50 hover:border-[#FFD600]/30 transition-colors"
                >
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFD600]/20 to-[#2196F3]/20 mb-4">
                      <feature.icon className="w-6 h-6 text-[#FFD600]" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-neutral-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-neutral-700/50"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 text-neutral-400">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#2196F3]" />
              <span className="text-sm">Secure & Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#2196F3]" />
              <span className="text-sm">Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#00C853]" />
              <span className="text-sm">1000+ Active Challengers</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ChallengeHero;
