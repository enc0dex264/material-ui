import React from "react";
import { cn } from "@/lib/cn";

export type CardVariant = "filled" | "elevated" | "outlined";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  filled: "bg-surface-container-low border border-transparent",
  elevated: "bg-surface-container-lowest shadow-m3-1 border border-outline-variant/30",
  outlined: "bg-surface border border-outline-variant",
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  variant = "filled",
  padding = "md",
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg text-on-surface transition-all duration-150",
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        interactive &&
          "cursor-pointer hover:bg-surface-container hover:shadow-m3-1",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  action,
  className,
}: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 mb-4",
        className
      )}
    >
      <div className="min-w-0">
        <h3 className="md-title-medium text-on-surface truncate">{title}</h3>
        {subtitle && (
          <p className="md-body-small text-on-surface-variant mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function CardContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("md-body-medium", className)}>{children}</div>;
}

export function CardFooter({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mt-5 pt-4 border-t border-outline-variant/50 flex items-center justify-end gap-2",
        className
      )}
    >
      {children}
    </div>
  );
}
