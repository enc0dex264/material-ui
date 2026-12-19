#!/usr/bin/env node
/**
 * Antigravity Lifecycle Hook for Material Studio UI
 *
 * - PreToolUse (write_file | edit_file):
 *   Denies writes/edits into src/ that introduce hardcoded hex colors,
 *   default Tailwind palette classes, competing icon/UI libraries, or raw
 *   <button>/<input>/<select>/<textarea>/<table> elements outside src/components/ui/.
 *
 * - Stop:
 *   Runs scripts/check-ui-compliance.mjs once before letting the agent stop.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function readStdin() {
  try {
    return fs.readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

const TAILWIND_PALETTE_REGEX =
  /\b(?:bg|text|border|ring|from|via|to|fill|stroke|divide)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)\b/;

const ARBITRARY_COLOR_REGEX =
  /\b(?:bg|text|border|ring|fill|stroke)-\[(?:#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\))\]/;

const RAW_HTML_REGEX = /<(button|input|select|textarea|table)\b/;

const BANNED_IMPORT_REGEX =
  /from\s+["'](?:lucide-react|react-icons(?:\/[^"']+)?|@heroicons\/[^"']+|@mui\/[^"']+|antd|@chakra-ui\/[^"']+)["']/;

function inspectCandidateText(filePath, text) {
  const norm = filePath.replaceAll("\\", "/");
  if (!norm.includes("/src/") && !norm.startsWith("src/")) return null;
  if (!/\.(ts|tsx|css)$/.test(norm)) return null;
  if (norm.endsWith("src/styles/tokens.css")) return null;

  const isUiPrimitive = norm.includes("src/components/ui/");

  const arb = text.match(ARBITRARY_COLOR_REGEX);
  if (arb) {
    return `Blocked arbitrary color class "${arb[0]}". Use Material 3 semantic tokens from src/styles/tokens.css (e.g. bg-primary, bg-surface-container-low).`;
  }

  const pal = text.match(TAILWIND_PALETTE_REGEX);
  if (pal) {
    return `Blocked non-token Tailwind color "${pal[0]}". Use Material 3 semantic classes (primary, secondary, surface-container-*, on-surface).`;
  }

  const banned = text.match(BANNED_IMPORT_REGEX);
  if (banned) {
    return `Blocked competing UI/icon import (${banned[0]}). Import approved components from "@/components/ui" and icons via <Icon name="..." />.`;
  }

  if (!isUiPrimitive && norm.endsWith(".tsx")) {
    const raw = text.match(RAW_HTML_REGEX);
    if (raw) {
      return `Blocked raw <${raw[1]}> element outside src/components/ui/. Import the approved component from "@/components/ui".`;
    }
  }

  return null;
}

const rawInput = readStdin();
if (!rawInput.trim()) {
  process.stdout.write("{}");
  process.exit(0);
}

let payload;
try {
  payload = JSON.parse(rawInput);
} catch {
  process.stdout.write("{}");
  process.exit(0);
}

const event = payload.hookEventName;

if (event === "PreToolUse") {
  const args = payload.toolCall?.args ?? {};
  const filePath = String(args.Path ?? "");
  const texts = [];
  if (typeof args.Content === "string") texts.push(args.Content);
  if (typeof args.Replacement === "string") texts.push(args.Replacement);
  if (Array.isArray(args.Edits)) {
    for (const e of args.Edits) {
      if (typeof e?.Replacement === "string") texts.push(e.Replacement);
    }
  }

  for (const snippet of texts) {
    const violation = inspectCandidateText(filePath, snippet);
    if (violation) {
      process.stdout.write(
        JSON.stringify({
          decision: "deny",
          reason: `[Material Studio UI Guard] ${violation} See DESIGN_SYSTEM.md.`,
        })
      );
      process.exit(0);
    }
  }

  process.stdout.write(JSON.stringify({ decision: "allow" }));
  process.exit(0);
}

if (event === "Stop") {
  if (payload.continuationActive) {
    process.stdout.write(JSON.stringify({ decision: "stop" }));
    process.exit(0);
  }
  const repoRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
  const checker = path.join(repoRoot, "scripts", "check-ui-compliance.mjs");
  if (!fs.existsSync(checker)) {
    process.stdout.write(JSON.stringify({ decision: "stop" }));
    process.exit(0);
  }
  try {
    execFileSync(process.execPath, [checker], {
      cwd: repoRoot,
      stdio: "pipe",
    });
    process.stdout.write(JSON.stringify({ decision: "stop" }));
  } catch (err) {
    const output = (err?.stderr?.toString() || err?.stdout?.toString() || "").trim();
    process.stdout.write(
      JSON.stringify({
        decision: "continue",
        reason: `Material Studio UI compliance check failed. Fix all violations before finishing:\n${output}`,
      })
    );
  }
  process.exit(0);
}

process.stdout.write("{}");
