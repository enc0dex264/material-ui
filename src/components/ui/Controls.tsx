"use client";

import React from "react";
import { Icon } from "./Icon";
import { cn } from "@/lib/cn";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Authentic Material 3 Switch with inner icon thumb.
 */
export function Switch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className,
}: SwitchProps) {
  return (
    <label
      className={cn(
        "inline-flex items-center justify-between gap-3 cursor-pointer select-none",
        disabled && "opacity-45 pointer-events-none",
        className
      )}
    >
      {(label || description) && (
        <span className="flex flex-col">
          {label && (
            <span className="md-body-medium font-medium text-on-surface">
              {label}
            </span>
          )}
          {description && (
            <span className="md-body-small text-on-surface-variant">
              {description}
            </span>
          )}
        </span>
      )}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "md-focus-ring relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 transition-colors duration-200 cursor-pointer",
          checked
            ? "bg-primary border-primary"
            : "bg-surface-container-highest border-outline"
        )}
      >
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full transition-all duration-200",
            checked
              ? "h-5 w-5 translate-x-5.5 bg-on-primary text-primary"
              : "h-4 w-4 translate-x-1 bg-outline text-surface"
          )}
        >
          {checked && <Icon name="check" size="xs" weight={600} />}
        </span>
      </button>
    </label>
  );
}

export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  checked,
  onChange,
  label,
  disabled = false,
  className,
}: CheckboxProps) {
  return (
    <label
      className={cn(
        "inline-flex items-center gap-2.5 cursor-pointer select-none",
        disabled && "opacity-45 pointer-events-none",
        className
      )}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "md-focus-ring inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-xs border-2 transition-colors duration-150 cursor-pointer",
          checked
            ? "bg-primary border-primary text-on-primary"
            : "bg-transparent border-outline hover:border-on-surface"
        )}
      >
        {checked && <Icon name="check" size="xs" weight={600} />}
      </button>
      {label && <span className="md-body-medium text-on-surface">{label}</span>}
    </label>
  );
}

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: RadioOption[];
  className?: string;
}

export function RadioGroup({
  name,
  value,
  onChange,
  options,
  className,
}: RadioGroupProps) {
  return (
    <div role="radiogroup" aria-label={name} className={cn("flex flex-col gap-2.5", className)}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className="md-focus-ring flex items-start gap-3 text-left p-2 -mx-2 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span
              className={cn(
                "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                active ? "border-primary" : "border-outline"
              )}
            >
              {active && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
            </span>
            <span className="flex flex-col">
              <span className="md-body-medium font-medium text-on-surface">
                {opt.label}
              </span>
              {opt.description && (
                <span className="md-body-small text-on-surface-variant">
                  {opt.description}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
