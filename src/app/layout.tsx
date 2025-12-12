import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider, Web3Provider, StoreProvider } from "@/providers";

// Fonts
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Metadata
export const metadata: Metadata = {
  title: {
    default: "VIDDHANA | Democratizing Wealth through AI & Blockchain",
    template: "%s | VIDDHANA",
  },
  description:
    "VIDDHANA is a revolutionary Web3 platform combining AI-powered wealth management, Layer 3 blockchain infrastructure, and tokenized real-world assets to democratize access to financial opportunities.",
  keywords: [
    "VIDDHANA",
    "DeFi",
    "RWA",
    "Real World Assets",
    "Tokenization",
    "AI",
    "Blockchain",
    "Web3",
    "Cryptocurrency",
    "Layer 3",
    "Wealth Management",
    "Staking",
    "Yield Farming",
    "Atlas Chain",
    "AI Prometheus",
    "WealthForge",
  ],
  metadataBase: new URL("https://viddhana.com"),
  authors: [{ name: "VIDDHANA Team", url: "https://viddhana.com" }],
  creator: "VIDDHANA",
  publisher: "VIDDHANA",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://viddhana.com",
    siteName: "VIDDHANA",
    title: "VIDDHANA | Democratizing Wealth through AI & Blockchain",
    description:
      "Revolutionary Web3 platform combining AI-powered wealth management, L3 blockchain, and tokenized real-world assets.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VIDDHANA Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VIDDHANA | Democratizing Wealth",
    description:
      "AI-powered wealth management + L3 blockchain + tokenized RWAs",
    creator: "@viddhana",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/logo_headerr.png", sizes: "180x180" }],
    shortcut: "/favicon.png",
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://viddhana.com",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <StoreProvider>
            <Web3Provider>
              {children}
            </Web3Provider>
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
