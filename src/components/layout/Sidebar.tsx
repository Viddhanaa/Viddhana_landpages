"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Briefcase,
  Store,
  Coins,
  Vote,
  Trophy,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  HelpCircle,
} from "lucide-react";
import { cn } from "@/components/ui/utils";
import {
  useSidebarCollapsed,
  useToggleSidebarCollapse,
} from "@/providers/StoreProvider";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: "green" | "gold" | "purple";
}

const mainNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Portfolio", href: "/dashboard/portfolio", icon: Briefcase },
  { label: "Marketplace", href: "/dashboard/marketplace", icon: Store },
  { label: "Staking", href: "/dashboard/staking", icon: Coins, badge: "12.5% APY", badgeColor: "green" },
  { label: "Governance", href: "/dashboard/governance", icon: Vote },
  { label: "WealthForge", href: "/dashboard/wealthforge", icon: Trophy, badge: "New", badgeColor: "gold" },
];

const secondaryNavItems: NavItem[] = [
  { label: "Profile", href: "/dashboard/profile", icon: User },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help & Support", href: "/dashboard/help", icon: HelpCircle },
];

interface SidebarProps {
  userAvatar?: string;
  userName?: string;
  vdhBalance?: number;
}

export function Sidebar({
  userAvatar = "/avatars/default.png",
  userName = "Anonymous",
  vdhBalance = 0,
}: SidebarProps) {
  const pathname = usePathname();
  const collapsed = useSidebarCollapsed();
  const toggleCollapse = useToggleSidebarCollapse();

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  const getBadgeColor = (color?: "green" | "gold" | "purple") => {
    switch (color) {
      case "green":
        return "bg-primary-green/10 text-primary-green";
      case "gold":
        return "bg-accent-gold/10 text-accent-gold";
      case "purple":
        return "bg-wealth-purple/10 text-wealth-purple";
      default:
        return "bg-surface text-muted";
    }
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-40 flex flex-col bg-background-secondary border-r border-border transition-all duration-300",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="h-20 flex items-center justify-between px-4 border-b border-border">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 flex items-center justify-center flex-shrink-0">
            <Image
              src="/logo_headerr.png"
              alt="Viddhana Logo"
              width={40}
              height={40}
              className="object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="text-xl font-bold tracking-tight whitespace-nowrap overflow-hidden"
              >
                <span className="text-primary-green">VID</span>
                <span className="text-foreground">DHANA</span>
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* User Info */}
      <div className={cn("p-4 border-b border-border", collapsed && "px-3")}>
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-green to-accent-gold p-0.5">
              <div className="w-full h-full rounded-full bg-surface flex items-center justify-center">
                <User className="w-5 h-5 text-muted" />
              </div>
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-primary-green rounded-full border-2 border-background-secondary" />
          </div>
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex-1 min-w-0"
              >
                <p className="text-sm font-medium text-foreground truncate">
                  {userName}
                </p>
                <p className="text-xs text-primary-green font-medium">
                  {vdhBalance.toLocaleString()} VDH
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-1">
        {mainNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
              isActive(item.href)
                ? "bg-primary-green/10 text-primary-green"
                : "text-muted hover:text-foreground hover:bg-surface",
              collapsed && "justify-center px-2"
            )}
          >
            {/* Active Indicator */}
            {isActive(item.href) && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary-green rounded-r-full"
              />
            )}

            <item.icon
              className={cn(
                "w-5 h-5 flex-shrink-0 transition-colors",
                isActive(item.href)
                  ? "text-primary-green"
                  : "text-muted group-hover:text-foreground"
              )}
            />

            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex-1 text-sm font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>

            {!collapsed && item.badge && (
              <span
                className={cn(
                  "px-2 py-0.5 rounded-full text-xs font-medium",
                  getBadgeColor(item.badgeColor)
                )}
              >
                {item.badge}
              </span>
            )}

            {/* Tooltip for collapsed state */}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-surface-elevated border border-border rounded-md text-sm font-medium text-foreground opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                {item.label}
                {item.badge && (
                  <span
                    className={cn(
                      "ml-2 px-1.5 py-0.5 rounded-full text-xs",
                      getBadgeColor(item.badgeColor)
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            )}
          </Link>
        ))}

        {/* Divider */}
        <div className="my-4 border-t border-border" />

        {/* Secondary Navigation */}
        {secondaryNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
              isActive(item.href)
                ? "bg-primary-green/10 text-primary-green"
                : "text-muted hover:text-foreground hover:bg-surface",
              collapsed && "justify-center px-2"
            )}
          >
            <item.icon
              className={cn(
                "w-5 h-5 flex-shrink-0 transition-colors",
                isActive(item.href)
                  ? "text-primary-green"
                  : "text-muted group-hover:text-foreground"
              )}
            />

            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex-1 text-sm font-medium whitespace-nowrap"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Tooltip for collapsed state */}
            {collapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-surface-elevated border border-border rounded-md text-sm font-medium text-foreground opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                {item.label}
              </div>
            )}
          </Link>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-3 border-t border-border space-y-2">
        {/* Logout Button */}
        <button
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all w-full text-muted hover:text-error hover:bg-error/10 group",
            collapsed && "justify-center px-2"
          )}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex-1 text-sm font-medium text-left whitespace-nowrap"
              >
                Disconnect
              </motion.span>
            )}
          </AnimatePresence>

          {/* Tooltip for collapsed state */}
          {collapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-surface-elevated border border-border rounded-md text-sm font-medium text-foreground opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
              Disconnect
            </div>
          )}
        </button>

        {/* Collapse Toggle */}
        <button
          onClick={toggleCollapse}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all w-full text-muted hover:text-foreground hover:bg-surface",
            collapsed && "justify-center px-2"
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="flex-1 text-sm font-medium text-left">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
