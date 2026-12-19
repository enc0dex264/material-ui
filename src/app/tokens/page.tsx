"use client";

import React, { useMemo, useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import {
  Badge,
  Breadcrumbs,
  Card,
  CardHeader,
  Icon,
  SearchBar,
  useSnackbar,
} from "@/components/ui";

const COLOR_ROLES = [
  {
    group: "Brand — Deep Enterprise Blue & Teal",
    swatches: [
      { name: "Primary", token: "bg-primary text-on-primary", css: "--md-sys-color-primary" },
      { name: "Primary Container", token: "bg-primary-container text-on-primary-container", css: "--md-sys-color-primary-container" },
      { name: "Secondary (Teal)", token: "bg-secondary text-on-secondary", css: "--md-sys-color-secondary" },
      { name: "Secondary Container", token: "bg-secondary-container text-on-secondary-container", css: "--md-sys-color-secondary-container" },
      { name: "Tertiary (Indigo)", token: "bg-tertiary text-on-tertiary", css: "--md-sys-color-tertiary" },
      { name: "Tertiary Container", token: "bg-tertiary-container text-on-tertiary-container", css: "--md-sys-color-tertiary-container" },
    ],
  },
  {
    group: "Material 3 Tonal Surface Ladder (Gemini Architecture)",
    swatches: [
      { name: "Background", token: "bg-background text-on-surface border border-outline-variant/60", css: "--md-sys-color-background" },
      { name: "Surface Lowest", token: "bg-surface-container-lowest text-on-surface border border-outline-variant/60", css: "--md-sys-color-surface-container-lowest" },
      { name: "Surface Low (Sidebar/Cards)", token: "bg-surface-container-low text-on-surface", css: "--md-sys-color-surface-container-low" },
      { name: "Surface Container", token: "bg-surface-container text-on-surface", css: "--md-sys-color-surface-container" },
      { name: "Surface High", token: "bg-surface-container-high text-on-surface", css: "--md-sys-color-surface-container-high" },
      { name: "Surface Highest", token: "bg-surface-container-highest text-on-surface", css: "--md-sys-color-surface-container-highest" },
    ],
  },
  {
    group: "Semantic Status Roles",
    swatches: [
      { name: "Success", token: "bg-success text-on-success", css: "--md-sys-color-success" },
      { name: "Success Container", token: "bg-success-container text-on-success-container", css: "--md-sys-color-success-container" },
      { name: "Warning", token: "bg-warning text-on-warning", css: "--md-sys-color-warning" },
      { name: "Warning Container", token: "bg-warning-container text-on-warning-container", css: "--md-sys-color-warning-container" },
      { name: "Error", token: "bg-error text-on-error", css: "--md-sys-color-error" },
      { name: "Error Container", token: "bg-error-container text-on-error-container", css: "--md-sys-color-error-container" },
    ],
  },
];

const CURATED_ICONS = [
  "auto_awesome",
  "stars",
  "space_dashboard",
  "dashboard",
  "widgets",
  "palette",
  "insights",
  "analytics",
  "fact_check",
  "verified",
  "verified_user",
  "policy",
  "bolt",
  "speed",
  "search",
  "tune",
  "add",
  "edit_square",
  "upload",
  "download",
  "share",
  "send",
  "arrow_upward",
  "mic",
  "chat",
  "forum",
  "description",
  "folder",
  "database",
  "hub",
  "memory",
  "terminal",
  "code",
  "check_circle",
  "warning",
  "error",
  "info",
  "notifications",
  "settings",
  "light_mode",
  "dark_mode",
  "person",
  "group",
  "lock",
  "shield",
  "schedule",
  "calendar_today",
  "rocket_launch",
];

export default function TokensPage() {
  const { showSnackbar } = useSnackbar();
  const [iconQuery, setIconQuery] = useState("");

  const filteredIcons = useMemo(() => {
    const q = iconQuery.trim().toLowerCase();
    return q ? CURATED_ICONS.filter((i) => i.includes(q)) : CURATED_ICONS;
  }, [iconQuery]);

  const copySnippet = (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showSnackbar({ message: `Copied ${text}`, tone: "success" });
  };

  return (
    <StudioShell>
      <div className="flex flex-col gap-8">
        <div>
          <Breadcrumbs
            items={[
              { label: "Material Studio", href: "/" },
              { label: "Tokens & Icons" },
            ]}
          />
          <h1 className="md-display-small mt-2">Design Tokens &amp; Google Assets</h1>
          <p className="md-body-large text-on-surface-variant mt-1 max-w-2xl">
            Every color, surface, corner radius, and Google Material Symbol
            authorized in this design system. Click any swatch or icon to copy
            its canonical usage.
          </p>
        </div>

        {/* ── Color Swatches ── */}
        {COLOR_ROLES.map((section) => (
          <section key={section.group} className="flex flex-col gap-3">
            <h2 className="md-title-large text-on-surface">{section.group}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {section.swatches.map((s) => (
                <Card
                  key={s.css}
                  variant="outlined"
                  padding="none"
                  interactive
                  onClick={() => copySnippet(`var(${s.css})`)}
                  className="overflow-hidden"
                >
                  <div className={`h-20 px-4 py-3 flex items-end ${s.token}`}>
                    <span className="md-title-small">{s.name}</span>
                  </div>
                  <div className="px-4 py-2.5 bg-surface flex items-center justify-between gap-2">
                    <code className="font-mono text-xs text-on-surface-variant truncate">
                      {s.css}
                    </code>
                    <Icon name="content_copy" size="xs" tone="muted" />
                  </div>
                </Card>
              ))}
            </div>
          </section>
        ))}

        {/* ── Typography & Shape Scale ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="filled" padding="lg">
            <CardHeader
              title="Typography Scale"
              subtitle="Google Sans Flex + JetBrains Mono (tabular numbers)"
            />
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="md-display-small">Display Small</span>
                <Badge tone="neutral">.md-display-small</Badge>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="md-headline-medium">Headline Medium</span>
                <Badge tone="neutral">.md-headline-medium</Badge>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="md-title-large">Title Large</span>
                <Badge tone="neutral">.md-title-large</Badge>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="md-body-large">
                  Body Large — primary readable copy
                </span>
                <Badge tone="neutral">.md-body-large</Badge>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="md-label-large">Label Large — UI actions</span>
                <Badge tone="neutral">.md-label-large</Badge>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono tabular-nums text-sm">
                  0123456789 · $48,290.50
                </span>
                <Badge tone="secondary">JetBrains Mono</Badge>
              </div>
            </div>
          </Card>

          <Card variant="filled" padding="lg">
            <CardHeader
              title="Material 3 Shape Scale"
              subtitle="Standardized corner radii — never invent arbitrary radii"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: "XS · 4px", cls: "rounded-xs", use: "Checkboxes, kbd" },
                { label: "SM · 8px", cls: "rounded-sm", use: "Chips, tags" },
                { label: "MD · 12px", cls: "rounded-md", use: "Inputs, snackbar" },
                { label: "LG · 16px", cls: "rounded-lg", use: "Cards, tables" },
                { label: "XL · 28px", cls: "rounded-xl", use: "Dialogs, composer" },
                { label: "Full · Pill", cls: "rounded-full", use: "Buttons, nav" },
              ].map((shape) => (
                <div
                  key={shape.label}
                  className="p-3.5 rounded-md bg-surface flex flex-col items-start gap-2.5"
                >
                  <div
                    className={`h-12 w-full bg-primary-container border border-primary/25 ${shape.cls}`}
                  />
                  <div>
                    <p className="md-label-large text-on-surface">
                      {shape.label}
                    </p>
                    <p className="md-body-small text-on-surface-variant">
                      {shape.use}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* ── Google Material Symbols Rounded Browser ── */}
        <Card variant="outlined" padding="lg">
          <CardHeader
            title="Google Material Symbols Rounded"
            subtitle="Click any icon to copy its canonical <Icon /> JSX tag"
            action={
              <SearchBar
                value={iconQuery}
                onChange={setIconQuery}
                placeholder="Filter icons..."
                className="w-56"
              />
            }
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {filteredIcons.map((name) => (
              <Card
                key={name}
                variant="filled"
                padding="sm"
                interactive
                onClick={() => copySnippet(`<Icon name="${name}" />`)}
                className="flex flex-col items-center justify-center gap-2 text-center"
              >
                <Icon name={name} size="lg" tone="primary" />
                <span className="font-mono text-[11px] text-on-surface-variant truncate w-full">
                  {name}
                </span>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </StudioShell>
  );
}
