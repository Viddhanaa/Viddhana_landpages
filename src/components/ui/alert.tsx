"use client";

import React, { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
  Sparkles,
} from "lucide-react";
import { cn } from "./utils";

export type AlertVariant =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral"
  | "wealth";

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  icon?: React.ReactNode;
  showIcon?: boolean;
  dismissible?: boolean;
  onDismiss?: () => void;
  actions?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

const variantStyles: Record<AlertVariant, { container: string; icon: string }> =
  {
    success: {
      container:
        "bg-[#00C853]/10 border-[#00C853]/30 text-[#00A843] dark:text-[#69F0AE]",
      icon: "text-[#00C853]",
    },
    warning: {
      container:
        "bg-[#FFD600]/10 border-[#FFD600]/30 text-[#B8860B] dark:text-[#FFD600]",
      icon: "text-[#FFD600]",
    },
    error: {
      container:
        "bg-[#F44336]/10 border-[#F44336]/30 text-[#D32F2F] dark:text-[#EF5350]",
      icon: "text-[#F44336]",
    },
    info: {
      container:
        "bg-[#2196F3]/10 border-[#2196F3]/30 text-[#1976D2] dark:text-[#64B5F6]",
      icon: "text-[#2196F3]",
    },
    neutral: {
      container:
        "bg-neutral-100 border-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:border-neutral-700 dark:text-neutral-300",
      icon: "text-neutral-500",
    },
    wealth: {
      container:
        "bg-[#9C27B0]/10 border-[#9C27B0]/30 text-[#7B1FA2] dark:text-[#BA68C8]",
      icon: "text-[#9C27B0]",
    },
  };

const defaultIcons: Record<AlertVariant, React.ReactNode> = {
  success: <CheckCircle2 className="w-5 h-5" />,
  warning: <AlertTriangle className="w-5 h-5" />,
  error: <XCircle className="w-5 h-5" />,
  info: <Info className="w-5 h-5" />,
  neutral: <Info className="w-5 h-5" />,
  wealth: <Sparkles className="w-5 h-5" />,
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "info",
      title,
      icon,
      showIcon = true,
      dismissible = false,
      onDismiss,
      actions,
      className,
      children,
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = React.useState(true);

    const handleDismiss = () => {
      setIsVisible(false);
      onDismiss?.();
    };

    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.2 }}
            role="alert"
            className={cn(
              "relative flex gap-3 p-4 rounded-lg border",
              variantStyles[variant].container,
              className
            )}
          >
            {showIcon && (
              <span className={cn("flex-shrink-0", variantStyles[variant].icon)}>
                {icon || defaultIcons[variant]}
              </span>
            )}

            <div className="flex-1 min-w-0">
              {title && (
                <h5 className="font-semibold mb-1">{title}</h5>
              )}
              {children && (
                <div className="text-sm opacity-90">{children}</div>
              )}
              {actions && <div className="mt-3 flex gap-2">{actions}</div>}
            </div>

            {dismissible && (
              <button
                type="button"
                onClick={handleDismiss}
                className={cn(
                  "flex-shrink-0 p-1 -m-1 rounded",
                  "opacity-60 hover:opacity-100",
                  "transition-opacity duration-150",
                  "focus:outline-none focus:ring-2 focus:ring-current/30"
                )}
                aria-label="Dismiss alert"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);

Alert.displayName = "Alert";

export default Alert;
