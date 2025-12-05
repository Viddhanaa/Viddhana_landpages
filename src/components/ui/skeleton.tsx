"use client";

import React, { forwardRef, HTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export type SkeletonVariant = "text" | "circular" | "rectangular" | "rounded";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
  lines?: number;
  animated?: boolean;
}

const variantStyles: Record<SkeletonVariant, string> = {
  text: "rounded",
  circular: "rounded-full",
  rectangular: "rounded-none",
  rounded: "rounded-lg",
};

const shimmer = {
  hidden: { x: "-100%" },
  visible: {
    x: "100%",
    transition: {
      repeat: Infinity,
      duration: 1.5,
      ease: "linear" as const,
    },
  },
};

export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  (
    {
      variant = "text",
      width,
      height,
      lines = 1,
      animated = true,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const getDefaultHeight = () => {
      if (height) return height;
      switch (variant) {
        case "text":
          return "1rem";
        case "circular":
          return width || "2.5rem";
        default:
          return "6rem";
      }
    };

    const getDefaultWidth = () => {
      if (width) return width;
      switch (variant) {
        case "circular":
          return height || "2.5rem";
        case "text":
          return "100%";
        default:
          return "100%";
      }
    };

    if (variant === "text" && lines > 1) {
      return (
        <div ref={ref} className={cn("space-y-2", className)} {...props}>
          {Array.from({ length: lines }).map((_, index) => (
            <div
              key={index}
              className={cn(
                "relative overflow-hidden",
                "bg-neutral-200 dark:bg-neutral-700",
                variantStyles[variant]
              )}
              style={{
                width: index === lines - 1 ? "75%" : "100%",
                height: getDefaultHeight(),
                ...style,
              }}
            >
              {animated && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent"
                  initial="hidden"
                  animate="visible"
                  variants={shimmer}
                />
              )}
            </div>
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden",
          "bg-neutral-200 dark:bg-neutral-700",
          variantStyles[variant],
          className
        )}
        style={{
          width: getDefaultWidth(),
          height: getDefaultHeight(),
          ...style,
        }}
        {...props}
      >
        {animated && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent"
            initial="hidden"
            animate="visible"
            variants={shimmer}
          />
        )}
      </div>
    );
  }
);

Skeleton.displayName = "Skeleton";

// Compound components for common skeleton patterns
export const SkeletonText = forwardRef<
  HTMLDivElement,
  Omit<SkeletonProps, "variant">
>((props, ref) => <Skeleton ref={ref} variant="text" {...props} />);

SkeletonText.displayName = "SkeletonText";

export const SkeletonCircle = forwardRef<
  HTMLDivElement,
  Omit<SkeletonProps, "variant">
>((props, ref) => <Skeleton ref={ref} variant="circular" {...props} />);

SkeletonCircle.displayName = "SkeletonCircle";

export const SkeletonRect = forwardRef<
  HTMLDivElement,
  Omit<SkeletonProps, "variant">
>((props, ref) => <Skeleton ref={ref} variant="rectangular" {...props} />);

SkeletonRect.displayName = "SkeletonRect";

// Avatar skeleton
export const SkeletonAvatar = forwardRef<
  HTMLDivElement,
  { size?: "sm" | "md" | "lg" } & Omit<SkeletonProps, "variant" | "width" | "height">
>(({ size = "md", ...props }, ref) => {
  const sizes = {
    sm: "2rem",
    md: "2.5rem",
    lg: "3rem",
  };

  return (
    <Skeleton
      ref={ref}
      variant="circular"
      width={sizes[size]}
      height={sizes[size]}
      {...props}
    />
  );
});

SkeletonAvatar.displayName = "SkeletonAvatar";

// Card skeleton
export const SkeletonCard = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "p-4 rounded-xl border border-neutral-200 dark:border-neutral-800",
      "bg-white dark:bg-neutral-900",
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-3 mb-4">
      <SkeletonAvatar />
      <div className="flex-1">
        <Skeleton variant="text" width="40%" className="mb-2" />
        <Skeleton variant="text" width="60%" height="0.75rem" />
      </div>
    </div>
    <Skeleton variant="text" lines={3} className="mb-4" />
    <Skeleton variant="rounded" height="8rem" />
  </div>
));

SkeletonCard.displayName = "SkeletonCard";

export default Skeleton;
