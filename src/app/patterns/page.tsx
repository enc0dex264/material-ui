"use client";

import React, { useState } from "react";
import { StudioShell } from "@/components/StudioShell";
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  Divider,
  Icon,
  PromptComposer,
  Select,
  Switch,
  Tabs,
  TextField,
  useSnackbar,
} from "@/components/ui";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: string[];
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    content:
      "Review our Q4 healthcare claims auto-adjudication pipeline and list the top 2 latency bottlenecks.",
  },
  {
    id: "m2",
    role: "assistant",
    content:
      "Based on the latest telemetry across 412,000 adjudicated claims:\n\n1. Prior-Authorization Lookup (P95: 620ms) — synchronous lookup calls can be cached with a 15-minute TTL to cut latency by ~58%.\n2. Duplicate Line-Item Graph Check (P95: 310ms) — batching provider claims by encounter window eliminates redundant index scans.",
    citations: ["SOP-14.2", "Telemetry Q4", "Decision Graph v3"],
  },
];

export default function PatternsPage() {
  const { showSnackbar } = useSnackbar();
  const [patternTab, setPatternTab] = useState("ai-studio");
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [workspaceName, setWorkspaceName] = useState("Claims Copilot Studio");
  const [region, setRegion] = useState("asia-south1");
  const [hipaaMode, setHipaaMode] = useState(true);
  const [auditLogs, setAuditLogs] = useState(true);

  const handleSend = (text: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: text,
    };
    const replyMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content: `Simulated Material Studio Copilot reply for: "${text}". Notice how message spacing, tonal surfaces, citation pills, and composer elevation follow Gemini's minimalist rhythm.`,
      citations: ["Material Studio Spec", "Grounded Context"],
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setDraft("");
  };

  return (
    <StudioShell>
      <div className="flex flex-col gap-6">
        <div>
          <Breadcrumbs
            items={[
              { label: "Material Studio", href: "/" },
              { label: "App Patterns" },
            ]}
          />
          <h1 className="md-display-small mt-2">Golden Page Patterns</h1>
          <p className="md-body-large text-on-surface-variant mt-1 max-w-2xl">
            Approved reference templates that coding agents clone verbatim for
            AI Copilots and Enterprise Settings screens.
          </p>
        </div>

        <Tabs
          activeId={patternTab}
          onChange={setPatternTab}
          items={[
            { id: "ai-studio", label: "Gemini-Style AI Studio", icon: "auto_awesome" },
            { id: "settings", label: "Enterprise Settings Form", icon: "settings" },
          ]}
        />

        {patternTab === "ai-studio" ? (
          <div className="max-w-3xl mx-auto w-full flex flex-col gap-6 py-2">
            <div className="flex flex-col gap-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={
                    msg.role === "user"
                      ? "flex justify-end"
                      : "flex items-start gap-3.5"
                  }
                >
                  {msg.role === "assistant" && (
                    <span className="h-9 w-9 rounded-full bg-primary-container text-on-primary-container inline-flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="auto_awesome" size="md" filled />
                    </span>
                  )}

                  {msg.role === "user" ? (
                    <div className="max-w-xl rounded-xl rounded-tr-xs bg-surface-container-high text-on-surface px-5 py-3.5 md-body-large">
                      {msg.content}
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col gap-3">
                      <div className="md-body-large text-on-surface whitespace-pre-line">
                        {msg.content}
                      </div>
                      {msg.citations && (
                        <div className="flex flex-wrap gap-2">
                          {msg.citations.map((c) => (
                            <Badge key={c} tone="secondary" icon="description">
                              {c}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <PromptComposer
              value={draft}
              onChange={setDraft}
              onSubmit={handleSend}
              modelLabel="Gemini-Style Pattern"
              placeholder="Try typing a message to test the conversational flow..."
              suggestions={[
                "Draft an executive summary",
                "Generate Python validation rules",
              ]}
            />
          </div>
        ) : (
          <div className="max-w-2xl flex flex-col gap-6">
            <Card variant="filled" padding="lg">
              <CardHeader
                title="Workspace Identity"
                subtitle="Applies across headers, audit exports, and notifications"
                action={<Avatar initials="CS" tone="primary" size="lg" />}
              />
              <div className="flex flex-col gap-4">
                <TextField
                  label="Workspace Name"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                />
                <Select
                  label="Primary Data Residency Region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  options={[
                    { label: "Mumbai (asia-south1)", value: "asia-south1" },
                    { label: "Delhi (asia-south2)", value: "asia-south2" },
                    { label: "US Central (us-central1)", value: "us-central1" },
                  ]}
                />
              </div>
            </Card>

            <Card variant="outlined" padding="lg">
              <CardHeader
                title="Compliance & Security Controls"
                subtitle="Healthcare & enterprise governance defaults"
              />
              <div className="flex flex-col gap-4">
                <Switch
                  checked={hipaaMode}
                  onChange={setHipaaMode}
                  label="HIPAA / DPDP PII Redaction"
                  description="Mask member identifiers before external LLM calls"
                />
                <Divider />
                <Switch
                  checked={auditLogs}
                  onChange={setAuditLogs}
                  label="Immutable Decision Audit Trail"
                  description="Log every prompt, policy version, and output hash"
                />
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="text">Reset Defaults</Button>
                <Button
                  variant="filled"
                  leadingIcon="save"
                  onClick={() =>
                    showSnackbar({
                      message: `Saved settings for ${workspaceName}`,
                      tone: "success",
                    })
                  }
                >
                  Save Changes
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </StudioShell>
  );
}
