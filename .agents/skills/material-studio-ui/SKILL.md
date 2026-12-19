---
name: material-studio-ui
description: >-
  Aman's canonical Google Material Design 3 + Gemini-inspired Enterprise Blue/Teal UI design system, Next.js starter kit, component API catalog, and enforcement workflow. Trigger whenever creating a new web app, designing a dashboard/AI studio/form UI, adding pages/components, or auditing UI consistency.
---

# Material Studio UI — Agent Implementation Guide

## 1. Starting a New Application (Zero-Boilerplate Cloning)

Never run a blank `create-next-app` and invent styles from scratch. Instead:
- Clone Aman's **Material Studio UI** starter template from GitHub (`https://github.com/enc0dex264/material-ui`) or copy local `/Users/aman/.gemini/antigravity/scratch/material-studio-ui`.
- Preserve `src/styles/tokens.css`, `src/app/globals.css`, `src/components/ui/`, `scripts/check-ui-compliance.mjs`, `DESIGN_SYSTEM.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, and `.agents/hooks.json`.
- Replace `src/app/page.tsx` and app routes with the target app's domain screens.

---

## 2. Hard Visual & Code Guardrails

1. **Colors:** ONLY use semantic Tailwind classes mapped in `src/app/globals.css`:
   - Surfaces: `bg-background`, `bg-surface`, `bg-surface-container-lowest`, `bg-surface-container-low`, `bg-surface-container`, `bg-surface-container-high`, `bg-surface-container-highest`
   - Ink & Borders: `text-on-surface`, `text-on-surface-variant`, `border-outline`, `border-outline-variant`
   - Brand: `bg-primary` / `text-on-primary`, `bg-primary-container` / `text-on-primary-container`, `bg-secondary` / `text-on-secondary`, `bg-secondary-container` / `text-on-secondary-container`, `bg-tertiary` / `bg-tertiary-container`
   - Status: `success`, `warning`, `error`, `info` (plus `*-container` and `on-*-container`)
   - **BANNED:** Raw hex/rgb values outside `src/styles/tokens.css`, arbitrary color brackets (`bg-[#...]`), default Tailwind color palettes (`bg-blue-500`, `text-slate-600`, `bg-zinc-900`), and manual `dark:` overrides.
2. **Components:** Import ALL UI elements from `@/components/ui`:
   - `AppShell`, `ThemeProvider`, `ThemeToggle`, `Icon`
   - `Button`, `IconButton`, `FAB`
   - `Card`, `CardHeader`, `CardContent`, `CardFooter`
   - `Badge`, `Chip`
   - `TextField`, `TextArea`, `Select`, `SearchBar`, `PromptComposer`
   - `Switch`, `Checkbox`, `RadioGroup`
   - `Tabs`, `SegmentedButton`, `Breadcrumbs`
   - `MetricCard`, `DataTable`
   - `Banner`, `ProgressBar`, `Spinner`, `EmptyState`, `Skeleton`, `Avatar`, `Divider`
   - `Dialog`, `SideSheet`, `SnackbarProvider`, `useSnackbar`
   - **BANNED:** Raw `<button>`, `<input>`, `<select>`, `<textarea>`, `<table>` outside `src/components/ui/`, or competing libraries (`lucide-react`, `@mui/*`, `antd`, `react-icons`, `@chakra-ui/*`).
3. **Icons & Fonts:**
   - Use `<Icon name="auto_awesome" />` (Google Material Symbols Rounded). Use verified icon names (`auto_awesome`, `stars`, `space_dashboard`, `analytics`, `search`, `add`, `check_circle`, `settings`, `tune`, `fact_check`, `verified`, `policy`, `bolt`, `speed`, `upload`, `download`, `send`, `arrow_upward`). Never use unverified ligatures like `spark`.
   - Use `.md-display-small`, `.md-headline-small`, `.md-title-medium`, `.md-body-large`, `.md-body-medium`, `.md-label-large` and `font-mono tabular-nums` for numbers/IDs.
4. **Shapes:** Only `rounded-xs` (4px), `rounded-sm` (8px), `rounded-md` (12px), `rounded-lg` (16px), `rounded-xl` (28px), `rounded-full` (pill).

---

## 3. Golden Blueprint — Standard Workspace Page

```tsx
"use client";

import { useState } from "react";
import {
  AppShell,
  Badge,
  Button,
  DataTable,
  MetricCard,
  PromptComposer,
  SearchBar,
  SideSheet,
  useSnackbar,
} from "@/components/ui";

export default function AppPage() {
  const { showSnackbar } = useSnackbar();
  const [prompt, setPrompt] = useState("");
  const [search, setSearch] = useState("");

  return (
    <AppShell
      appName="My Enterprise App"
      navItems={[
        { label: "Dashboard", href: "/", icon: "space_dashboard" },
        { label: "Analytics", href: "/analytics", icon: "analytics" },
        { label: "Settings", href: "/settings", icon: "settings" },
      ]}
    >
      <div className="flex flex-col gap-8">
        <section className="rounded-xl bg-surface-container-low md-surface-glow p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Badge tone="secondary" dot>Production</Badge>
              <h1 className="md-display-small mt-3">
                <span className="md-brand-text">Workspace</span> Overview
              </h1>
            </div>
            <Button
              variant="filled"
              leadingIcon="add"
              onClick={() => showSnackbar({ message: "Created item", tone: "success" })}
            >
              New Record
            </Button>
          </div>
          <PromptComposer
            value={prompt}
            onChange={setPrompt}
            onSubmit={(text) => {
              setPrompt("");
              showSnackbar({ message: `Submitted: ${text}` });
            }}
          />
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="Throughput" value="99.2%" delta="+2.1%" icon="bolt" />
        </section>

        <SearchBar value={search} onChange={setSearch} className="w-72" />
      </div>
    </AppShell>
  );
}
```

---

## 4. Mandatory Verification Gate

Before finishing any UI implementation, ALWAYS run:

```bash
npm run verify
```

This executes `npm run check:ui` (zero-drift token & primitive check), `npm run lint`, and `npm run build`.
