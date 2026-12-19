"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";
import { IconButton } from "./Button";
import { cn } from "@/lib/cn";

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  error?: string;
  leadingIcon?: string;
  trailingIcon?: string;
  variant?: "outlined" | "filled";
}

export function TextField({
  label,
  helperText,
  error,
  leadingIcon,
  trailingIcon,
  variant = "outlined",
  className,
  id,
  ...rest
}: TextFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="md-label-medium text-on-surface-variant"
        >
          {label}
        </label>
      )}
      <div
        className={cn(
          "flex items-center gap-2.5 h-11 px-3.5 rounded-md transition-all duration-150",
          variant === "outlined"
            ? "bg-surface border border-outline-variant focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20"
            : "bg-surface-container-low border border-transparent focus-within:bg-surface focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20",
          error &&
            "border-error focus-within:border-error focus-within:ring-error/20"
        )}
      >
        {leadingIcon && (
          <Icon name={leadingIcon} size="sm" tone={error ? "error" : "muted"} />
        )}
        <input
          id={fieldId}
          className="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant/70 md-body-medium focus:outline-none disabled:opacity-50"
          {...rest}
        />
        {trailingIcon && (
          <Icon
            name={trailingIcon}
            size="sm"
            tone={error ? "error" : "muted"}
          />
        )}
      </div>
      {(error || helperText) && (
        <p
          className={cn(
            "md-body-small",
            error ? "text-error" : "text-on-surface-variant"
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}

export interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  variant?: "outlined" | "filled";
}

export function TextArea({
  label,
  helperText,
  error,
  variant = "outlined",
  className,
  id,
  rows = 3,
  ...rest
}: TextAreaProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <div className={cn("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="md-label-medium text-on-surface-variant"
        >
          {label}
        </label>
      )}
      <textarea
        id={fieldId}
        rows={rows}
        className={cn(
          "w-full p-3.5 rounded-md md-body-medium text-on-surface placeholder:text-on-surface-variant/70 transition-all duration-150 focus:outline-none resize-y",
          variant === "outlined"
            ? "bg-surface border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20"
            : "bg-surface-container-low border border-transparent focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20",
          error && "border-error focus:border-error focus:ring-error/20"
        )}
        {...rest}
      />
      {(error || helperText) && (
        <p
          className={cn(
            "md-body-small",
            error ? "text-error" : "text-on-surface-variant"
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (e: { target: { value: string } }) => void;
  variant?: "outlined" | "filled";
  disabled?: boolean;
  className?: string;
  id?: string;
}

/**
 * Custom Material 3 Select menu — consistent across macOS, Windows, and Linux
 * with zero native browser chrome drift.
 */
export function Select({
  label,
  helperText,
  error,
  options,
  value,
  defaultValue,
  onChange,
  variant = "outlined",
  disabled = false,
  className,
  id,
}: SelectProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? options[0]?.value ?? ""
  );

  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption =
    options.find((o) => o.value === currentValue) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  const handleSelect = (nextVal: string) => {
    if (value === undefined) setInternalValue(nextVal);
    onChange?.({ target: { value: nextVal } });
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label
          htmlFor={fieldId}
          className="md-label-medium text-on-surface-variant"
        >
          {label}
        </label>
      )}
      <button
        id={fieldId}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${fieldId}-listbox`}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "md-focus-ring w-full h-11 px-3.5 rounded-md flex items-center justify-between gap-2 text-left md-body-medium text-on-surface transition-all duration-150 cursor-pointer",
          "disabled:opacity-45 disabled:pointer-events-none",
          variant === "outlined"
            ? "bg-surface border border-outline-variant hover:border-outline"
            : "bg-surface-container-low border border-transparent hover:bg-surface-container",
          open && "border-primary ring-2 ring-primary/20",
          error && "border-error ring-error/20"
        )}
      >
        <span className="truncate">{selectedOption?.label ?? "Select..."}</span>
        <Icon
          name={open ? "expand_less" : "expand_more"}
          size="sm"
          tone="muted"
        />
      </button>

      {open && (
        <div
          id={`${fieldId}-listbox`}
          role="listbox"
          className="absolute top-full left-0 right-0 z-40 mt-1.5 rounded-md bg-surface-container-high shadow-m3-2 border border-outline-variant/50 py-1.5 overflow-hidden"
        >
          {options.map((opt) => {
            const active = opt.value === currentValue;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(opt.value)}
                className={cn(
                  "w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left md-body-medium transition-colors cursor-pointer",
                  active
                    ? "bg-primary-container text-on-primary-container font-medium"
                    : "text-on-surface hover:bg-surface-container-highest"
                )}
              >
                <span className="truncate">{opt.label}</span>
                {active && <Icon name="check" size="xs" />}
              </button>
            );
          })}
        </div>
      )}

      {(error || helperText) && (
        <p
          className={cn(
            "md-body-small",
            error ? "text-error" : "text-on-surface-variant"
          )}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  shortcut?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className,
  shortcut,
}: SearchBarProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 h-11 px-4 rounded-full bg-surface-container-low transition-all duration-150",
        "focus-within:bg-surface focus-within:shadow-m3-1 focus-within:ring-1 focus-within:ring-outline-variant",
        className
      )}
    >
      <Icon name="search" size="md" tone="muted" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant md-body-medium focus:outline-none"
      />
      {value ? (
        <IconButton
          icon="close"
          label="Clear search"
          size="sm"
          onClick={() => onChange("")}
        />
      ) : (
        shortcut && (
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-xs bg-surface-container-high text-on-surface-variant font-mono text-xs">
            {shortcut}
          </kbd>
        )
      )}
    </div>
  );
}

export interface PromptComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  placeholder?: string;
  modelLabel?: string;
  loading?: boolean;
  suggestions?: string[];
  className?: string;
}

/**
 * Gemini-inspired Material 3 rounded-xl tonal Prompt Composer.
 * Standard conversational / AI command input across all enterprise AI apps.
 */
export function PromptComposer({
  value,
  onChange,
  onSubmit,
  placeholder = "Ask anything about your data, workflows, or policies...",
  modelLabel = "Enterprise AI",
  loading = false,
  suggestions,
  className,
}: PromptComposerProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !loading) {
        onSubmit(value.trim());
      }
    }
  };

  return (
    <div className={cn("flex flex-col gap-3 w-full", className)}>
      <div
        className={cn(
          "rounded-xl bg-surface-container-low border border-outline-variant/50 p-3.5 transition-all duration-150",
          "focus-within:bg-surface focus-within:border-primary/50 focus-within:shadow-m3-2"
        )}
      >
        <textarea
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full resize-none bg-transparent px-1.5 pt-0.5 pb-2 md-body-large text-on-surface placeholder:text-on-surface-variant/80 focus:outline-none"
        />
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-1">
            <IconButton icon="add_circle" label="Attach context" size="sm" />
            <IconButton icon="tune" label="Prompt tools" size="sm" />
            <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-surface-container px-2.5 py-1 md-label-medium text-on-surface-variant">
              <Icon name="auto_awesome" size="xs" tone="primary" filled />
              <span>{modelLabel}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <IconButton icon="mic" label="Voice input" size="sm" />
            <IconButton
              icon={loading ? "hourglass_top" : "arrow_upward"}
              label="Send prompt"
              variant={value.trim() ? "filled" : "standard"}
              size="sm"
              disabled={!value.trim() || loading}
              onClick={() => {
                if (value.trim() && !loading) {
                  onSubmit(value.trim());
                }
              }}
            />
          </div>
        </div>
      </div>

      {suggestions && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onSubmit(item)}
              className="md-focus-ring inline-flex items-center gap-1.5 rounded-full bg-surface-container-low hover:bg-surface-container px-3.5 py-1.5 md-label-medium text-on-surface-variant hover:text-on-surface transition-colors duration-150 cursor-pointer"
            >
              <Icon name="auto_awesome" size="xs" tone="secondary" />
              <span>{item}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
