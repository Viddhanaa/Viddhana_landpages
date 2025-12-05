"use client";

import React, {
  forwardRef,
  createContext,
  useContext,
  useState,
  useCallback,
  HTMLAttributes,
  ButtonHTMLAttributes,
} from "react";
import { motion } from "framer-motion";
import { cn } from "./utils";

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("Tab components must be used within a Tabs component");
  }
  return context;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  fullWidth?: boolean;
}

export interface TabsTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  forceMount?: boolean;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    { defaultValue = "", value, onValueChange, className, children, ...props },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const activeTab = value ?? internalValue;

    const setActiveTab = useCallback(
      (newValue: string) => {
        if (value === undefined) {
          setInternalValue(newValue);
        }
        onValueChange?.(newValue);
      },
      [value, onValueChange]
    );

    return (
      <TabsContext.Provider value={{ activeTab, setActiveTab }}>
        <div ref={ref} className={cn("w-full", className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);

Tabs.displayName = "Tabs";

export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(
  ({ fullWidth = false, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        role="tablist"
        className={cn(
          "inline-flex items-center p-1 rounded-lg",
          "bg-neutral-100 dark:bg-neutral-800",
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

TabsList.displayName = "TabsList";

export const TabsTrigger = forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, icon, badge, disabled, className, children, ...props }, ref) => {
    const { activeTab, setActiveTab } = useTabsContext();
    const isActive = activeTab === value;

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={isActive}
        aria-controls={`tabpanel-${value}`}
        disabled={disabled}
        onClick={() => setActiveTab(value)}
        className={cn(
          "relative flex items-center justify-center gap-2",
          "px-4 py-2 rounded-md",
          "text-sm font-medium",
          "transition-colors duration-200",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00C853]/50",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          isActive
            ? "text-neutral-900 dark:text-neutral-100"
            : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200",
          className
        )}
        {...props}
      >
        {isActive && (
          <motion.div
            layoutId="activeTab"
            className="absolute inset-0 bg-white dark:bg-neutral-700 rounded-md shadow-sm"
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">
          {icon && <span className="w-4 h-4 flex-shrink-0">{icon}</span>}
          {children}
          {badge && (
            <span className="ml-1.5 px-1.5 py-0.5 text-xs rounded-full bg-[#00C853]/10 text-[#00C853]">
              {badge}
            </span>
          )}
        </span>
      </button>
    );
  }
);

TabsTrigger.displayName = "TabsTrigger";

export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(
  ({ value, forceMount = false, className, children }, ref) => {
    const { activeTab } = useTabsContext();
    const isActive = activeTab === value;

    if (!isActive && !forceMount) {
      return null;
    }

    return (
      <motion.div
        ref={ref}
        role="tabpanel"
        id={`tabpanel-${value}`}
        aria-labelledby={`tab-${value}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
        transition={{ duration: 0.2 }}
        hidden={!isActive}
        className={cn("mt-4 focus:outline-none", className)}
        tabIndex={0}
      >
        {children}
      </motion.div>
    );
  }
);

TabsPanel.displayName = "TabsPanel";

export default Tabs;
