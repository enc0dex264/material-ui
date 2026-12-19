# Material Studio UI

Canonical **Google Material Design 3 + Gemini-inspired** Design System, Next.js App Router starter template, and agent-enforced UI guardrail suite.

- **Aesthetic:** Minimalist Google Material 3 tonal surface architecture (`#F0F4F9` Light / `#131314` & `#1E1F20` Gemini Dark)
- **Brand Palette:** Deep Enterprise Blue (`#0B57D0` / `#A8C7FA`) + Deep Enterprise Teal (`#006A6A` / `#6BD8D8`)
- **Official Google Assets:** `Google Sans Flex`, `JetBrains Mono`, and `Material Symbols Rounded`
- **Stack:** Next.js (App Router) + React 19 + TypeScript + Tailwind CSS v4

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore all four interactive views:
- `/` — **Workspace Demo** (Gemini-style AI Prompt Composer, KPI cards, filterable DataTable, M3 Side Sheet)
- `/components` — **Complete Component Catalog** (all 24 primitives in Light & Dark modes)
- `/tokens` — **Design Tokens, Typography, Shape Scale & Material Symbols Browser**
- `/patterns` — **Golden App Patterns** (Conversational AI Studio & Enterprise Settings Form)

---

## How to Use for Every Future App

1. **Use this repo as a GitHub Template** (`https://github.com/enc0dex264/material-ui`) or clone it whenever starting a new Next.js application:
   ```bash
   git clone https://github.com/enc0dex264/material-ui.git my-new-app
   cd my-new-app && rm -rf .git && git init && npm install
   ```
2. **Keep** `src/styles/tokens.css`, `src/app/globals.css`, `src/components/ui/`, `scripts/check-ui-compliance.mjs`, `DESIGN_SYSTEM.md`, `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, and `.agents/`.
3. **Replace** `src/app/page.tsx` and routes with your new app's screens—every coding agent will automatically follow the exact same UI language.
4. **Install global Antigravity rules on any machine** (so even scratch projects follow this UI):
   ```bash
   ./scripts/install-global-agent-rules.sh
   ```

---

## Enforcement & Guardrails

Every change is checked deterministically across three layers:

1. **Compliance CLI (`npm run check:ui`):** Fails if any file outside `src/styles/tokens.css` uses raw hex colors or default Tailwind color palettes, uses raw `<button>`/`<input>`/`<select>`/`<textarea>`/`<table>` outside `src/components/ui/`, or imports competing UI/icon libraries.
2. **Antigravity Lifecycle Hooks (`.agents/hooks.json`):** Blocks non-compliant edits *before* they land (`PreToolUse`) and verifies full compliance before an agent finishes (`Stop`).
3. **Cross-Agent Specs:** `DESIGN_SYSTEM.md`, `AGENTS.md`, `GEMINI.md`, and `CLAUDE.md` ensure consistent behavior across Antigravity, Claude Code, Cursor, and Codex.

Run the full verification suite anytime:

```bash
npm run verify
```
