"use client";

import React, {
  forwardRef,
  useState,
  useRef,
  useEffect,
  cloneElement,
  isValidElement,
  ReactElement,
} from "react";
import { motion, AnimatePresence, TargetAndTransition } from "framer-motion";
import { cn } from "./utils";

export type TooltipPosition = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: React.ReactNode;
  position?: TooltipPosition;
  delay?: number;
  disabled?: boolean;
  children: ReactElement;
  className?: string;
}

const positionStyles: Record<TooltipPosition, string> = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
  left: "right-full top-1/2 -translate-y-1/2 mr-2",
  right: "left-full top-1/2 -translate-y-1/2 ml-2",
};

const arrowStyles: Record<TooltipPosition, string> = {
  top: "top-full left-1/2 -translate-x-1/2 border-t-neutral-900 dark:border-t-neutral-700 border-x-transparent border-b-transparent",
  bottom:
    "bottom-full left-1/2 -translate-x-1/2 border-b-neutral-900 dark:border-b-neutral-700 border-x-transparent border-t-transparent",
  left: "left-full top-1/2 -translate-y-1/2 border-l-neutral-900 dark:border-l-neutral-700 border-y-transparent border-r-transparent",
  right:
    "right-full top-1/2 -translate-y-1/2 border-r-neutral-900 dark:border-r-neutral-700 border-y-transparent border-l-transparent",
};

const motionVariants: Record<
  TooltipPosition,
  { initial: TargetAndTransition; animate: TargetAndTransition; exit: TargetAndTransition }
> = {
  top: {
    initial: { opacity: 0, y: 4 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 4 },
  },
  bottom: {
    initial: { opacity: 0, y: -4 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -4 },
  },
  left: {
    initial: { opacity: 0, x: 4 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 4 },
  },
  right: {
    initial: { opacity: 0, x: -4 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -4 },
  },
};

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      content,
      position = "top",
      delay = 200,
      disabled = false,
      children,
      className,
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const showTooltip = () => {
      if (disabled) return;
      timeoutRef.current = setTimeout(() => setIsVisible(true), delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsVisible(false);
    };

    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    if (!isValidElement(children)) {
      return children;
    }

    const childProps = children.props as Record<string, unknown>;

    return (
      <div ref={ref} className="relative inline-flex">
        {cloneElement(children, {
          onMouseEnter: (e: React.MouseEvent) => {
            showTooltip();
            if (typeof childProps.onMouseEnter === 'function') {
              childProps.onMouseEnter(e);
            }
          },
          onMouseLeave: (e: React.MouseEvent) => {
            hideTooltip();
            if (typeof childProps.onMouseLeave === 'function') {
              childProps.onMouseLeave(e);
            }
          },
          onFocus: (e: React.FocusEvent) => {
            showTooltip();
            if (typeof childProps.onFocus === 'function') {
              childProps.onFocus(e);
            }
          },
          onBlur: (e: React.FocusEvent) => {
            hideTooltip();
            if (typeof childProps.onBlur === 'function') {
              childProps.onBlur(e);
            }
          },
        } as React.HTMLAttributes<HTMLElement>)}

        <AnimatePresence>
          {isVisible && content && (
            <motion.div
              initial={motionVariants[position].initial}
              animate={motionVariants[position].animate}
              exit={motionVariants[position].exit}
              transition={{ duration: 0.15 }}
              className={cn(
                "absolute z-50 px-3 py-1.5",
                "text-sm text-white dark:text-neutral-100",
                "bg-neutral-900 dark:bg-neutral-700",
                "rounded-lg shadow-lg",
                "whitespace-nowrap pointer-events-none",
                positionStyles[position],
                className
              )}
              role="tooltip"
            >
              {content}
              <span
                className={cn(
                  "absolute w-0 h-0 border-4",
                  arrowStyles[position]
                )}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export default Tooltip;
