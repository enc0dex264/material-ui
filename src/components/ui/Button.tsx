"use client";

import React from "react";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "filled"
  | "tonal"
  | "outlined"
  | "text"
  | "elevated";
export type ButtonTone = "primary" | "secondary" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  leadingIcon?: string;
  trailingIcon?: string;
  loading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_TONE_CLASSES: Record<ButtonVariant, Record<ButtonTone, string>> =
  {
    filled: {
      primary:
        "bg-primary text-on-primary hover:brightness-110 active:brightness-95 shadow-none",
      secondary:
        "bg-secondary text-on-secondary hover:brightness-110 active:brightness-95",
      danger:
        "bg-error text-on-error hover:brightness-110 active:brightness-95",
    },
    tonal: {
      primary:
        "bg-primary-container text-on-primary-container hover:brightness-95 active:brightness-90",
      secondary:
        "bg-secondary-container text-on-secondary-container hover:brightness-95 active:brightness-90",
      danger:
        "bg-error-container text-on-error-container hover:brightness-95 active:brightness-90",
    },
    outlined: {
      primary:
        "bg-transparent text-primary border border-outline hover:bg-primary-container/35 active:bg-primary-container/50",
      secondary:
        "bg-transparent text-secondary border border-outline hover:bg-secondary-container/35 active:bg-secondary-container/50",
      danger:
        "bg-transparent text-error border border-error/60 hover:bg-error-container/35 active:bg-error-container/50",
    },
    text: {
      primary:
        "bg-transparent text-primary hover:bg-primary-container/35 active:bg-primary-container/50",
      secondary:
        "bg-transparent text-secondary hover:bg-secondary-container/35 active:bg-secondary-container/50",
      danger:
        "bg-transparent text-error hover:bg-error-container/35 active:bg-error-container/50",
    },
    elevated: {
      primary:
        "bg-surface-container-low text-primary shadow-m3-1 hover:bg-surface-container hover:shadow-m3-2",
      secondary:
        "bg-surface-container-low text-secondary shadow-m3-1 hover:bg-surface-container hover:shadow-m3-2",
      danger:
        "bg-surface-container-low text-error shadow-m3-1 hover:bg-surface-container hover:shadow-m3-2",
    },
  };

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 gap-1.5 text-xs",
  md: "h-10 px-5 gap-2 text-sm",
  lg: "h-12 px-6 gap-2.5 text-sm",
};

export function Button({
  variant = "filled",
  tone = "primary",
  size = "md",
  leadingIcon,
  trailingIcon,
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        "md-focus-ring inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap select-none",
        "transition-all duration-150 cursor-pointer",
        "disabled:opacity-40 disabled:pointer-events-none",
        VARIANT_TONE_CLASSES[variant][tone],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className
      )}
      {...rest}
    >
      {loading ? (
        <span
          className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
          aria-hidden="true"
        />
      ) : (
        leadingIcon && (
          <Icon name={leadingIcon} size={size === "sm" ? "xs" : "sm"} />
        )
      )}
      <span>{children}</span>
      {!loading && trailingIcon && (
        <Icon name={trailingIcon} size={size === "sm" ? "xs" : "sm"} />
      )}
    </button>
  );
}

export type IconButtonVariant = "standard" | "tonal" | "filled" | "outlined";

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label: string;
  variant?: IconButtonVariant;
  size?: ButtonSize;
  filled?: boolean;
}

const ICON_BTN_VARIANTS: Record<IconButtonVariant, string> = {
  standard:
    "bg-transparent text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
  tonal:
    "bg-secondary-container text-on-secondary-container hover:brightness-95",
  filled: "bg-primary text-on-primary hover:brightness-110",
  outlined:
    "bg-transparent text-on-surface-variant border border-outline-variant hover:bg-surface-container",
};

const ICON_BTN_SIZES: Record<ButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export function IconButton({
  icon,
  label,
  variant = "standard",
  size = "md",
  filled = false,
  className,
  type = "button",
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "md-focus-ring inline-flex items-center justify-center rounded-full transition-colors duration-150 cursor-pointer",
        "disabled:opacity-40 disabled:pointer-events-none",
        ICON_BTN_VARIANTS[variant],
        ICON_BTN_SIZES[size],
        className
      )}
      {...rest}
    >
      <Icon
        name={icon}
        size={size === "sm" ? "sm" : "md"}
        filled={filled}
      />
    </button>
  );
}

export interface FABProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: string;
  label?: string;
  tone?: "primary" | "secondary" | "surface";
}

const FAB_TONES = {
  primary:
    "bg-primary-container text-on-primary-container shadow-m3-2 hover:shadow-m3-3 hover:brightness-95",
  secondary:
    "bg-secondary-container text-on-secondary-container shadow-m3-2 hover:shadow-m3-3 hover:brightness-95",
  surface:
    "bg-surface-container-high text-primary shadow-m3-2 hover:shadow-m3-3 hover:bg-surface-container-highest",
};

export function FAB({
  icon,
  label,
  tone = "primary",
  className,
  type = "button",
  ...rest
}: FABProps) {
  return (
    <button
      type={type}
      className={cn(
        "md-focus-ring inline-flex items-center justify-center gap-2.5 rounded-lg font-medium transition-all duration-150 cursor-pointer",
        label ? "h-12 px-5" : "h-14 w-14",
        FAB_TONES[tone],
        className
      )}
      {...rest}
    >
      <Icon name={icon} size="lg" />
      {label && <span className="md-label-large">{label}</span>}
    </button>
  );
}
