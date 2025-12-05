"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Users,
  Settings,
  Target,
  UserPlus,
  Shield,
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CommunityDAO,
  DAOType,
  GovernanceType,
  InvestmentStrategy,
  AssetType,
  ASSET_TYPES,
} from "@/lib/types/social";

export interface CreateDAOProps {
  onComplete?: (dao: Partial<CommunityDAO>) => void;
  onCancel?: () => void;
  className?: string;
}

type WizardStep = 1 | 2 | 3 | 4 | 5;

const steps = [
  { step: 1, title: "Basic Info", icon: Users },
  { step: 2, title: "Governance", icon: Settings },
  { step: 3, title: "Strategy", icon: Target },
  { step: 4, title: "Members", icon: UserPlus },
  { step: 5, title: "Confirm", icon: Check },
];

const daoTypes: { value: DAOType; label: string; description: string }[] = [
  { value: "investment-club", label: "Investment Club", description: "Pool resources for joint investments" },
  { value: "yield-farming", label: "Yield Farming", description: "Collective DeFi yield strategies" },
  { value: "venture-capital", label: "Venture Capital", description: "Early-stage project investments" },
  { value: "social-trading", label: "Social Trading", description: "Copy-trade within the community" },
  { value: "charity", label: "Charity", description: "Impact investing and donations" },
  { value: "general", label: "General", description: "Flexible purpose DAO" },
];

const governanceTypes: { value: GovernanceType; label: string; description: string }[] = [
  { value: "token-weighted", label: "Token Weighted", description: "Votes proportional to stake" },
  { value: "quadratic", label: "Quadratic", description: "Square root of stake for voting" },
  { value: "one-person-one-vote", label: "One Person One Vote", description: "Equal voting power" },
  { value: "reputation-weighted", label: "Reputation Weighted", description: "Based on contribution history" },
];

interface DAOFormData {
  // Step 1
  name: string;
  mission: string;
  description: string;
  type: DAOType;
  avatar: string;
  coverImage: string;
  
  // Step 2
  governanceType: GovernanceType;
  proposalThreshold: number;
  votingPeriod: number;
  quorumPercentage: number;
  
  // Step 3
  riskLevel: "conservative" | "moderate" | "aggressive";
  timeHorizon: "short" | "medium" | "long";
  targetReturn: number;
  maxDrawdown: number;
  allowedAssets: AssetType[];
  rebalanceFrequency: "daily" | "weekly" | "monthly" | "quarterly";
  
  // Step 4
  minContribution: number;
  maxMembers: number;
  isOpen: boolean;
  invitedMembers: string[];
}

const defaultFormData: DAOFormData = {
  name: "",
  mission: "",
  description: "",
  type: "investment-club",
  avatar: "",
  coverImage: "",
  governanceType: "token-weighted",
  proposalThreshold: 1000,
  votingPeriod: 72,
  quorumPercentage: 20,
  riskLevel: "moderate",
  timeHorizon: "medium",
  targetReturn: 15,
  maxDrawdown: 20,
  allowedAssets: ["cryptocurrency", "tokenized-stocks"],
  rebalanceFrequency: "monthly",
  minContribution: 100,
  maxMembers: 100,
  isOpen: true,
  invitedMembers: [],
};

export function CreateDAO({ onComplete, onCancel, className }: CreateDAOProps) {
  const [currentStep, setCurrentStep] = useState<WizardStep>(1);
  const [formData, setFormData] = useState<DAOFormData>(defaultFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");

  const updateFormData = <K extends keyof DAOFormData>(
    key: K,
    value: DAOFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = (): boolean => {
    switch (currentStep) {
      case 1:
        return formData.name.length >= 3 && formData.mission.length >= 10;
      case 2:
        return formData.quorumPercentage >= 10 && formData.votingPeriod >= 24;
      case 3:
        return formData.allowedAssets.length > 0;
      case 4:
        return formData.minContribution >= 10;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep((currentStep + 1) as WizardStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as WizardStep);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    const daoData: Partial<CommunityDAO> = {
      name: formData.name,
      mission: formData.mission,
      description: formData.description,
      type: formData.type,
      avatar: formData.avatar || "/default-dao-avatar.png",
      coverImage: formData.coverImage,
      governanceType: formData.governanceType,
      proposalThreshold: formData.proposalThreshold,
      votingPeriod: formData.votingPeriod,
      quorumPercentage: formData.quorumPercentage,
      minContribution: formData.minContribution,
      maxMembers: formData.maxMembers,
      isOpen: formData.isOpen,
      investmentStrategy: {
        focus: [],
        riskLevel: formData.riskLevel,
        timeHorizon: formData.timeHorizon,
        targetReturn: formData.targetReturn,
        maxDrawdown: formData.maxDrawdown,
        rebalanceFrequency: formData.rebalanceFrequency,
        assetAllocation: formData.allowedAssets.map((asset) => ({
          assetType: asset,
          targetPercentage: 100 / formData.allowedAssets.length,
          minPercentage: 0,
          maxPercentage: 100,
        })),
      },
    };

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    onComplete?.(daoData);
  };

  const addInvitedMember = () => {
    if (inviteEmail && !formData.invitedMembers.includes(inviteEmail)) {
      updateFormData("invitedMembers", [...formData.invitedMembers, inviteEmail]);
      setInviteEmail("");
    }
  };

  const removeInvitedMember = (email: string) => {
    updateFormData(
      "invitedMembers",
      formData.invitedMembers.filter((m) => m !== email)
    );
  };

  return (
    <Card variant="elevated" className={cn("max-w-3xl", className)}>
      {/* Progress Steps */}
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            Create a DAO
          </h2>
          <Badge variant="wealth">Step {currentStep} of 5</Badge>
        </div>

        <div className="flex items-center gap-2">
          {steps.map(({ step, title, icon: Icon }) => (
            <React.Fragment key={step}>
              <div
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors",
                  currentStep === step
                    ? "bg-[#9C27B0] text-white"
                    : currentStep > step
                    ? "bg-[#00C853]/10 text-[#00C853]"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-400"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium hidden sm:inline">{title}</span>
              </div>
              {step < 5 && (
                <div
                  className={cn(
                    "flex-1 h-0.5 rounded-full",
                    currentStep > step ? "bg-[#00C853]" : "bg-neutral-200 dark:bg-neutral-700"
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        <AnimatePresence mode="wait">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <StepContainer key="step1">
              <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
              
              <div className="space-y-4">
                <InputField
                  label="DAO Name"
                  value={formData.name}
                  onChange={(value) => updateFormData("name", value)}
                  placeholder="Enter DAO name"
                  required
                />

                <InputField
                  label="Mission Statement"
                  value={formData.mission}
                  onChange={(value) => updateFormData("mission", value)}
                  placeholder="What is your DAO's purpose?"
                  required
                />

                <TextAreaField
                  label="Description"
                  value={formData.description}
                  onChange={(value) => updateFormData("description", value)}
                  placeholder="Describe your DAO in detail..."
                />

                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    DAO Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {daoTypes.map((type) => (
                      <SelectableCard
                        key={type.value}
                        selected={formData.type === type.value}
                        onClick={() => updateFormData("type", type.value)}
                        title={type.label}
                        description={type.description}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </StepContainer>
          )}

          {/* Step 2: Governance */}
          {currentStep === 2 && (
            <StepContainer key="step2">
              <h3 className="text-lg font-semibold mb-4">Governance Settings</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Governance Model
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {governanceTypes.map((gov) => (
                      <SelectableCard
                        key={gov.value}
                        selected={formData.governanceType === gov.value}
                        onClick={() => updateFormData("governanceType", gov.value)}
                        title={gov.label}
                        description={gov.description}
                      />
                    ))}
                  </div>
                </div>

                <SliderField
                  label="Proposal Threshold"
                  value={formData.proposalThreshold}
                  onChange={(value) => updateFormData("proposalThreshold", value)}
                  min={100}
                  max={10000}
                  step={100}
                  unit="VDH"
                  description="Minimum stake to create proposals"
                />

                <SliderField
                  label="Voting Period"
                  value={formData.votingPeriod}
                  onChange={(value) => updateFormData("votingPeriod", value)}
                  min={24}
                  max={168}
                  step={24}
                  unit="hours"
                  description="Duration for voting on proposals"
                />

                <SliderField
                  label="Quorum Percentage"
                  value={formData.quorumPercentage}
                  onChange={(value) => updateFormData("quorumPercentage", value)}
                  min={10}
                  max={50}
                  step={5}
                  unit="%"
                  description="Minimum participation required"
                />
              </div>
            </StepContainer>
          )}

          {/* Step 3: Investment Strategy */}
          {currentStep === 3 && (
            <StepContainer key="step3">
              <h3 className="text-lg font-semibold mb-4">Investment Strategy</h3>
              
              <div className="space-y-6">
                {/* Risk Level */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Risk Level
                  </label>
                  <div className="flex gap-3">
                    {(["conservative", "moderate", "aggressive"] as const).map((level) => (
                      <Button
                        key={level}
                        variant={formData.riskLevel === level ? "primary" : "outline"}
                        onClick={() => updateFormData("riskLevel", level)}
                        className={cn(
                          "flex-1",
                          formData.riskLevel === level && "bg-[#9C27B0] hover:bg-[#7B1FA2]"
                        )}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Time Horizon */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Time Horizon
                  </label>
                  <div className="flex gap-3">
                    {(["short", "medium", "long"] as const).map((horizon) => (
                      <Button
                        key={horizon}
                        variant={formData.timeHorizon === horizon ? "primary" : "outline"}
                        onClick={() => updateFormData("timeHorizon", horizon)}
                        className={cn(
                          "flex-1",
                          formData.timeHorizon === horizon && "bg-[#9C27B0] hover:bg-[#7B1FA2]"
                        )}
                      >
                        {horizon === "short" ? "Short (< 1yr)" : horizon === "medium" ? "Medium (1-3yr)" : "Long (3yr+)"}
                      </Button>
                    ))}
                  </div>
                </div>

                <SliderField
                  label="Target Return"
                  value={formData.targetReturn}
                  onChange={(value) => updateFormData("targetReturn", value)}
                  min={5}
                  max={100}
                  step={5}
                  unit="% APY"
                  description="Annual target return percentage"
                />

                <SliderField
                  label="Max Drawdown"
                  value={formData.maxDrawdown}
                  onChange={(value) => updateFormData("maxDrawdown", value)}
                  min={5}
                  max={50}
                  step={5}
                  unit="%"
                  description="Maximum acceptable loss from peak"
                />

                {/* Allowed Assets */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Allowed Asset Types
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ASSET_TYPES.map((asset) => (
                      <Badge
                        key={asset.value}
                        variant={formData.allowedAssets.includes(asset.value) ? "wealth" : "neutral"}
                        className="cursor-pointer"
                        onClick={() => {
                          const newAssets = formData.allowedAssets.includes(asset.value)
                            ? formData.allowedAssets.filter((a) => a !== asset.value)
                            : [...formData.allowedAssets, asset.value];
                          updateFormData("allowedAssets", newAssets);
                        }}
                      >
                        {asset.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </StepContainer>
          )}

          {/* Step 4: Initial Members */}
          {currentStep === 4 && (
            <StepContainer key="step4">
              <h3 className="text-lg font-semibold mb-4">Membership Settings</h3>
              
              <div className="space-y-6">
                <SliderField
                  label="Minimum Contribution"
                  value={formData.minContribution}
                  onChange={(value) => updateFormData("minContribution", value)}
                  min={10}
                  max={10000}
                  step={10}
                  unit="USD"
                  description="Minimum amount to join"
                />

                <SliderField
                  label="Maximum Members"
                  value={formData.maxMembers}
                  onChange={(value) => updateFormData("maxMembers", value)}
                  min={10}
                  max={1000}
                  step={10}
                  unit="members"
                  description="Maximum DAO membership cap"
                />

                {/* Open/Private */}
                <div className="flex items-center justify-between p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
                  <div>
                    <p className="font-medium text-neutral-900 dark:text-neutral-100">
                      Open Membership
                    </p>
                    <p className="text-sm text-neutral-500">
                      Allow anyone to join without invitation
                    </p>
                  </div>
                  <button
                    onClick={() => updateFormData("isOpen", !formData.isOpen)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-colors duration-200",
                      formData.isOpen ? "bg-[#9C27B0]" : "bg-neutral-300 dark:bg-neutral-600"
                    )}
                  >
                    <motion.div
                      className="w-5 h-5 bg-white rounded-full shadow-md"
                      animate={{ x: formData.isOpen ? 26 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* Invite Members */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Invite Initial Members (Optional)
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="email"
                      placeholder="Enter wallet address or email"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                      className={cn(
                        "flex-1 px-4 py-2 rounded-lg",
                        "bg-neutral-100 dark:bg-neutral-800",
                        "border border-neutral-200 dark:border-neutral-700",
                        "text-neutral-900 dark:text-neutral-100",
                        "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50"
                      )}
                    />
                    <Button variant="outline" onClick={addInvitedMember}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.invitedMembers.map((member) => (
                      <Badge key={member} variant="neutral">
                        {member}
                        <button
                          onClick={() => removeInvitedMember(member)}
                          className="ml-2"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </StepContainer>
          )}

          {/* Step 5: Confirmation */}
          {currentStep === 5 && (
            <StepContainer key="step5">
              <h3 className="text-lg font-semibold mb-4">Review & Confirm</h3>
              
              <div className="space-y-4">
                <SummarySection title="Basic Info">
                  <SummaryItem label="Name" value={formData.name} />
                  <SummaryItem label="Type" value={daoTypes.find(t => t.value === formData.type)?.label || ""} />
                  <SummaryItem label="Mission" value={formData.mission} />
                </SummarySection>

                <SummarySection title="Governance">
                  <SummaryItem 
                    label="Model" 
                    value={governanceTypes.find(g => g.value === formData.governanceType)?.label || ""} 
                  />
                  <SummaryItem label="Voting Period" value={`${formData.votingPeriod} hours`} />
                  <SummaryItem label="Quorum" value={`${formData.quorumPercentage}%`} />
                </SummarySection>

                <SummarySection title="Strategy">
                  <SummaryItem label="Risk Level" value={formData.riskLevel} />
                  <SummaryItem label="Target Return" value={`${formData.targetReturn}% APY`} />
                  <SummaryItem label="Max Drawdown" value={`${formData.maxDrawdown}%`} />
                </SummarySection>

                <SummarySection title="Membership">
                  <SummaryItem label="Min. Contribution" value={`$${formData.minContribution}`} />
                  <SummaryItem label="Max Members" value={formData.maxMembers.toString()} />
                  <SummaryItem label="Open" value={formData.isOpen ? "Yes" : "No"} />
                </SummarySection>

                {/* Warning */}
                <div className="flex items-start gap-3 p-4 rounded-lg bg-[#FFD600]/10 border border-[#FFD600]/30">
                  <Shield className="w-5 h-5 text-[#B8860B] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#B8860B]">Final Step</p>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      Creating a DAO is irreversible. Make sure all settings are correct before proceeding.
                    </p>
                  </div>
                </div>
              </div>
            </StepContainer>
          )}
        </AnimatePresence>
      </CardContent>

      <CardFooter align="between">
        <div className="flex gap-2">
          {currentStep > 1 && (
            <Button
              variant="ghost"
              onClick={handleBack}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              Back
            </Button>
          )}
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </div>

        {currentStep < 5 ? (
          <Button
            variant="primary"
            onClick={handleNext}
            disabled={!canProceed()}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
          >
            Continue
          </Button>
        ) : (
          <Button
            variant="primary"
            onClick={handleSubmit}
            isLoading={isSubmitting}
            loadingText="Creating..."
            leftIcon={<Check className="w-4 h-4" />}
            className="bg-[#9C27B0] hover:bg-[#7B1FA2]"
          >
            Create DAO
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

// Helper Components
function StepContainer({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

function InputField({ label, value, onChange, placeholder, required }: InputFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
        {label} {required && <span className="text-[#F44336]">*</span>}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "w-full px-4 py-2 rounded-lg",
          "bg-neutral-100 dark:bg-neutral-800",
          "border border-neutral-200 dark:border-neutral-700",
          "text-neutral-900 dark:text-neutral-100",
          "placeholder-neutral-500",
          "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50 focus:border-[#9C27B0]"
        )}
      />
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function TextAreaField({ label, value, onChange, placeholder }: TextAreaFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className={cn(
          "w-full px-4 py-2 rounded-lg resize-none",
          "bg-neutral-100 dark:bg-neutral-800",
          "border border-neutral-200 dark:border-neutral-700",
          "text-neutral-900 dark:text-neutral-100",
          "placeholder-neutral-500",
          "focus:outline-none focus:ring-2 focus:ring-[#9C27B0]/50 focus:border-[#9C27B0]"
        )}
      />
    </div>
  );
}

interface SelectableCardProps {
  selected: boolean;
  onClick: () => void;
  title: string;
  description: string;
}

function SelectableCard({ selected, onClick, title, description }: SelectableCardProps) {
  return (
    <motion.div
      className={cn(
        "p-3 rounded-lg cursor-pointer transition-all border-2",
        selected
          ? "border-[#9C27B0] bg-[#9C27B0]/10"
          : "border-neutral-200 dark:border-neutral-700 hover:border-[#9C27B0]/50"
      )}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <p className="font-medium text-neutral-900 dark:text-neutral-100">{title}</p>
      <p className="text-xs text-neutral-500">{description}</p>
    </motion.div>
  );
}

interface SliderFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  description?: string;
}

function SliderField({ label, value, onChange, min, max, step, unit, description }: SliderFieldProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {label}
        </label>
        <span className="text-lg font-bold text-[#9C27B0]">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-[#9C27B0]"
      />
      {description && (
        <p className="text-xs text-neutral-500 mt-1">{description}</p>
      )}
    </div>
  );
}

interface SummarySectionProps {
  title: string;
  children: React.ReactNode;
}

function SummarySection({ title, children }: SummarySectionProps) {
  return (
    <div className="p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800/50">
      <h4 className="font-medium text-neutral-900 dark:text-neutral-100 mb-2">{title}</h4>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

interface SummaryItemProps {
  label: string;
  value: string;
}

function SummaryItem({ label, value }: SummaryItemProps) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-neutral-500">{label}</span>
      <span className="font-medium text-neutral-900 dark:text-neutral-100">{value}</span>
    </div>
  );
}

export default CreateDAO;
