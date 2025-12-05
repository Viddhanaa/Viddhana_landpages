"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  AlertCircle,
  Plus,
  Trash2,
  ChevronDown,
  CheckCircle,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";
import {
  CreateProposalForm,
  ProposalAction,
  ProposalType,
  PROPOSAL_TYPES,
  MIN_STAKE_TO_PROPOSE,
} from "@/lib/types/governance";

interface CreateProposalProps {
  userStake: number;
  onSubmit: (proposal: CreateProposalForm) => Promise<void>;
  onCancel: () => void;
}

export function CreateProposal({
  userStake,
  onSubmit,
  onCancel,
}: CreateProposalProps) {
  const [form, setForm] = useState<CreateProposalForm>({
    title: "",
    summary: "",
    description: "",
    type: "community",
    actions: [],
    discussionLink: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const canPropose = userStake >= MIN_STAKE_TO_PROPOSE;

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  const handleChange = (field: keyof CreateProposalForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleTypeChange = (type: ProposalType) => {
    setForm((prev) => ({ ...prev, type }));
    setShowTypeDropdown(false);
  };

  const addAction = () => {
    const newAction: ProposalAction = {
      id: Date.now().toString(),
      type: "parameterChange",
      target: "",
      description: "",
    };
    setForm((prev) => ({ ...prev, actions: [...prev.actions, newAction] }));
  };

  const updateAction = (id: string, updates: Partial<ProposalAction>) => {
    setForm((prev) => ({
      ...prev,
      actions: prev.actions.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
  };

  const removeAction = (id: string) => {
    setForm((prev) => ({
      ...prev,
      actions: prev.actions.filter((a) => a.id !== id),
    }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!form.title.trim()) {
      newErrors.title = "Title is required";
    } else if (form.title.length < 10) {
      newErrors.title = "Title must be at least 10 characters";
    }

    if (!form.summary.trim()) {
      newErrors.summary = "Summary is required";
    } else if (form.summary.length < 50) {
      newErrors.summary = "Summary must be at least 50 characters";
    }

    if (!form.description.trim()) {
      newErrors.description = "Description is required";
    } else if (form.description.length < 100) {
      newErrors.description = "Description must be at least 100 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedType = PROPOSAL_TYPES.find((t) => t.value === form.type);

  if (!canPropose) {
    return (
      <Card variant="default">
        <CardContent className="py-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FF9800]/10 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-[#FF9800]" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
            Insufficient Staking Level
          </h3>
          <p className="text-neutral-500 dark:text-neutral-400 mb-6 max-w-md mx-auto">
            You need to stake at least{" "}
            <span className="font-semibold text-[#FFD700]">
              {formatNumber(MIN_STAKE_TO_PROPOSE)} VDH
            </span>{" "}
            (Platinum tier) to create proposals. You currently have{" "}
            <span className="font-semibold">{formatNumber(userStake)} VDH</span>{" "}
            staked.
          </p>
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              variant="primary"
              className="bg-[#2196F3] hover:bg-[#1976D2]"
              onClick={() => (window.location.href = "/staking")}
            >
              Stake More VDH
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated">
      <CardHeader
        title="Create New Proposal"
        subtitle="Submit a proposal for community governance"
      />
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {/* Proposal Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Proposal Type
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowTypeDropdown(!showTypeDropdown)}
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-left",
                  "bg-neutral-50 dark:bg-neutral-800",
                  "border-2 border-neutral-200 dark:border-neutral-700",
                  "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                  "flex items-center justify-between",
                  "transition-all duration-200"
                )}
              >
                <div>
                  <span className="font-medium text-neutral-900 dark:text-white">
                    {selectedType?.label}
                  </span>
                  <p className="text-sm text-neutral-500 mt-0.5">
                    {selectedType?.description}
                  </p>
                </div>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-neutral-400 transition-transform",
                    showTypeDropdown && "rotate-180"
                  )}
                />
              </button>
              {showTypeDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute z-10 w-full mt-2 py-2 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-700 shadow-lg"
                >
                  {PROPOSAL_TYPES.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => handleTypeChange(type.value)}
                      className={cn(
                        "w-full px-4 py-3 text-left hover:bg-neutral-50 dark:hover:bg-neutral-800",
                        form.type === type.value && "bg-[#2196F3]/10"
                      )}
                    >
                      <span className="font-medium text-neutral-900 dark:text-white">
                        {type.label}
                      </span>
                      <p className="text-sm text-neutral-500 mt-0.5">
                        {type.description}
                      </p>
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="A clear, concise title for your proposal"
              className={cn(
                "w-full px-4 py-3 rounded-xl",
                "bg-neutral-50 dark:bg-neutral-800",
                "border-2",
                errors.title
                  ? "border-[#F44336]"
                  : "border-neutral-200 dark:border-neutral-700",
                "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                "placeholder:text-neutral-400",
                "transition-all duration-200"
              )}
            />
            {errors.title && (
              <p className="text-sm text-[#F44336]">{errors.title}</p>
            )}
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Summary
            </label>
            <textarea
              value={form.summary}
              onChange={(e) => handleChange("summary", e.target.value)}
              placeholder="A brief summary of your proposal (shown in proposal cards)"
              rows={2}
              className={cn(
                "w-full px-4 py-3 rounded-xl resize-none",
                "bg-neutral-50 dark:bg-neutral-800",
                "border-2",
                errors.summary
                  ? "border-[#F44336]"
                  : "border-neutral-200 dark:border-neutral-700",
                "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                "placeholder:text-neutral-400",
                "transition-all duration-200"
              )}
            />
            {errors.summary && (
              <p className="text-sm text-[#F44336]">{errors.summary}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Full Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Provide a detailed description of your proposal, including motivation, implementation details, and expected outcomes..."
              rows={6}
              className={cn(
                "w-full px-4 py-3 rounded-xl resize-none",
                "bg-neutral-50 dark:bg-neutral-800",
                "border-2",
                errors.description
                  ? "border-[#F44336]"
                  : "border-neutral-200 dark:border-neutral-700",
                "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                "placeholder:text-neutral-400",
                "transition-all duration-200"
              )}
            />
            {errors.description && (
              <p className="text-sm text-[#F44336]">{errors.description}</p>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                <Target className="w-4 h-4 text-[#2196F3]" />
                Proposal Actions (Optional)
              </label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={addAction}
                leftIcon={<Plus className="w-4 h-4" />}
              >
                Add Action
              </Button>
            </div>
            {form.actions.length > 0 && (
              <div className="space-y-3">
                {form.actions.map((action, index) => (
                  <motion.div
                    key={action.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-sm font-medium text-neutral-500">
                        Action {index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeAction(action.id)}
                        className="p-1 rounded hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-400 hover:text-[#F44336] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid gap-3">
                      <input
                        type="text"
                        value={action.target}
                        onChange={(e) =>
                          updateAction(action.id, { target: e.target.value })
                        }
                        placeholder="Target address or parameter"
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-sm"
                      />
                      <input
                        type="text"
                        value={action.description}
                        onChange={(e) =>
                          updateAction(action.id, { description: e.target.value })
                        }
                        placeholder="Action description"
                        className="w-full px-3 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-sm"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Discussion Link */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Discussion Link (Optional)
            </label>
            <input
              type="url"
              value={form.discussionLink}
              onChange={(e) => handleChange("discussionLink", e.target.value)}
              placeholder="Link to forum discussion or Discord thread"
              className={cn(
                "w-full px-4 py-3 rounded-xl",
                "bg-neutral-50 dark:bg-neutral-800",
                "border-2 border-neutral-200 dark:border-neutral-700",
                "focus:border-[#2196F3] focus:ring-2 focus:ring-[#2196F3]/20",
                "placeholder:text-neutral-400",
                "transition-all duration-200"
              )}
            />
          </div>

          {/* Preview */}
          <div className="p-4 rounded-xl bg-[#2196F3]/5 border border-[#2196F3]/20">
            <div className="flex items-center gap-2 text-sm text-[#2196F3] mb-2">
              <FileText className="w-4 h-4" />
              <span className="font-medium">Proposal Preview</span>
            </div>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Once submitted, your proposal will enter a 7-day voting period. A
              quorum of 10% of total voting power is required, and the proposal
              passes with a simple majority.
            </p>
          </div>
        </CardContent>
        <CardFooter align="between">
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            loadingText="Submitting..."
            className="bg-[#2196F3] hover:bg-[#1976D2]"
            leftIcon={<CheckCircle className="w-4 h-4" />}
          >
            Submit Proposal
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default CreateProposal;
