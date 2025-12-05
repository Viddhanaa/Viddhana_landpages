"use client";

import React, { forwardRef, InputHTMLAttributes, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { cn } from "./utils";

export type InputSize = "sm" | "md" | "lg";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  size?: InputSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  prefix?: string;
  suffix?: string;
  fullWidth?: boolean;
  showPasswordToggle?: boolean;
}

const sizeStyles: Record<InputSize, { input: string; icon: string }> = {
  sm: {
    input: "h-8 text-sm px-3",
    icon: "w-4 h-4",
  },
  md: {
    input: "h-10 text-base px-4",
    icon: "w-5 h-5",
  },
  lg: {
    input: "h-12 text-lg px-5",
    icon: "w-6 h-6",
  },
};

const labelSizeStyles: Record<InputSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      size = "md",
      leftIcon,
      rightIcon,
      prefix,
      suffix,
      fullWidth = false,
      showPasswordToggle = false,
      type = "text",
      disabled,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = !!error;
    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
      <div className={cn("flex flex-col gap-1.5", fullWidth && "w-full")}>
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              "font-medium text-neutral-700 dark:text-neutral-300",
              labelSizeStyles[size]
            )}
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {prefix && (
            <span
              className={cn(
                "absolute left-0 flex items-center justify-center",
                "text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800",
                "border-r border-neutral-200 dark:border-neutral-700 rounded-l-lg",
                sizeStyles[size].input,
                "px-3"
              )}
            >
              {prefix}
            </span>
          )}

          {leftIcon && !prefix && (
            <span
              className={cn(
                "absolute left-3 flex items-center text-neutral-500 dark:text-neutral-400",
                sizeStyles[size].icon
              )}
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={inputType}
            disabled={disabled}
            className={cn(
              "w-full rounded-lg border bg-white dark:bg-neutral-900",
              "text-neutral-900 dark:text-neutral-100",
              "placeholder:text-neutral-400 dark:placeholder:text-neutral-500",
              "transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-offset-0",
              hasError
                ? "border-[#F44336] focus:ring-[#F44336]/30 focus:border-[#F44336]"
                : "border-neutral-300 dark:border-neutral-700 focus:ring-[#00C853]/30 focus:border-[#00C853]",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-50 dark:disabled:bg-neutral-800",
              sizeStyles[size].input,
              leftIcon && !prefix && "pl-10",
              prefix && "pl-16",
              (rightIcon || (isPassword && showPasswordToggle) || hasError || suffix) && "pr-10",
              suffix && "pr-16",
              fullWidth && "w-full",
              className
            )}
            {...props}
          />

          {suffix && (
            <span
              className={cn(
                "absolute right-0 flex items-center justify-center",
                "text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800",
                "border-l border-neutral-200 dark:border-neutral-700 rounded-r-lg",
                sizeStyles[size].input,
                "px-3"
              )}
            >
              {suffix}
            </span>
          )}

          {!suffix && (
            <div className="absolute right-3 flex items-center gap-2">
              {hasError && (
                <AlertCircle
                  className={cn("text-[#F44336]", sizeStyles[size].icon)}
                />
              )}
              {isPassword && showPasswordToggle && !hasError && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={cn(
                    "text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200",
                    "transition-colors duration-200",
                    sizeStyles[size].icon
                  )}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              )}
              {rightIcon && !hasError && !(isPassword && showPasswordToggle) && (
                <span
                  className={cn(
                    "text-neutral-500 dark:text-neutral-400",
                    sizeStyles[size].icon
                  )}
                >
                  {rightIcon}
                </span>
              )}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {(error || helperText) && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className={cn(
                "text-xs",
                hasError
                  ? "text-[#F44336]"
                  : "text-neutral-500 dark:text-neutral-400"
              )}
            >
              {error || helperText}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
