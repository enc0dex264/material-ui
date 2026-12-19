#!/usr/bin/env bash
set -euo pipefail

# Installs the Material Studio UI global Antigravity rule & skill on any machine
# so every new project automatically enforces the same Google Material 3 UI.

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GLOBAL_RULES_DIR="$HOME/.gemini/config/rules"
GLOBAL_SKILL_DIR="$HOME/.gemini/config/skills/material-studio-ui"

mkdir -p "$GLOBAL_RULES_DIR" "$GLOBAL_SKILL_DIR"

cp "$REPO_DIR/.agents/rules/material-studio-ui.md" "$GLOBAL_RULES_DIR/material-studio-ui.md"
cp "$REPO_DIR/.agents/skills/material-studio-ui/SKILL.md" "$GLOBAL_SKILL_DIR/SKILL.md"

echo "✅ Installed global Antigravity rule -> $GLOBAL_RULES_DIR/material-studio-ui.md"
echo "✅ Installed global Antigravity skill -> $GLOBAL_SKILL_DIR/SKILL.md"
