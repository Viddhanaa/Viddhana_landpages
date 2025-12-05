"use client";

import React, { forwardRef, HTMLAttributes, useState } from "react";
import { cn } from "./utils";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "online" | "offline" | "busy" | "away";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  rounded?: boolean;
  fallbackClassName?: string;
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: AvatarSize;
  children: React.ReactNode;
}

const sizeStyles: Record<AvatarSize, { container: string; text: string; status: string }> = {
  xs: {
    container: "w-6 h-6",
    text: "text-xs",
    status: "w-1.5 h-1.5 border",
  },
  sm: {
    container: "w-8 h-8",
    text: "text-xs",
    status: "w-2 h-2 border-2",
  },
  md: {
    container: "w-10 h-10",
    text: "text-sm",
    status: "w-2.5 h-2.5 border-2",
  },
  lg: {
    container: "w-12 h-12",
    text: "text-base",
    status: "w-3 h-3 border-2",
  },
  xl: {
    container: "w-16 h-16",
    text: "text-xl",
    status: "w-4 h-4 border-2",
  },
};

const statusColors: Record<AvatarStatus, string> = {
  online: "bg-[#00C853]",
  offline: "bg-neutral-400",
  busy: "bg-[#F44336]",
  away: "bg-[#FFD600]",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getColorFromName(name: string): string {
  const colors = [
    "bg-[#00C853]",
    "bg-[#2196F3]",
    "bg-[#9C27B0]",
    "bg-[#FF9800]",
    "bg-[#F44336]",
    "bg-[#00BCD4]",
    "bg-[#4CAF50]",
    "bg-[#E91E63]",
  ];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  return colors[Math.abs(hash) % colors.length];
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = "md",
      status,
      rounded = true,
      fallbackClassName,
      className,
      ...props
    },
    ref
  ) => {
    const [hasError, setHasError] = useState(false);
    const showFallback = !src || hasError;

    return (
      <div
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center flex-shrink-0",
          "overflow-hidden",
          rounded ? "rounded-full" : "rounded-lg",
          sizeStyles[size].container,
          className
        )}
        {...props}
      >
        {showFallback ? (
          <div
            className={cn(
              "w-full h-full flex items-center justify-center font-semibold text-white",
              name ? getColorFromName(name) : "bg-neutral-400",
              sizeStyles[size].text,
              fallbackClassName
            )}
          >
            {name ? getInitials(name) : "?"}
          </div>
        ) : (
          <img
            src={src}
            alt={alt || name || "Avatar"}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover"
          />
        )}

        {status && (
          <span
            className={cn(
              "absolute bottom-0 right-0 rounded-full border-white dark:border-neutral-900",
              sizeStyles[size].status,
              statusColors[status]
            )}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max = 4, size = "md", className, children, ...props }, ref) => {
    const childArray = React.Children.toArray(children);
    const visibleAvatars = childArray.slice(0, max);
    const remainingCount = childArray.length - max;

    return (
      <div
        ref={ref}
        className={cn("flex items-center -space-x-2", className)}
        {...props}
      >
        {visibleAvatars.map((child, index) => {
          if (React.isValidElement<AvatarProps>(child)) {
            return React.cloneElement(child, {
              key: index,
              size,
              className: cn(
                "ring-2 ring-white dark:ring-neutral-900",
                child.props.className
              ),
            });
          }
          return child;
        })}

        {remainingCount > 0 && (
          <div
            className={cn(
              "relative inline-flex items-center justify-center flex-shrink-0",
              "rounded-full ring-2 ring-white dark:ring-neutral-900",
              "bg-neutral-200 dark:bg-neutral-700",
              "text-neutral-600 dark:text-neutral-300",
              sizeStyles[size].container,
              sizeStyles[size].text
            )}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = "AvatarGroup";

export default Avatar;
