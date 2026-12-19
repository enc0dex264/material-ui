"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: string;
  icon?: string;
  badge?: string | number;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ items, activeId, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "inline-flex items-center gap-1 border-b border-outline-variant/60 w-full overflow-x-auto",
        className
      )}
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "md-focus-ring relative inline-flex items-center gap-2 px-4 py-3 md-label-large whitespace-nowrap transition-colors duration-150 cursor-pointer",
              active
                ? "text-primary"
                : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low/70 rounded-t-sm"
            )}
          >
            {item.icon && (
              <Icon name={item.icon} size="sm" filled={active} />
            )}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-medium",
                  active
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-surface-container-high text-on-surface-variant"
                )}
              >
                {item.badge}
              </span>
            )}
            {active && (
              <span className="absolute bottom-0 left-3 right-3 h-0.75 rounded-t-full bg-primary" />
            )}
          </button>
        );
      })}
    </div>
  );
}

export interface SegmentedOption {
  value: string;
  label: string;
  icon?: string;
}

export interface SegmentedButtonProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

/**
 * Official Material 3 Segmented Button Group (pill container with active checkmark).
 */
export function SegmentedButton({
  options,
  value,
  onChange,
  className,
}: SegmentedButtonProps) {
  return (
    <div
      role="group"
      className={cn(
        "inline-flex items-center rounded-full border border-outline-variant overflow-hidden bg-surface",
        className
      )}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "md-focus-ring inline-flex items-center justify-center gap-1.5 h-9 px-4 md-label-large transition-colors duration-150 cursor-pointer whitespace-nowrap",
              idx > 0 && "border-l border-outline-variant",
              active
                ? "bg-secondary-container text-on-secondary-container"
                : "bg-transparent text-on-surface-variant hover:bg-surface-container-low"
            )}
          >
            {active ? (
              <Icon name="check" size="xs" />
            ) : (
              opt.icon && <Icon name={opt.icon} size="xs" />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  className,
}: {
  items: BreadcrumbItem[];
  className?: string;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex items-center gap-1 md-label-medium", className)}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <Icon name="chevron_right" size="xs" tone="muted" />
            )}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={
                  isLast ? "text-on-surface font-medium" : "text-on-surface-variant"
                }
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
