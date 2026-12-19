#!/usr/bin/env node
/**
 * Material Studio UI — Deterministic Design System Compliance Checker
 *
 * Enforces four hard rules across src/:
 *   1. No raw hex / rgb / hsl color literals outside src/styles/tokens.css
 *   2. No Tailwind default palette colors (e.g. bg-blue-500, text-gray-600) or arbitrary color classes (bg-[#...])
 *   3. No raw HTML form/action primitives (<button>, <input>, <select>, <textarea>, <table>) outside src/components/ui/
 *   4. No competing UI / icon libraries (lucide-react, @mui/*, antd, react-icons, etc.)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");

const ALLOWED_RAW_COLOR_FILES = new Set([
  path.normalize("src/styles/tokens.css"),
]);

const UI_PRIMITIVES_PREFIX = path.normalize("src/components/ui") + path.sep;

const TAILWIND_PALETTE_REGEX =
  /\b(?:bg|text|border|ring|from|via|to|fill|stroke|divide)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)\b/g;

const ARBITRARY_COLOR_CLASS_REGEX =
  /\b(?:bg|text|border|ring|fill|stroke)-\[(?:#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\))\]/g;

const HEX_COLOR_REGEX =
  /(?:(?<=[:[\s"'])#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?\b|(?<=[:["'])#[0-9a-fA-F]{3}\b)/g;

const RAW_HTML_PRIMITIVE_REGEX = /<(button|input|select|textarea|table)\b/g;

const BANNED_IMPORTS_REGEX =
  /from\s+["'](?:lucide-react|react-icons(?:\/[^"']+)?|@heroicons\/[^"']+|@mui\/[^"']+|antd|@chakra-ui\/[^"']+)["']/g;

function walk(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function checkFile(fullPath) {
  const rel = path.normalize(path.relative(ROOT, fullPath));
  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split("\n");
  const violations = [];

  const allowRawColors = ALLOWED_RAW_COLOR_FILES.has(rel);
  const insideUiKit = rel.startsWith(UI_PRIMITIVES_PREFIX);

  lines.forEach((line, idx) => {
    const lineNum = idx + 1;
    // Skip pure single-line comments
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;

    if (!allowRawColors) {
      for (const m of line.matchAll(ARBITRARY_COLOR_CLASS_REGEX)) {
        violations.push(
          `${rel}:${lineNum} — Arbitrary color class "${m[0]}" is forbidden. Use Material 3 semantic tokens (e.g. bg-primary, bg-surface-container-low).`
        );
      }

      for (const m of line.matchAll(TAILWIND_PALETTE_REGEX)) {
        violations.push(
          `${rel}:${lineNum} — Non-token Tailwind palette class "${m[0]}" is forbidden. Use semantic M3 classes (primary, secondary, surface-container-*, on-surface).`
        );
      }

      // Check raw hex codes (ignore showcase copy explaining banned examples or URL anchors)
      if (!trimmed.includes("description:") && !trimmed.includes("description=")) {
        for (const m of line.matchAll(HEX_COLOR_REGEX)) {
          // Ignore JSX string descriptions in showcase copy that mention theme tokens as labels
          if (trimmed.includes("Surface (#")) continue;
          violations.push(
            `${rel}:${lineNum} — Raw hex color "${m[0]}" is forbidden outside src/styles/tokens.css.`
          );
        }
      }
    }

    if (!insideUiKit && rel.endsWith(".tsx")) {
      for (const m of line.matchAll(RAW_HTML_PRIMITIVE_REGEX)) {
        violations.push(
          `${rel}:${lineNum} — Raw <${m[1]}> element is forbidden outside src/components/ui/. Import the approved primitive from "@/components/ui".`
        );
      }
    }

    for (const m of line.matchAll(BANNED_IMPORTS_REGEX)) {
      violations.push(
        `${rel}:${lineNum} — Competing UI/icon package (${m[0]}) is forbidden. Use "@/components/ui" and Google Material Symbols Rounded (<Icon />).`
      );
    }
  });

  return violations;
}

const files = walk(SRC_DIR);
const allViolations = files.flatMap(checkFile);

if (allViolations.length > 0) {
  console.error("\n❌ Material Studio UI Compliance Check FAILED:\n");
  for (const v of allViolations) {
    console.error("  • " + v);
  }
  console.error(
    `\nFound ${allViolations.length} violation(s). Fix them using DESIGN_SYSTEM.md tokens & "@/components/ui" components.\n`
  );
  process.exit(1);
}

console.log(
  `✅ Material Studio UI Compliance Check PASSED (${files.length} files verified, 0 violations).`
);
