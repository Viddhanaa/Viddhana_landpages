"use client";

import React, { forwardRef, HTMLAttributes } from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

export type CardVariant = "default" | "elevated" | "outlined";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  hoverable?: boolean;
  clickable?: boolean;
}

export interface CardHeaderProps {
  title?: React.ReactNode;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  noPadding?: boolean;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  align?: "left" | "center" | "right" | "between";
}

const variantStyles: Record<CardVariant, string> = {
  default:
    "bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800",
  elevated:
    "bg-white dark:bg-neutral-900 shadow-lg hover:shadow-xl dark:shadow-neutral-950/50",
  outlined:
    "bg-transparent border-2 border-neutral-300 dark:border-neutral-700",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "default",
      hoverable = false,
      clickable = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    if (hoverable || clickable) {
      return (
        <motion.div
          ref={ref}
          whileHover={{ y: -2, transition: { duration: 0.2 } }}
          whileTap={clickable ? { scale: 0.99 } : undefined}
          className={cn(
            "rounded-xl overflow-hidden transition-all duration-200",
            variantStyles[variant],
            hoverable && "hover:border-[#00C853]/30",
            clickable && "cursor-pointer",
            className
          )}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl overflow-hidden transition-all duration-200",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ title, subtitle, action, className, children }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "px-6 py-4 border-b border-neutral-200 dark:border-neutral-800",
          className
        )}
      >
        {(title || subtitle || action) ? (
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              {title && (
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {subtitle}
                </p>
              )}
            </div>
            {action && <div className="flex-shrink-0">{action}</div>}
          </div>
        ) : (
          children
        )}
      </div>
    );
  }
);

CardHeader.displayName = "CardHeader";

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ noPadding = false, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(!noPadding && "p-6", className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ align = "right", className, children, ...props }, ref) => {
    const alignStyles = {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
      between: "justify-between",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "px-6 py-4 border-t border-neutral-200 dark:border-neutral-800",
          "flex items-center gap-3",
          alignStyles[align],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = "CardFooter";

export default Card;
