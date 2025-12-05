"use client";

import React, { forwardRef, InputHTMLAttributes, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export type SliderSize = "sm" | "md" | "lg";

export interface SliderProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "onChange"> {
  size?: SliderSize;
  label?: string;
  showValue?: boolean;
  showMinMax?: boolean;
  valueFormatter?: (value: number) => string;
  marks?: { value: number; label?: string }[];
  variant?: "default" | "gradient";
  onChange?: (value: number) => void;
}

const sizeStyles: Record<SliderSize, { track: string; thumb: string; mark: string }> = {
  sm: {
    track: "h-1",
    thumb: "w-3 h-3",
    mark: "w-1 h-1",
  },
  md: {
    track: "h-1.5",
    thumb: "w-4 h-4",
    mark: "w-1.5 h-1.5",
  },
  lg: {
    track: "h-2",
    thumb: "w-5 h-5",
    mark: "w-2 h-2",
  },
};

export const Slider = forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      size = "md",
      label,
      showValue = true,
      showMinMax = false,
      valueFormatter = (v) => String(v),
      marks,
      variant = "default",
      min = 0,
      max = 100,
      step = 1,
      value,
      defaultValue,
      disabled,
      onChange,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `slider-${Math.random().toString(36).substr(2, 9)}`;
    const trackRef = useRef<HTMLDivElement>(null);
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(
      Number(defaultValue) || Number(min)
    );
    const currentValue = isControlled ? Number(value) : internalValue;

    const percentage =
      ((currentValue - Number(min)) / (Number(max) - Number(min))) * 100;

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = Number(e.target.value);
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    }, [isControlled, onChange]);

    const getGradient = () => {
      if (variant === "gradient") {
        return "linear-gradient(90deg, #00C853 0%, #FFD700 50%, #F44336 100%)";
      }
      return undefined;
    };

    return (
      <div className={cn("w-full", className)}>
        {(label || showValue) && (
          <div className="flex items-center justify-between mb-2">
            {label && (
              <label
                htmlFor={inputId}
                className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
              >
                {label}
              </label>
            )}
            {showValue && (
              <span className="text-sm font-semibold text-[#00C853]">
                {valueFormatter(currentValue)}
              </span>
            )}
          </div>
        )}

        <div className="relative">
          {/* Track container */}
          <div
            ref={trackRef}
            className={cn(
              "relative w-full rounded-full",
              "bg-neutral-200 dark:bg-neutral-700",
              sizeStyles[size].track
            )}
          >
            {/* Filled track */}
            <motion.div
              className={cn(
                "absolute left-0 top-0 rounded-full",
                sizeStyles[size].track,
                variant !== "gradient" && "bg-[#00C853]"
              )}
              style={{
                width: `${percentage}%`,
                background: getGradient(),
              }}
              initial={false}
              animate={{ width: `${percentage}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />

            {/* Marks */}
            {marks?.map((mark) => {
              const markPercentage =
                ((mark.value - Number(min)) / (Number(max) - Number(min))) * 100;
              return (
                <div
                  key={mark.value}
                  className="absolute top-1/2 -translate-y-1/2"
                  style={{ left: `${markPercentage}%` }}
                >
                  <div
                    className={cn(
                      "rounded-full -translate-x-1/2",
                      currentValue >= mark.value
                        ? "bg-white"
                        : "bg-neutral-400 dark:bg-neutral-500",
                      sizeStyles[size].mark
                    )}
                  />
                  {mark.label && (
                    <span
                      className="absolute top-4 left-1/2 -translate-x-1/2 text-xs text-neutral-500 dark:text-neutral-400 whitespace-nowrap"
                    >
                      {mark.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Native input for accessibility */}
          <input
            ref={ref}
            type="range"
            id={inputId}
            min={min}
            max={max}
            step={step}
            value={currentValue}
            disabled={disabled}
            onChange={handleChange}
            className={cn(
              "absolute inset-0 w-full opacity-0 cursor-pointer",
              disabled && "cursor-not-allowed"
            )}
            {...props}
          />

          {/* Visual thumb */}
          <motion.div
            className={cn(
              "absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none",
              "rounded-full bg-white shadow-md border-2 border-[#00C853]",
              "transition-shadow duration-150",
              !disabled && "hover:shadow-lg",
              sizeStyles[size].thumb
            )}
            style={{ left: `${percentage}%` }}
            initial={false}
            animate={{ left: `${percentage}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>

        {showMinMax && (
          <div className="flex justify-between mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            <span>{valueFormatter(Number(min))}</span>
            <span>{valueFormatter(Number(max))}</span>
          </div>
        )}
      </div>
    );
  }
);

Slider.displayName = "Slider";

export default Slider;
