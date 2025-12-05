"use client";

import React, { forwardRef, HTMLAttributes } from "react";
import { cn } from "./utils";

export type BadgeVariant =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral"
  | "wealth";
export type BadgeSize = "sm" | "md" | "lg";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
  removable?: boolean;
  onRemove?: () => void;
  icon?: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  success:
    "bg-[#00C853]/10 text-[#00C853] border-[#00C853]/20 dark:bg-[#00C853]/20",
  warning:
    "bg-[#FFD600]/10 text-[#B8860B] border-[#FFD600]/30 dark:bg-[#FFD600]/20 dark:text-[#FFD600]",
  error:
    "bg-[#F44336]/10 text-[#F44336] border-[#F44336]/20 dark:bg-[#F44336]/20",
  info: "bg-[#2196F3]/10 text-[#2196F3] border-[#2196F3]/20 dark:bg-[#2196F3]/20",
  neutral:
    "bg-neutral-100 text-neutral-700 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700",
  wealth:
    "bg-[#9C27B0]/10 text-[#9C27B0] border-[#9C27B0]/20 dark:bg-[#9C27B0]/20",
};

const dotColors: Record<BadgeVariant, string> = {
  success: "bg-[#00C853]",
  warning: "bg-[#FFD600]",
  error: "bg-[#F44336]",
  info: "bg-[#2196F3]",
  neutral: "bg-neutral-500",
  wealth: "bg-[#9C27B0]",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "text-xs px-2 py-0.5 gap-1",
  md: "text-sm px-2.5 py-1 gap-1.5",
  lg: "text-base px-3 py-1.5 gap-2",
};

const dotSizeStyles: Record<BadgeSize, string> = {
  sm: "w-1.5 h-1.5",
  md: "w-2 h-2",
  lg: "w-2.5 h-2.5",
};

const iconSizeStyles: Record<BadgeSize, string> = {
  sm: "w-3 h-3",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "neutral",
      size = "md",
      dot = false,
      removable = false,
      onRemove,
      icon,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center font-medium rounded-full border",
          "transition-colors duration-200",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "rounded-full flex-shrink-0",
              dotColors[variant],
              dotSizeStyles[size]
            )}
          />
        )}
        {icon && (
          <span className={cn("flex-shrink-0", iconSizeStyles[size])}>
            {icon}
          </span>
        )}
        {children}
        {removable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove?.();
            }}
            className={cn(
              "ml-0.5 -mr-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10",
              "transition-colors duration-150 p-0.5",
              "focus:outline-none focus:ring-1 focus:ring-current"
            )}
            aria-label="Remove"
          >
            <svg
              className={iconSizeStyles[size]}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export default Badge;
