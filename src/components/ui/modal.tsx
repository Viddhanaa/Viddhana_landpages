"use client";

import React, {
  forwardRef,
  HTMLAttributes,
  useEffect,
  useCallback,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "./utils";

export interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  preventScroll?: boolean;
}

export interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export interface ModalContentProps extends HTMLAttributes<HTMLDivElement> {
  noPadding?: boolean;
}

export interface ModalFooterProps extends HTMLAttributes<HTMLDivElement> {
  align?: "left" | "center" | "right" | "between";
}

const sizeStyles: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]",
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 300,
      damping: 24,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: {
      duration: 0.15,
    },
  },
};

export const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      isOpen,
      onClose,
      size = "md",
      closeOnOverlayClick = true,
      closeOnEscape = true,
      showCloseButton = true,
      preventScroll = true,
      className,
      children,
    },
    ref
  ) => {
    const handleEscape = useCallback(
      (e: KeyboardEvent) => {
        if (e.key === "Escape" && closeOnEscape) {
          onClose();
        }
      },
      [closeOnEscape, onClose]
    );

    useEffect(() => {
      if (isOpen) {
        document.addEventListener("keydown", handleEscape);
        if (preventScroll) {
          document.body.style.overflow = "hidden";
        }
      }

      return () => {
        document.removeEventListener("keydown", handleEscape);
        if (preventScroll) {
          document.body.style.overflow = "";
        }
      };
    }, [isOpen, handleEscape, preventScroll]);

    return (
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Overlay */}
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={overlayVariants}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeOnOverlayClick ? onClose : undefined}
            />

            {/* Modal */}
            <motion.div
              ref={ref}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={modalVariants}
              className={cn(
                "relative w-full mx-4",
                "bg-white dark:bg-neutral-900",
                "rounded-2xl shadow-2xl",
                "overflow-hidden",
                sizeStyles[size],
                className
              )}
              role="dialog"
              aria-modal="true"
            >
              {showCloseButton && (
                <button
                  type="button"
                  onClick={onClose}
                  className={cn(
                    "absolute top-4 right-4 z-10",
                    "p-2 rounded-full",
                    "text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200",
                    "hover:bg-neutral-100 dark:hover:bg-neutral-800",
                    "transition-colors duration-150",
                    "focus:outline-none focus:ring-2 focus:ring-[#00C853]/50"
                  )}
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
              {children}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
  }
);

Modal.displayName = "Modal";

export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(
  (
    { title, subtitle, className, children, ...props },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "px-6 py-4 border-b border-neutral-200 dark:border-neutral-800",
          className
        )}
        {...props}
      >
        {(title || subtitle) ? (
          <div className="flex items-start justify-between gap-4 pr-8">
            <div className="flex-1 min-w-0">
              {title && (
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        ) : (
          children
        )}
      </div>
    );
  }
);

ModalHeader.displayName = "ModalHeader";

export const ModalContent = forwardRef<HTMLDivElement, ModalContentProps>(
  ({ noPadding = false, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "max-h-[60vh] overflow-y-auto",
          !noPadding && "p-6",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

ModalContent.displayName = "ModalContent";

export const ModalFooter = forwardRef<HTMLDivElement, ModalFooterProps>(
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

ModalFooter.displayName = "ModalFooter";

export default Modal;
