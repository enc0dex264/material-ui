"use client";

import React, { useMemo, useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import {
  Badge,
  Banner,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  DataTable,
  Divider,
  Icon,
  MetricCard,
  ProgressBar,
  PromptComposer,
  SearchBar,
  SideSheet,
  useSnackbar,
  type DataTableColumn,
} from "@/components/ui";

interface ClaimRecord {
  id: string;
  provider: string;
  category: string;
  amount: string;
  confidence: number;
  status: "Approved" | "Review" | "Flagged";
  updated: string;
  aiSummary: string;
}

const SAMPLE_CLAIMS: ClaimRecord[] = [
  {
    id: "CLM-94821",
    provider: "Apex Diagnostics Network",
    category: "Outpatient Imaging",
    amount: "$4,280.00",
    confidence: 98,
    status: "Approved",
    updated: "2 mins ago",
    aiSummary:
      "CPT code 70553 matches prior authorization PA-44109 and policy SOP-14.2. Auto-adjudication recommended with zero manual exception.",
  },
  {
    id: "CLM-94819",
    provider: "Meridian Specialty Clinic",
    category: "Cardiology Consult",
    amount: "$1,940.00",
    confidence: 86,
    status: "Review",
    updated: "11 mins ago",
    aiSummary:
      "Modifier 25 requires secondary verification against same-day E/M rule. All member eligibility checks passed.",
  },
  {
    id: "CLM-94814",
    provider: "Northstar Surgical Center",
    category: "Ambulatory Procedure",
    amount: "$18,650.00",
    confidence: 62,
    status: "Flagged",
    updated: "24 mins ago",
    aiSummary:
      "Duplicate line item detected across billing batch #204. Flagged for SIU / audit verification prior to payout.",
  },
  {
    id: "CLM-94808",
    provider: "CareFirst Labs India",
    category: "Pathology Panel",
    amount: "$640.00",
    confidence: 99,
    status: "Approved",
    updated: "41 mins ago",
    aiSummary:
      "Contracted fee schedule verified. Straight-through processing completed under 180ms SLA.",
  },
  {
    id: "CLM-94795",
    provider: "Horizon Rehab Institute",
    category: "Physical Therapy",
    amount: "$2,120.00",
    confidence: 91,
    status: "Review",
    updated: "1 hr ago",
    aiSummary:
      "Visit count is at 18 of 20 annual benefit cap. Recommended member notification upon approval.",
  },
];

const STATUS_TONE: Record<
  ClaimRecord["status"],
  "success" | "warning" | "error"
> = {
  Approved: "success",
  Review: "warning",
  Flagged: "error",
};

export default function HomePage() {
  const { showSnackbar } = useSnackbar();
  const [prompt, setPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedClaim, setSelectedClaim] = useState<ClaimRecord | null>(null);

  const filteredClaims = useMemo(() => {
    return SAMPLE_CLAIMS.filter((row) => {
      const matchesStatus =
        statusFilter === "All" || row.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.provider.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  const columns: DataTableColumn<ClaimRecord>[] = [
    { key: "id", header: "Claim ID", sortable: true, mono: true },
    { key: "provider", header: "Provider", sortable: true },
    { key: "category", header: "Category", sortable: true },
    { key: "amount", header: "Billed", align: "right", sortable: true, mono: true },
    {
      key: "confidence",
      header: "AI Confidence",
      sortable: true,
      render: (row) => (
        <div className="w-28">
          <ProgressBar
            value={row.confidence}
            tone={
              row.confidence >= 90
                ? "secondary"
                : row.confidence >= 75
                  ? "primary"
                  : "warning"
            }
          />
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (row) => (
        <Badge tone={STATUS_TONE[row.status]} dot>
          {row.status}
        </Badge>
      ),
    },
    { key: "updated", header: "Updated", align: "right" },
  ];

  const handlePromptSubmit = (text: string) => {
    setPrompt("");
    setAiResponse(
      `Analyzed 5 active records for "${text}": 2 claims qualify for straight-through adjudication (avg confidence 98.5%), 2 await routine modifier/cap review, and 1 claim (CLM-94814) is flagged for duplicate line verification.`
    );
    showSnackbar({
      message: "Workspace analysis updated",
      tone: "success",
    });
  };

  return (
    <StudioShell>
      <div className="flex flex-col gap-8">
        {/* ── Gemini-Inspired Minimal Hero Header ── */}
        <section className="rounded-xl bg-surface-container-low md-surface-glow p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <Badge tone="primary" icon="verified">
                Canonical Reference Workspace
              </Badge>
              <h1 className="md-display-small mt-3">
                <span className="md-brand-text">Hello, Aman.</span>{" "}
                <span className="text-on-surface">
                  Every app shares this visual language.
                </span>
              </h1>
              <p className="md-body-large text-on-surface-variant max-w-2xl mt-2">
                Built on Google Material 3 tonal surfaces, Google Sans Flex,
                Material Symbols Rounded, and a Deep Enterprise Blue &amp; Teal
                semantic palette.
              </p>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <Button
                variant="tonal"
                tone="secondary"
                leadingIcon="download"
                onClick={() =>
                  showSnackbar({
                    message: "Report exported using Material Studio theme",
                    tone: "success",
                  })
                }
              >
                Export Summary
              </Button>
              <Button
                variant="filled"
                leadingIcon="add"
                onClick={() => setSelectedClaim(SAMPLE_CLAIMS[0])}
              >
                Inspect Sample
              </Button>
            </div>
          </div>

          <PromptComposer
            value={prompt}
            onChange={setPrompt}
            onSubmit={handlePromptSubmit}
            modelLabel="Claims Copilot · M3"
            placeholder="Ask your workspace AI to summarize anomalies, check SOP compliance, or draft an audit..."
            suggestions={[
              "Summarize flagged claims today",
              "Compare auto-adjudication rate vs SLA",
              "List high-value procedures above $10k",
            ]}
          />

          {aiResponse && (
            <Banner
              tone="info"
              title="AI Synthesis"
              description={aiResponse}
              action={
                <Button
                  variant="text"
                  size="sm"
                  onClick={() => setAiResponse(null)}
                >
                  Dismiss
                </Button>
              }
            />
          )}
        </section>

        {/* ── Enterprise KPI Grid (Tonal Surfaces, Zero Visual Clutter) ── */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Auto-Adjudication Rate"
            value="89.4%"
            delta="+4.2%"
            deltaTone="success"
            icon="bolt"
            helper="Target SLA: 85.0% straight-through"
          />
          <MetricCard
            label="Active Claims Queue"
            value="1,284"
            delta="-12.8%"
            deltaTone="success"
            icon="fact_check"
            helper="342 resolved in last 2 hours"
          />
          <MetricCard
            label="Flagged Exceptions"
            value="19"
            delta="3 high"
            deltaTone="warning"
            icon="policy"
            helper="Duplicate & modifier checks active"
          />
          <MetricCard
            label="Median Decision Latency"
            value="142ms"
            delta="P95 290ms"
            deltaTone="neutral"
            icon="speed"
            helper="Deterministic SOP graph engine"
          />
        </section>

        {/* ── Filterable Enterprise Data Table ── */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="md-headline-small text-on-surface">
                Recent Adjudication Queue
              </h2>
              <p className="md-body-small text-on-surface-variant">
                Click any row to open the Material 3 Side Sheet inspector.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SearchBar
                value={search}
                onChange={setSearch}
                placeholder="Filter by ID, provider, category..."
                className="w-full sm:w-72"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["All", "Approved", "Review", "Flagged"].map((status) => (
              <Chip
                key={status}
                label={status}
                selected={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              />
            ))}
          </div>

          <DataTable
            columns={columns}
            rows={filteredClaims}
            onRowClick={(row) => setSelectedClaim(row)}
          />
        </section>
      </div>

      {/* ── Material 3 Side Sheet Inspector ── */}
      <SideSheet
        open={selectedClaim !== null}
        onClose={() => setSelectedClaim(null)}
        title={selectedClaim?.id ?? ""}
        subtitle={selectedClaim?.provider}
        footer={
          <>
            <Button
              variant="text"
              onClick={() => setSelectedClaim(null)}
            >
              Close
            </Button>
            <Button
              variant="filled"
              leadingIcon="check"
              onClick={() => {
                showSnackbar({
                  message: `Approved ${selectedClaim?.id}`,
                  actionLabel: "Undo",
                  tone: "success",
                });
                setSelectedClaim(null);
              }}
            >
              Approve Claim
            </Button>
          </>
        }
      >
        {selectedClaim && (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <Badge tone={STATUS_TONE[selectedClaim.status]} dot>
                {selectedClaim.status}
              </Badge>
              <span className="font-mono md-title-large text-on-surface tabular-nums">
                {selectedClaim.amount}
              </span>
            </div>

            <Card variant="elevated" padding="sm">
              <CardHeader
                title="AI Policy Decision Summary"
                subtitle="Grounded in SOP decision graph"
                action={<Icon name="auto_awesome" size="sm" tone="primary" filled />}
              />
              <CardContent className="text-on-surface-variant">
                {selectedClaim.aiSummary}
              </CardContent>
            </Card>

            <ProgressBar
              label="Model Confidence"
              value={selectedClaim.confidence}
              tone="secondary"
            />

            <Divider />

            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="md-label-small text-on-surface-variant">
                  CATEGORY
                </dt>
                <dd className="md-body-medium mt-0.5">
                  {selectedClaim.category}
                </dd>
              </div>
              <div>
                <dt className="md-label-small text-on-surface-variant">
                  LAST UPDATED
                </dt>
                <dd className="md-body-medium mt-0.5">
                  {selectedClaim.updated}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </SideSheet>
    </StudioShell>
  );
}
