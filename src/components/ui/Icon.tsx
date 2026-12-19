"use client";

import React from "react";
import { cn } from "@/lib/cn";

export type IconSize = "xs" | "sm" | "md" | "lg" | "xl";
export type IconTone =
  | "inherit"
  | "primary"
  | "secondary"
  | "tertiary"
  | "muted"
  | "success"
  | "warning"
  | "error";

export interface IconProps {
  /** Official Google Material Symbols Rounded ligature name (e.g., "spark", "dashboard", "search"). */
  name: string;
  size?: IconSize;
  filled?: boolean;
  weight?: 300 | 400 | 500 | 600;
  tone?: IconTone;
  className?: string;
  "aria-label"?: string;
}

const SIZE_MAP: Record<IconSize, { px: number; opsz: number }> = {
  xs: { px: 16, opsz: 20 },
  sm: { px: 18, opsz: 20 },
  md: { px: 20, opsz: 24 },
  lg: { px: 24, opsz: 24 },
  xl: { px: 32, opsz: 40 },
};

const TONE_CLASS: Record<IconTone, string> = {
  inherit: "text-current",
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  muted: "text-on-surface-variant",
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
};

export function Icon({
  name,
  size = "md",
  filled = false,
  weight = 400,
  tone = "inherit",
  className,
  "aria-label": ariaLabel,
}: IconProps) {
  const { px, opsz } = SIZE_MAP[size];

  return (
    <span
      className={cn("material-symbols-rounded", TONE_CLASS[tone], className)}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      style={{
        fontSize: `${px}px`,
        width: `${px}px`,
        height: `${px}px`,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${opsz}`,
      }}
    >
      {name}
    </span>
  );
}
