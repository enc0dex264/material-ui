"use client";

import React from "react";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

export type BannerTone = "info" | "success" | "warning" | "error";

const BANNER_STYLES: Record<BannerTone, { wrap: string; icon: string }> = {
  info: {
    wrap: "bg-info-container text-on-info-container",
    icon: "info",
  },
  success: {
    wrap: "bg-success-container text-on-success-container",
    icon: "check_circle",
  },
  warning: {
    wrap: "bg-warning-container text-on-warning-container",
    icon: "warning",
  },
  error: {
    wrap: "bg-error-container text-on-error-container",
    icon: "error",
  },
};

export function Banner({
  tone = "info",
  title,
  description,
  action,
  className,
}: {
  tone?: BannerTone;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  const style = BANNER_STYLES[tone];

  return (
    <div
      role="status"
      className={cn(
        "flex items-start justify-between gap-4 rounded-lg px-4 py-3.5",
        style.wrap,
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon name={style.icon} size="md" filled className="mt-0.5" />
        <div>
          <p className="md-title-small">{title}</p>
          {description && (
            <p className="md-body-small opacity-90 mt-0.5">{description}</p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ProgressBar({
  value,
  tone = "primary",
  label,
  className,
}: {
  value: number;
  tone?: "primary" | "secondary" | "success" | "warning" | "error";
  label?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const barTone = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    success: "bg-success",
    warning: "bg-warning",
    error: "bg-error",
  }[tone];

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <div className="flex items-center justify-between md-label-medium">
          <span className="text-on-surface-variant">{label}</span>
          <span className="font-mono text-on-surface tabular-nums">
            {clamped}%
          </span>
        </div>
      )}
      <div className="h-1.5 w-full rounded-full bg-surface-container-highest overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300",
            barTone
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

export function Spinner({
  size = "md",
  className,
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dim = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-9 w-9" }[size];
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block rounded-full border-2 border-primary/25 border-t-primary animate-spin",
        dim,
        className
      )}
    />
  );
}

export function EmptyState({
  icon = "inbox",
  title,
  description,
  action,
  className,
}: {
  icon?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-12 px-6 rounded-lg bg-surface-container-low",
        className
      )}
    >
      <div className="h-12 w-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-4">
        <Icon name={icon} size="lg" />
      </div>
      <h3 className="md-title-medium text-on-surface">{title}</h3>
      <p className="md-body-medium text-on-surface-variant max-w-md mt-1">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-md bg-surface-container-high animate-pulse",
        className
      )}
    />
  );
}

export function Avatar({
  initials,
  tone = "primary",
  size = "md",
  className,
}: {
  initials: string;
  tone?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const toneClass = {
    primary: "bg-primary-container text-on-primary-container",
    secondary: "bg-secondary-container text-on-secondary-container",
    tertiary: "bg-tertiary-container text-on-tertiary-container",
  }[tone];

  const sizeClass = {
    sm: "h-8 w-8 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-11 w-11 text-base",
  }[size];

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium select-none shrink-0",
        toneClass,
        sizeClass,
        className
      )}
    >
      {initials.slice(0, 2).toUpperCase()}
    </span>
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <hr
      className={cn(
        "border-0 border-t border-outline-variant/60 my-4",
        className
      )}
    />
  );
}
