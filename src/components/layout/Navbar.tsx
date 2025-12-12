"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/components/ui/utils";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

const navItems: NavItem[] = [
  {
    label: "Products",
    href: "#",
    children: [
      { label: "Mining Pool", href: "https://pool.viddhana.com", description: "Mine BTCD with our pool" },
      { label: "Web Miner", href: "https://miner.viddhana.com", description: "Browser-based mining dashboard" },
      { label: "Block Explorer", href: "https://explorer.viddhana.com", description: "Explore the blockchain" },
      { label: "RPC Endpoint", href: "https://rpc.viddhana.com", description: "Connect to Viddhana network" },
    ],
  },
  {
    label: "Technology",
    href: "#",
    children: [
      { label: "AI Prometheus", href: "/docs#prometheus", description: "AI-powered wealth management" },
      { label: "Atlas Chain", href: "/docs#atlas-chain", description: "L3 blockchain infrastructure" },
      { label: "WealthForge", href: "/docs#wealthforge", description: "Gamified DeFi challenges" },
      { label: "DePIN Oracle", href: "/docs#depin", description: "Real-world asset data feeds" },
    ],
  },
  { label: "Docs", href: "/docs" },
  { label: "Tokenomics", href: "/tokenomics" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-lg"
          : "bg-transparent"
      )}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <Image
                src="/logo_headerr.png"
                alt="Viddhana Logo"
                width={40}
                height={40}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
                priority
              />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-primary-green">VID</span>
              <span className="text-foreground">DHANA</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {item.children ? (
                  <button
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      "text-muted hover:text-foreground hover:bg-surface"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform",
                        activeDropdown === item.label && "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      pathname === item.href || pathname.startsWith(item.href + "/")
                        ? "text-primary-green"
                        : "text-muted hover:text-foreground hover:bg-surface"
                    )}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown - CSS only */}
                {item.children && activeDropdown === item.label && (
                  <div className="absolute top-full left-0 pt-2 w-64 animate-fade-in">
                    <div className="bg-surface-elevated border border-border rounded-xl shadow-xl overflow-hidden">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex flex-col gap-1 px-4 py-3 hover:bg-surface transition-colors border-b border-border last:border-0"
                        >
                          <span className="font-medium text-foreground">
                            {child.label}
                          </span>
                          {child.description && (
                            <span className="text-xs text-muted">
                              {child.description}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* CTA Button - Desktop */}
            <div className="hidden md:block">
              <Link
                href="/docs"
                className="px-5 py-2.5 rounded-lg font-medium bg-primary-green text-[#0f172a] hover:bg-primary-green-dark transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-surface transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - CSS only */}
      {isOpen && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl animate-fade-in">
          <div className="container-custom py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.children ? item.children[0].href : item.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-lg font-medium transition-colors",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "text-primary-green bg-primary-green/10"
                      : "text-foreground hover:bg-surface"
                  )}
                  onClick={() => !item.children && setIsOpen(false)}
                >
                  {item.label}
                  {item.children && <ChevronDown className="w-4 h-4" />}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-muted hover:text-foreground transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile CTA */}
            <div className="pt-4 border-t border-border">
              <Link
                href="/docs"
                onClick={() => setIsOpen(false)}
                className="block w-full py-3 px-4 rounded-lg font-medium bg-primary-green text-[#0f172a] hover:bg-primary-green-dark transition-colors text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
