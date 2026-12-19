"use client";

import React, { useEffect } from "react";
import { Icon } from "./Icon";
import { IconButton } from "./Button";
import { cn } from "@/lib/cn";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  icon?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

const DIALOG_WIDTHS = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
};

/**
 * Official Material 3 Dialog (28px / rounded-xl corner radius, tonal container).
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  icon,
  children,
  footer,
  size = "md",
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="m3-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        className="fixed inset-0 bg-scrim backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative z-10 w-full rounded-xl bg-surface-container-high text-on-surface shadow-m3-3 p-6",
          DIALOG_WIDTHS[size]
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {icon && (
              <div className="h-10 w-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <Icon name={icon} size="md" />
              </div>
            )}
            <div>
              <h2 id="m3-dialog-title" className="md-headline-small">
                {title}
              </h2>
              {description && (
                <p className="md-body-medium text-on-surface-variant mt-1">
                  {description}
                </p>
              )}
            </div>
          </div>
          <IconButton icon="close" label="Close dialog" size="sm" onClick={onClose} />
        </div>

        {children && <div className="mt-5">{children}</div>}

        {footer && (
          <div className="mt-6 flex items-center justify-end gap-2">{footer}</div>
        )}
      </div>
    </div>
  );
}

export interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/**
 * Material 3 Modal Side Sheet for detail inspectors and workflows.
 */
export function SideSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: SideSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-scrim backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-surface-container-low text-on-surface shadow-m3-3 rounded-l-xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-outline-variant/60">
          <div className="min-w-0">
            <h2 className="md-title-large truncate">{title}</h2>
            {subtitle && (
              <p className="md-body-small text-on-surface-variant mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
          <IconButton icon="close" label="Close panel" size="sm" onClick={onClose} />
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && (
          <div className="px-6 py-4 border-t border-outline-variant/60 bg-surface-container-low flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </aside>
    </div>
  );
}
