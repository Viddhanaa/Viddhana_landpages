"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  Twitter,
  Github,
  MessageCircle,
  Send,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/components/ui/utils";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerSections: FooterSection[] = [
  {
    title: "Products",
    links: [
      { label: "AI Prometheus", href: "/products/prometheus" },
      { label: "Atlas Chain", href: "/products/atlas-chain" },
      { label: "WealthForge", href: "/products/wealthforge" },
      { label: "DePIN Oracle", href: "/products/depin-oracle" },
      { label: "RWA Marketplace", href: "/rwa/marketplace" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Whitepaper", href: "/whitepaper", external: true },
      { label: "API Reference", href: "/docs/api" },
      { label: "Developer Portal", href: "/developers" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Tokenomics", href: "/tokenomics" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Risk Disclosure", href: "/risk-disclosure" },
      { label: "Compliance", href: "/compliance" },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/viddhana", label: "Twitter" },
  { icon: MessageCircle, href: "https://discord.gg/viddhana", label: "Discord" },
  { icon: Send, href: "https://t.me/viddhana", label: "Telegram" },
  { icon: Github, href: "https://github.com/viddhana", label: "GitHub" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubscribed(true);
    setLoading(false);
    setEmail("");
  };

  return (
    <footer className="relative bg-background-secondary border-t border-border">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <div className="relative container-custom">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-4 space-y-6">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2 group">
                <div className="relative w-10 h-10 flex items-center justify-center">
                  <div className="absolute inset-0 bg-primary-green/20 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-300" />
                  <Sparkles className="w-6 h-6 text-primary-green relative z-10" />
                </div>
                <span className="text-xl font-bold tracking-tight">
                  <span className="text-primary-green">VID</span>
                  <span className="text-foreground">DHANA</span>
                </span>
              </Link>

              {/* Tagline */}
              <p className="text-muted max-w-sm">
                Democratizing wealth through AI-powered insights, Layer 3 blockchain
                infrastructure, and tokenized real-world assets.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-surface hover:bg-surface-elevated border border-border hover:border-primary-green/50 transition-all group"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5 text-muted group-hover:text-primary-green transition-colors" />
                  </a>
                ))}
              </div>

              {/* Newsletter */}
              <div className="space-y-3 pt-4">
                <h4 className="font-semibold text-foreground">Stay Updated</h4>
                <p className="text-sm text-muted">
                  Subscribe to our newsletter for the latest updates and insights.
                </p>
                {subscribed ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-primary-green"
                  >
                    <span className="w-5 h-5 rounded-full bg-primary-green/20 flex items-center justify-center">
                      ✓
                    </span>
                    Thanks for subscribing!
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubscribe} className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-2.5 bg-surface border border-border rounded-lg text-sm focus:outline-none focus:border-primary-green transition-colors"
                      required
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2.5 bg-primary-green text-[#0f172a] rounded-lg font-medium hover:bg-primary-green-dark transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-[#0f172a]/30 border-t-[#0f172a] rounded-full animate-spin" />
                      ) : (
                        <>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Links Sections */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {footerSections.map((section) => (
                  <div key={section.title} className="space-y-4">
                    <h4 className="font-semibold text-foreground">{section.title}</h4>
                    <ul className="space-y-2.5">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          {link.external ? (
                            <a
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm text-muted hover:text-primary-green transition-colors flex items-center gap-1"
                            >
                              {link.label}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <Link
                              href={link.href}
                              className="text-sm text-muted hover:text-primary-green transition-colors"
                            >
                              {link.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted">
              © {new Date().getFullYear()} VIDDHANA. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-sm text-muted flex items-center gap-2">
                <span className="w-2 h-2 bg-primary-green rounded-full animate-pulse" />
                All systems operational
              </span>
              <a
                href="mailto:support@viddhana.io"
                className="text-sm text-muted hover:text-primary-green transition-colors"
              >
                support@viddhana.io
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
