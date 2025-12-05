"use client";

import React, {
  forwardRef,
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
  HTMLAttributes,
  ButtonHTMLAttributes,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "./utils";

interface DropdownContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
}

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const context = useContext(DropdownContext);
  if (!context) {
    throw new Error(
      "Dropdown components must be used within a Dropdown component"
    );
  }
  return context;
}

export interface DropdownProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export interface DropdownTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  showChevron?: boolean;
}

export interface DropdownMenuProps extends HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end";
  sideOffset?: number;
}

export interface DropdownItemProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
}

export type DropdownLabelProps = HTMLAttributes<HTMLDivElement>;

export type DropdownSeparatorProps = HTMLAttributes<HTMLDivElement>;

export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(
  ({ children, className, ...props }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const handleClickOutside = useCallback((event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }, []);

    const handleEscape = useCallback((event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }, []);

    useEffect(() => {
      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
        document.removeEventListener("keydown", handleEscape);
      };
    }, [isOpen, handleClickOutside, handleEscape]);

    return (
      <DropdownContext.Provider value={{ isOpen, setIsOpen, triggerRef: triggerRef as React.RefObject<HTMLButtonElement> }}>
        <div
          ref={(node) => {
            (dropdownRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) ref.current = node;
          }}
          className={cn("relative inline-block", className)}
          {...props}
        >
          {children}
        </div>
      </DropdownContext.Provider>
    );
  }
);

Dropdown.displayName = "Dropdown";

export const DropdownTrigger = forwardRef<
  HTMLButtonElement,
  DropdownTriggerProps
>(({ showChevron = true, className, children, ...props }, ref) => {
  const { isOpen, setIsOpen, triggerRef } = useDropdownContext();

  return (
    <button
      ref={(node) => {
        (triggerRef as React.MutableRefObject<HTMLButtonElement | null>).current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      type="button"
      aria-expanded={isOpen}
      aria-haspopup="menu"
      onClick={() => setIsOpen(!isOpen)}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-lg",
        "text-sm font-medium",
        "bg-white dark:bg-neutral-900",
        "border border-neutral-300 dark:border-neutral-700",
        "hover:bg-neutral-50 dark:hover:bg-neutral-800",
        "focus:outline-none focus:ring-2 focus:ring-[#00C853]/50",
        "transition-colors duration-200",
        className
      )}
      {...props}
    >
      {children}
      {showChevron && (
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      )}
    </button>
  );
});

DropdownTrigger.displayName = "DropdownTrigger";

export const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ align = "start", sideOffset = 4, className, children }, ref) => {
    const { isOpen } = useDropdownContext();

    const alignStyles = {
      start: "left-0",
      center: "left-1/2 -translate-x-1/2",
      end: "right-0",
    };

    return (
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "absolute z-50 min-w-[180px]",
              "py-1 rounded-lg shadow-lg",
              "bg-white dark:bg-neutral-900",
              "border border-neutral-200 dark:border-neutral-800",
              alignStyles[align],
              className
            )}
            style={{ marginTop: sideOffset }}
            role="menu"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
);

DropdownMenu.displayName = "DropdownMenu";

export const DropdownItem = forwardRef<HTMLButtonElement, DropdownItemProps>(
  (
    { icon, destructive = false, disabled = false, className, children, onClick, ...props },
    ref
  ) => {
    const { setIsOpen } = useDropdownContext();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled) {
        onClick?.(e);
        setIsOpen(false);
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        role="menuitem"
        disabled={disabled}
        onClick={handleClick}
        className={cn(
          "w-full flex items-center gap-3 px-3 py-2",
          "text-sm text-left",
          "transition-colors duration-150",
          destructive
            ? "text-[#F44336] hover:bg-[#F44336]/10"
            : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800",
          "focus:outline-none focus:bg-neutral-100 dark:focus:bg-neutral-800",
          disabled && "opacity-50 cursor-not-allowed",
          className
        )}
        {...props}
      >
        {icon && (
          <span
            className={cn(
              "w-4 h-4 flex-shrink-0",
              destructive
                ? "text-[#F44336]"
                : "text-neutral-500 dark:text-neutral-400"
            )}
          >
            {icon}
          </span>
        )}
        {children}
      </button>
    );
  }
);

DropdownItem.displayName = "DropdownItem";

export const DropdownLabel = forwardRef<HTMLDivElement, DropdownLabelProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "px-3 py-1.5 text-xs font-semibold uppercase tracking-wider",
          "text-neutral-500 dark:text-neutral-400",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

DropdownLabel.displayName = "DropdownLabel";

export const DropdownSeparator = forwardRef<
  HTMLDivElement,
  DropdownSeparatorProps
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      role="separator"
      className={cn(
        "my-1 h-px bg-neutral-200 dark:bg-neutral-800",
        className
      )}
      {...props}
    />
  );
});

DropdownSeparator.displayName = "DropdownSeparator";

export default Dropdown;
