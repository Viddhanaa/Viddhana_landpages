"use client";

import React, { forwardRef, HTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export type ProgressVariant = "default" | "success" | "warning" | "error" | "wealth";
export type ProgressSize = "sm" | "md" | "lg";

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  size?: ProgressSize;
  showLabel?: boolean;
  labelPosition?: "inside" | "outside" | "tooltip";
  animated?: boolean;
  striped?: boolean;
}

export interface CircularProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  animated?: boolean;
}

const variantStyles: Record<ProgressVariant, string> = {
  default: "bg-[#00C853]",
  success: "bg-[#00C853]",
  warning: "bg-[#FFD600]",
  error: "bg-[#F44336]",
  wealth: "bg-[#9C27B0]",
};

const variantColors: Record<ProgressVariant, string> = {
  default: "#00C853",
  success: "#00C853",
  warning: "#FFD600",
  error: "#F44336",
  wealth: "#9C27B0",
};

const sizeStyles: Record<ProgressSize, string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value,
      max = 100,
      variant = "default",
      size = "md",
      showLabel = false,
      labelPosition = "outside",
      animated = true,
      striped = false,
      className,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        {...props}
      >
        {showLabel && labelPosition === "outside" && (
          <div className="flex justify-between mb-1.5 text-sm">
            <span className="text-neutral-600 dark:text-neutral-400">
              Progress
            </span>
            <span className="font-medium text-neutral-900 dark:text-neutral-100">
              {Math.round(percentage)}%
            </span>
          </div>
        )}

        <div
          className={cn(
            "w-full rounded-full overflow-hidden",
            "bg-neutral-200 dark:bg-neutral-700",
            sizeStyles[size]
          )}
        >
          <motion.div
            initial={animated ? { width: 0 } : false}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={cn(
              "h-full rounded-full relative",
              variantStyles[variant],
              striped &&
                "bg-gradient-to-r from-transparent via-white/20 to-transparent bg-[length:20px_100%] animate-[shimmer_1s_infinite]"
            )}
          >
            {showLabel && labelPosition === "inside" && size === "lg" && (
              <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                {Math.round(percentage)}%
              </span>
            )}
          </motion.div>
        </div>
      </div>
    );
  }
);

Progress.displayName = "Progress";

export const CircularProgress = forwardRef<HTMLDivElement, CircularProgressProps>(
  (
    {
      value,
      max = 100,
      variant = "default",
      size = 64,
      strokeWidth = 4,
      showLabel = true,
      animated = true,
      className,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div
        ref={ref}
        className={cn("relative inline-flex items-center justify-center", className)}
        style={{ width: size, height: size }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        {...props}
      >
        <svg
          className="transform -rotate-90"
          width={size}
          height={size}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-neutral-200 dark:text-neutral-700"
          />
          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={variantColors[variant]}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={animated ? { strokeDashoffset: circumference } : false}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </svg>
        {showLabel && (
          <span
            className="absolute text-sm font-semibold text-neutral-900 dark:text-neutral-100"
            style={{ fontSize: size / 4 }}
          >
            {Math.round(percentage)}%
          </span>
        )}
      </div>
    );
  }
);

CircularProgress.displayName = "CircularProgress";

export default Progress;
