import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes with clsx
 * Handles conflicting classes intelligently
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Design tokens for VIDDHANA platform
 */
export const colors = {
  primary: {
    green: "#00C853",
    greenLight: "#69F0AE",
    greenDark: "#00A843",
  },
  accent: {
    gold: "#FFD700",
    goldLight: "#FFEB3B",
    goldDark: "#FFC107",
  },
  semantic: {
    error: "#F44336",
    errorLight: "#EF5350",
    errorDark: "#D32F2F",
    warning: "#FFD600",
    warningLight: "#FFEB3B",
    warningDark: "#FBC02D",
    info: "#2196F3",
    infoLight: "#64B5F6",
    infoDark: "#1976D2",
    success: "#00C853",
    successLight: "#69F0AE",
    successDark: "#00A843",
  },
  wealth: {
    purple: "#9C27B0",
    purpleLight: "#BA68C8",
    purpleDark: "#7B1FA2",
  },
  neutral: {
    50: "#FAFAFA",
    100: "#F5F5F5",
    200: "#EEEEEE",
    300: "#E0E0E0",
    400: "#BDBDBD",
    500: "#9E9E9E",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
  },
} as const;
