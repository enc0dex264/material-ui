"use client";

import React from "react";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

export type BadgeTone =
  | "primary"
  | "secondary"
  | "tertiary"
  | "success"
  | "warning"
  | "error"
  | "neutral";

export interface BadgeProps {
  tone?: BadgeTone;
  icon?: string;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}

const BADGE_TONES: Record<BadgeTone, string> = {
  primary: "bg-primary-container text-on-primary-container",
  secondary: "bg-secondary-container text-on-secondary-container",
  tertiary: "bg-tertiary-container text-on-tertiary-container",
  success: "bg-success-container text-on-success-container",
  warning: "bg-warning-container text-on-warning-container",
  error: "bg-error-container text-on-error-container",
  neutral: "bg-surface-container-high text-on-surface-variant",
};

const DOT_TONES: Record<BadgeTone, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  tertiary: "bg-tertiary",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  neutral: "bg-outline",
};

export function Badge({
  tone = "neutral",
  icon,
  dot = false,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 md-label-medium whitespace-nowrap",
        BADGE_TONES[tone],
        className
      )}
    >
      {dot && (
        <span
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", DOT_TONES[tone])}
          aria-hidden="true"
        />
      )}
      {icon && <Icon name={icon} size="xs" />}
      <span>{children}</span>
    </span>
  );
}

export interface ChipProps {
  label: string;
  selected?: boolean;
  icon?: string;
  onClick?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
  className?: string;
}

export function Chip({
  label,
  selected = false,
  icon,
  onClick,
  onRemove,
  disabled = false,
  className,
}: ChipProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "md-focus-ring inline-flex items-center gap-1.5 h-8 px-3.5 rounded-sm md-label-large transition-all duration-150 cursor-pointer select-none",
        "disabled:opacity-40 disabled:pointer-events-none",
        selected
          ? "bg-secondary-container text-on-secondary-container border border-transparent"
          : "bg-transparent text-on-surface-variant border border-outline-variant hover:bg-surface-container",
        className
      )}
    >
      {selected ? (
        <Icon name="check" size="xs" />
      ) : (
        icon && <Icon name={icon} size="xs" />
      )}
      <span>{label}</span>
      {onRemove && (
        <span
          role="button"
          tabIndex={0}
          aria-label={`Remove ${label}`}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.stopPropagation();
              onRemove();
            }
          }}
          className="ml-0.5 -mr-1 rounded-full p-0.5 hover:bg-state-hover inline-flex items-center justify-center"
        >
          <Icon name="close" size="xs" />
        </span>
      )}
    </button>
  );
}
