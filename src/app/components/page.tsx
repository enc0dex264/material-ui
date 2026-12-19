"use client";

import React, { useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import {
  Avatar,
  Badge,
  Banner,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Checkbox,
  Chip,
  Dialog,
  Divider,
  EmptyState,
  FAB,
  IconButton,
  ProgressBar,
  RadioGroup,
  SearchBar,
  SegmentedButton,
  Select,
  SideSheet,
  Skeleton,
  Spinner,
  Switch,
  Tabs,
  TextArea,
  TextField,
  useSnackbar,
} from "@/components/ui";

export default function ComponentsPage() {
  const { showSnackbar } = useSnackbar();
  const [selectedChips, setSelectedChips] = useState<string[]>([
    "Material 3",
    "Enterprise Teal",
  ]);
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);
  const [checkA, setCheckA] = useState(true);
  const [checkB, setCheckB] = useState(false);
  const [radioVal, setRadioVal] = useState("strict");
  const [activeTab, setActiveTab] = useState("overview");
  const [segment, setSegment] = useState("day");
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const toggleChip = (label: string) => {
    setSelectedChips((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  return (
    <StudioShell>
      <div className="flex flex-col gap-8">
        <div>
          <Breadcrumbs
            items={[
              { label: "Material Studio", href: "/" },
              { label: "Components" },
            ]}
          />
          <h1 className="md-display-small mt-2">Component Library</h1>
          <p className="md-body-large text-on-surface-variant mt-1 max-w-2xl">
            Every approved UI element exported from{" "}
            <code className="font-mono text-xs px-1.5 py-0.5 rounded-xs bg-surface-container-high text-primary">
              @/components/ui
            </code>
            . Toggle Dark / Light mode in the top bar to verify both themes.
          </p>
        </div>

        {/* ── 1. Buttons & Actions ── */}
        <Card variant="filled" padding="lg">
          <CardHeader
            title="Buttons, Icon Buttons & FAB"
            subtitle="All 5 official Material 3 button tiers with pill geometry"
          />
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="filled" leadingIcon="auto_awesome">
                Filled Primary
              </Button>
              <Button variant="tonal" leadingIcon="layers">
                Tonal Primary
              </Button>
              <Button variant="outlined" leadingIcon="tune">
                Outlined
              </Button>
              <Button variant="elevated" leadingIcon="upload">
                Elevated
              </Button>
              <Button variant="text">Text Action</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="filled" tone="secondary" leadingIcon="analytics">
                Teal Filled
              </Button>
              <Button variant="tonal" tone="secondary">
                Teal Tonal
              </Button>
              <Button variant="filled" tone="danger" leadingIcon="delete">
                Danger
              </Button>
              <Button variant="filled" loading>
                Processing
              </Button>
              <Button variant="filled" size="sm">
                Small
              </Button>
            </div>
            <Divider />
            <div className="flex flex-wrap items-center gap-3">
              <IconButton icon="favorite" label="Favorite" variant="standard" />
              <IconButton icon="bookmark" label="Bookmark" variant="tonal" filled />
              <IconButton icon="send" label="Send" variant="filled" />
              <IconButton icon="share" label="Share" variant="outlined" />
              <FAB icon="add" label="New Workflow" tone="primary" />
              <FAB icon="auto_awesome" tone="secondary" aria-label="Quick AI action" />
            </div>
          </div>
        </Card>

        {/* ── 2. Cards, Badges & Chips ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card variant="filled">
            <CardHeader title="Filled Card" subtitle="Default tonal surface" />
            <CardContent className="text-on-surface-variant">
              Uses <code className="font-mono text-xs">surface-container-low</code>{" "}
              for calm, shadow-free Gemini-style grouping.
            </CardContent>
          </Card>
          <Card variant="elevated">
            <CardHeader title="Elevated Card" subtitle="Subtle M3 lift" />
            <CardContent className="text-on-surface-variant">
              Uses <code className="font-mono text-xs">surface-container-lowest</code>{" "}
              with hairline elevation for key callouts.
            </CardContent>
          </Card>
          <Card variant="outlined">
            <CardHeader title="Outlined Card" subtitle="Clean structure" />
            <CardContent className="text-on-surface-variant">
              Uses <code className="font-mono text-xs">outline-variant</code>{" "}
              for structured forms, settings, and tables.
            </CardContent>
          </Card>
        </div>

        <Card variant="filled" padding="lg">
          <CardHeader
            title="Badges & Interactive Filter Chips"
            subtitle="Semantic M3 container pills and selectable filter chips"
          />
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge tone="primary" dot>
                Primary Blue
              </Badge>
              <Badge tone="secondary" dot>
                Secondary Teal
              </Badge>
              <Badge tone="tertiary" icon="auto_awesome">
                AI Powered
              </Badge>
              <Badge tone="success" dot>
                Healthy
              </Badge>
              <Badge tone="warning" dot>
                Needs Review
              </Badge>
              <Badge tone="error" dot>
                Blocked
              </Badge>
              <Badge tone="neutral">Draft</Badge>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Material 3",
                "Enterprise Teal",
                "Healthcare",
                "Dark Mode Ready",
                "Zero Hex Drift",
              ].map((label) => (
                <Chip
                  key={label}
                  label={label}
                  selected={selectedChips.includes(label)}
                  onClick={() => toggleChip(label)}
                />
              ))}
            </div>
          </div>
        </Card>

        {/* ── 3. Form Inputs & Selection Controls ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="outlined" padding="lg">
            <CardHeader
              title="Inputs, Select & Search"
              subtitle="Clean M3 outlined & tonal fields"
            />
            <div className="flex flex-col gap-4">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Search components or tokens..."
                shortcut="⌘K"
              />
              <TextField
                label="Application Name"
                placeholder="e.g., Claims Intelligence Hub"
                leadingIcon="apps"
                helperText="Appears in the collapsible navigation drawer"
              />
              <TextField
                label="API Endpoint (Error State)"
                defaultValue="http://insecure-host"
                leadingIcon="link"
                error="Must use HTTPS in production workspaces"
              />
              <Select
                label="Default Theme Mode"
                options={[
                  { label: "Follow System (Light / Dark)", value: "system" },
                  { label: "Light Surface (#F8FAFD)", value: "light" },
                  { label: "Dark Gemini Surface (#131314)", value: "dark" },
                ]}
              />
              <TextArea
                label="System Instructions"
                placeholder="Describe domain rules or guardrails..."
                variant="filled"
              />
            </div>
          </Card>

          <Card variant="outlined" padding="lg">
            <CardHeader
              title="Switches, Checkboxes & Radios"
              subtitle="Authentic M3 tactile toggles with inner check icon"
            />
            <div className="flex flex-col gap-5">
              <Switch
                checked={switchA}
                onChange={setSwitchA}
                label="Enforce Design Token Compliance"
                description="Block hardcoded hex values during agent edits"
              />
              <Switch
                checked={switchB}
                onChange={setSwitchB}
                label="Compact Navigation Rail"
                description="Start desktop apps with icon-only sidebar"
              />
              <Divider />
              <div className="flex flex-col gap-2.5">
                <Checkbox
                  checked={checkA}
                  onChange={setCheckA}
                  label="Use Google Material Symbols Rounded"
                />
                <Checkbox
                  checked={checkB}
                  onChange={setCheckB}
                  label="Include visual regression screenshots in CI"
                />
              </div>
              <Divider />
              <RadioGroup
                name="Guardrail strictness"
                value={radioVal}
                onChange={setRadioVal}
                options={[
                  {
                    value: "strict",
                    label: "Strict Enforcement (Recommended)",
                    description: "Fail lint and hooks on any off-system color or raw HTML control.",
                  },
                  {
                    value: "advisory",
                    label: "Advisory Mode",
                    description: "Warn in console without blocking builds.",
                  },
                ]}
              />
            </div>
          </Card>
        </div>

        {/* ── 4. Navigation, Tabs, Segmented Buttons & Overlays ── */}
        <Card variant="filled" padding="lg">
          <CardHeader
            title="Tabs, Segmented Controls & Overlays"
            subtitle="Interactive navigation and Material 3 modal surfaces"
          />
          <div className="flex flex-col gap-6">
            <Tabs
              activeId={activeTab}
              onChange={setActiveTab}
              items={[
                { id: "overview", label: "Overview", icon: "dashboard" },
                { id: "analytics", label: "Analytics", icon: "insights", badge: 4 },
                { id: "guardrails", label: "Guardrails", icon: "verified_user" },
              ]}
            />

            <div className="flex flex-wrap items-center justify-between gap-4">
              <SegmentedButton
                value={segment}
                onChange={setSegment}
                options={[
                  { value: "day", label: "24 Hours" },
                  { value: "week", label: "7 Days" },
                  { value: "month", label: "30 Days" },
                ]}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="tonal"
                  leadingIcon="open_in_new"
                  onClick={() => setDialogOpen(true)}
                >
                  Open M3 Dialog
                </Button>
                <Button
                  variant="outlined"
                  leadingIcon="dock_to_left"
                  onClick={() => setSheetOpen(true)}
                >
                  Open Side Sheet
                </Button>
                <Button
                  variant="filled"
                  tone="secondary"
                  leadingIcon="notifications"
                  onClick={() =>
                    showSnackbar({
                      message: "Material 3 Snackbar triggered",
                      actionLabel: "Undo",
                      tone: "success",
                    })
                  }
                >
                  Trigger Snackbar
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* ── 5. Feedback, Progress, Avatars & Empty State ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card variant="outlined" padding="lg">
            <CardHeader
              title="Banners, Progress & Loading"
              subtitle="Harmonized semantic status tokens"
            />
            <div className="flex flex-col gap-3">
              <Banner
                tone="info"
                title="Information"
                description="All screens automatically inherit global Material 3 tokens."
              />
              <Banner
                tone="success"
                title="Compliance Passed"
                description="0 hardcoded colors and 0 raw UI elements detected."
              />
              <Banner
                tone="warning"
                title="Attention Required"
                description="3 pending claims exceed the auto-approval threshold."
              />
              <Banner
                tone="error"
                title="Policy Violation"
                description="Direct hex color #3b82f6 rejected by compliance hook."
              />
              <div className="pt-2 flex flex-col gap-3">
                <ProgressBar label="Token Coverage" value={100} tone="secondary" />
                <ProgressBar label="Batch Processing" value={68} tone="primary" />
              </div>
              <div className="flex items-center gap-4 pt-2">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Avatar initials="AS" tone="primary" />
                <Avatar initials="MS" tone="secondary" />
                <Avatar initials="AI" tone="tertiary" />
                <Skeleton className="h-9 flex-1" />
              </div>
            </div>
          </Card>

          <EmptyState
            icon="auto_awesome"
            title="No Custom Styles Needed"
            description="Every empty state, table, form, modal, and AI composer stays visually identical across all your future applications."
            action={
              <Button
                variant="filled"
                leadingIcon="rocket_launch"
                onClick={() =>
                  showSnackbar({
                    message: "Ready to reuse in any Next.js app",
                    tone: "success",
                  })
                }
              >
                Use This Pattern
              </Button>
            }
          />
        </div>
      </div>

      {/* ── Demo Dialog ── */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        icon="verified"
        title="Approve Design System Baseline?"
        description="Once approved, all coding agents will enforce these exact tokens, typography, and components across every new repository."
        footer={
          <>
            <Button variant="text" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="filled"
              onClick={() => {
                setDialogOpen(false);
                showSnackbar({
                  message: "Design system baseline confirmed",
                  tone: "success",
                });
              }}
            >
              Confirm Baseline
            </Button>
          </>
        }
      >
        <Banner
          tone="info"
          title="Zero-Drift Guarantee"
          description="Protected by ESLint rules, check-ui-compliance script, and Antigravity lifecycle hooks."
        />
      </Dialog>

      {/* ── Demo Side Sheet ── */}
      <SideSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Material 3 Side Sheet"
        subtitle="Standard detail & configuration drawer"
        footer={
          <Button variant="filled" onClick={() => setSheetOpen(false)}>
            Done
          </Button>
        }
      >
        <p className="md-body-medium text-on-surface-variant">
          Use Side Sheets for contextual inspection, AI trace logs, claim
          audits, or quick record edits without losing table scroll position.
        </p>
        <Card variant="elevated" className="mt-4">
          <CardHeader title="Token Audit" />
          <CardContent className="text-on-surface-variant">
            Surface: <code className="font-mono text-xs">surface-container-low</code>
            <br />
            Radius: <code className="font-mono text-xs">rounded-l-xl (28px)</code>
          </CardContent>
          <CardFooter>
            <Badge tone="success" dot>
              Verified M3
            </Badge>
          </CardFooter>
        </Card>
      </SideSheet>
    </StudioShell>
  );
}
