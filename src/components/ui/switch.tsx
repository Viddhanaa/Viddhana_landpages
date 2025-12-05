"use client";

import React, { forwardRef, InputHTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  size?: SwitchSize;
  label?: string;
  labelPosition?: "left" | "right";
  description?: string;
  onCheckedChange?: (checked: boolean) => void;
}

const sizeStyles: Record<
  SwitchSize,
  { track: string; thumb: string; translate: string }
> = {
  sm: {
    track: "w-8 h-4",
    thumb: "w-3 h-3",
    translate: "translateX(16px)",
  },
  md: {
    track: "w-10 h-5",
    thumb: "w-4 h-4",
    translate: "translateX(20px)",
  },
  lg: {
    track: "w-12 h-6",
    thumb: "w-5 h-5",
    translate: "translateX(24px)",
  },
};

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      size = "md",
      label,
      labelPosition = "right",
      description,
      disabled,
      checked,
      defaultChecked,
      onChange,
      onCheckedChange,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;
    const isControlled = checked !== undefined;
    const [internalChecked, setInternalChecked] = React.useState(
      defaultChecked || false
    );
    const isChecked = isControlled ? checked : internalChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newChecked = e.target.checked;

      if (!isControlled) {
        setInternalChecked(newChecked);
      }

      onChange?.(e);
      onCheckedChange?.(newChecked);
    };

    const switchElement = (
      <label
        htmlFor={inputId}
        className={cn(
          "relative inline-flex items-center",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        )}
      >
        <input
          ref={ref}
          type="checkbox"
          id={inputId}
          checked={isChecked}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only peer"
          {...props}
        />
        <div
          className={cn(
            "relative rounded-full transition-colors duration-200",
            sizeStyles[size].track,
            isChecked
              ? "bg-[#00C853]"
              : "bg-neutral-300 dark:bg-neutral-600",
            !disabled &&
              "peer-focus-visible:ring-2 peer-focus-visible:ring-[#00C853]/50 peer-focus-visible:ring-offset-2"
          )}
        >
          <motion.div
            className={cn(
              "absolute top-0.5 left-0.5 rounded-full bg-white shadow-sm",
              sizeStyles[size].thumb
            )}
            animate={{
              x: isChecked ? parseInt(sizeStyles[size].translate.match(/\d+/)?.[0] || "0") : 0,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          />
        </div>
      </label>
    );

    if (!label && !description) {
      return <div className={className}>{switchElement}</div>;
    }

    return (
      <div
        className={cn(
          "flex items-start gap-3",
          labelPosition === "left" && "flex-row-reverse justify-end",
          className
        )}
      >
        {switchElement}
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <label
                htmlFor={inputId}
                className={cn(
                  "text-sm font-medium text-neutral-900 dark:text-neutral-100",
                  disabled
                    ? "cursor-not-allowed opacity-50"
                    : "cursor-pointer"
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Switch.displayName = "Switch";

export default Switch;
