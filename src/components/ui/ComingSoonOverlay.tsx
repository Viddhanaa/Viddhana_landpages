import { Rocket, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ComingSoonOverlayProps {
  title?: string;
  description?: string;
  showPreview?: boolean;
  children?: React.ReactNode;
}

export function ComingSoonOverlay({
  title = "Coming Soon",
  description = "This feature is currently in development. Check our roadmap for launch timeline.",
  showPreview = true,
  children,
}: ComingSoonOverlayProps) {
  return (
    <div className="relative min-h-screen">
      {/* Preview content with blur */}
      {showPreview && children && (
        <div className="pointer-events-none select-none opacity-30 blur-[2px]">
          {children}
        </div>
      )}

      {/* Overlay */}
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        <div className="max-w-md mx-auto text-center px-6">
          <div className="w-20 h-20 rounded-2xl bg-primary-green/20 flex items-center justify-center mx-auto mb-6">
            <Rocket className="w-10 h-10 text-primary-green" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
          <p className="text-muted mb-8">{description}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/roadmap"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium bg-primary-green text-[#0f172a] hover:bg-primary-green-dark transition-colors"
            >
              View Roadmap
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium border border-border hover:bg-surface transition-colors"
            >
              Read Documentation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
