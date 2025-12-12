"use client";

import React, { ReactNode, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  Bell,
  Menu,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Wallet,
  HelpCircle,
  Search,
  Moon,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/components/ui/utils";

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  badge?: string | number;
  badgeColor?: "green" | "gold" | "purple" | "red";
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

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  // Mock user data
  const user = {
    name: "Alex Chen",
    email: "alex.chen@example.com",
    avatar: null,
    walletAddress: "0x1234...5678",
    btcdBalance: 12450,
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  const getBadgeColor = (color?: "green" | "gold" | "purple" | "red") => {
    switch (color) {
      case "green":
        return "bg-primary-green/10 text-primary-green";
      case "gold":
        return "bg-accent-gold/10 text-accent-gold";
      case "purple":
        return "bg-wealth-purple/10 text-wealth-purple";
      case "red":
        return "bg-error/10 text-error";
      default:
        return "bg-surface text-muted";
    }
  };

  const getPageTitle = () => {
    const allItems = [...mainNavItems, ...secondaryNavItems];
    const currentItem = allItems.find((item) => isActive(item.href));
    return currentItem?.label || "Dashboard";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full transform bg-background-secondary border-r border-border transition-all duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          sidebarCollapsed ? "lg:w-20" : "lg:w-64",
          "w-64"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-20 items-center justify-between border-b border-border px-4">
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
                {!sidebarCollapsed && (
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
            <button
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-muted hover:bg-surface lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Info */}
          <div className={cn("p-4 border-b border-border", sidebarCollapsed && "lg:px-3")}>
            <div className={cn("flex items-center gap-3", sidebarCollapsed && "lg:justify-center")}>
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-green to-accent-gold p-0.5">
                  <div className="w-full h-full rounded-full bg-surface flex items-center justify-center">
                    <span className="text-sm font-bold text-foreground">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-primary-green rounded-full border-2 border-background-secondary" />
              </div>
              <AnimatePresence mode="wait">
                {!sidebarCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex-1 min-w-0 hidden lg:block"
                  >
                    <p className="text-sm font-medium text-foreground truncate">
                      {user.name}
                    </p>
                    <p className="text-xs text-primary-green font-medium">
                      {user.btcdBalance.toLocaleString()} BTCD
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Mobile always shows user info */}
              <div className="flex-1 min-w-0 lg:hidden">
                <p className="text-sm font-medium text-foreground truncate">
                  {user.name}
                </p>
                <p className="text-xs text-primary-green font-medium">
                  {user.btcdBalance.toLocaleString()} BTCD
                </p>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-1">
            {mainNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                  isActive(item.href)
                    ? "bg-primary-green/10 text-primary-green"
                    : "text-muted hover:text-foreground hover:bg-surface",
                  sidebarCollapsed && "lg:justify-center lg:px-2"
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
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex-1 text-sm font-medium whitespace-nowrap hidden lg:block"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                
                {/* Mobile always shows label */}
                <span className="flex-1 text-sm font-medium whitespace-nowrap lg:hidden">
                  {item.label}
                </span>

                {!sidebarCollapsed && item.badge && (
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium hidden lg:block",
                      getBadgeColor(item.badgeColor)
                    )}
                  >
                    {item.badge}
                  </span>
                )}
                
                {/* Mobile badge */}
                {item.badge && (
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium lg:hidden",
                      getBadgeColor(item.badgeColor)
                    )}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Tooltip for collapsed state */}
                {sidebarCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-surface-elevated border border-border rounded-md text-sm font-medium text-foreground opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 hidden lg:block">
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
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group relative",
                  isActive(item.href)
                    ? "bg-primary-green/10 text-primary-green"
                    : "text-muted hover:text-foreground hover:bg-surface",
                  sidebarCollapsed && "lg:justify-center lg:px-2"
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
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex-1 text-sm font-medium whitespace-nowrap hidden lg:block"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                
                {/* Mobile always shows label */}
                <span className="flex-1 text-sm font-medium whitespace-nowrap lg:hidden">
                  {item.label}
                </span>

                {/* Tooltip for collapsed state */}
                {sidebarCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-surface-elevated border border-border rounded-md text-sm font-medium text-foreground opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 hidden lg:block">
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
                sidebarCollapsed && "lg:justify-center lg:px-2"
              )}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              <AnimatePresence mode="wait">
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex-1 text-sm font-medium text-left whitespace-nowrap hidden lg:block"
                  >
                    Disconnect
                  </motion.span>
                )}
              </AnimatePresence>
              {/* Mobile */}
              <span className="flex-1 text-sm font-medium text-left whitespace-nowrap lg:hidden">
                Disconnect
              </span>

              {/* Tooltip for collapsed state */}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-surface-elevated border border-border rounded-md text-sm font-medium text-foreground opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50 hidden lg:block">
                  Disconnect
                </div>
              )}
            </button>

            {/* Collapse Toggle - Desktop Only */}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={cn(
                "hidden lg:flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all w-full text-muted hover:text-foreground hover:bg-surface",
                sidebarCollapsed && "justify-center px-2"
              )}
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <>
                  <ChevronLeft className="w-5 h-5" />
                  <span className="flex-1 text-sm font-medium text-left">Collapse</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={cn(
          "transition-all duration-300",
          sidebarCollapsed ? "lg:pl-20" : "lg:pl-64"
        )}
      >
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 backdrop-blur-xl px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-muted hover:bg-surface lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            {/* Search Bar - Desktop */}
            <div className="hidden md:flex items-center gap-2 bg-surface rounded-lg px-3 py-2 w-64 lg:w-80">
              <Search className="w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Search assets, transactions..."
                className="bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted flex-1"
              />
              <kbd className="hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs text-muted bg-surface-elevated rounded border border-border">
                <span>⌘</span>K
              </kbd>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-lg p-2 text-muted hover:bg-surface transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>

            {/* Notifications */}
            <button className="relative rounded-lg p-2 text-muted hover:bg-surface">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
                5
              </span>
            </button>

            {/* Wallet Button */}
            <button className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border hover:border-primary-green/50 transition-colors">
              <Wallet className="h-4 w-4 text-primary-green" />
              <span className="text-sm font-medium text-foreground">
                {user.walletAddress}
              </span>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-lg p-1 hover:bg-surface"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-green to-accent-gold text-[#0f172a] font-bold text-sm">
                  {user.name.charAt(0)}
                </div>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 text-muted transition-transform hidden sm:block",
                    userMenuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setUserMenuOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-surface-elevated py-2 shadow-xl z-50"
                    >
                      <div className="border-b border-border px-4 py-3">
                        <p className="font-medium text-foreground">
                          {user.name}
                        </p>
                        <p className="text-sm text-muted">
                          {user.email}
                        </p>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/dashboard/profile"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-surface"
                        >
                          <User className="h-4 w-4" />
                          Profile
                        </Link>
                        <Link
                          href="/dashboard/settings"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-surface"
                        >
                          <Settings className="h-4 w-4" />
                          Settings
                        </Link>
                      </div>
                      <div className="border-t border-border py-1">
                        <button className="flex w-full items-center gap-2 px-4 py-2 text-sm text-error hover:bg-surface">
                          <LogOut className="h-4 w-4" />
                          Disconnect
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Preview Mode Banner */}
        <div className="bg-gradient-to-r from-primary-green/20 via-blue-500/20 to-purple-500/20 border-b border-primary-green/30">
          <div className="container-custom py-3 flex items-center justify-center gap-3 text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-green/20 text-primary-green text-xs font-medium">
              <span className="w-2 h-2 bg-primary-green rounded-full animate-pulse" />
              Preview Mode
            </span>
            <span className="text-sm text-muted">
              This is a demo preview. Platform launching Q4 2025.
            </span>
            <a
              href="/roadmap"
              className="text-sm font-medium text-primary-green hover:underline"
            >
              View Roadmap →
            </a>
          </div>
        </div>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-4rem)]">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 lg:p-6"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
