# Gemini / Antigravity Workspace Rules

This project strictly enforces **Material Studio UI** (`DESIGN_SYSTEM.md`).

- Always wrap pages in `<AppShell>` (or the app's shell wrapper around `AppShell`).
- Import all UI components exclusively from `@/components/ui`.
- Use Google Material Symbols Rounded via `<Icon name="..." />` (never `lucide-react` or custom SVGs for standard icons; use verified ligatures like `auto_awesome`, not `spark`).
- Use ONLY semantic Material 3 classes (`bg-background`, `bg-surface-container-low`, `bg-primary`, `bg-secondary`, `text-on-surface`, `border-outline-variant`, etc.). Never use raw hex values or default Tailwind color palettes (`bg-blue-500`, `text-slate-600`).
- Run `npm run verify` (`check:ui` + `lint` + `build`) before completing any task.
