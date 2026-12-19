# Claude Code Workspace Rules

This project strictly enforces **Material Studio UI**. Read `DESIGN_SYSTEM.md` before editing any UI.

- Import all UI primitives exclusively from `@/components/ui`. Do not write raw `<button>`, `<input>`, `<select>`, `<textarea>`, or `<table>` tags in pages or feature components.
- Never use raw hex colors, arbitrary Tailwind color brackets (`bg-[#...]`), or default Tailwind color scales (`bg-blue-500`, `text-gray-700`). Use only Material 3 semantic tokens defined in `src/styles/tokens.css` and `src/app/globals.css`.
- Use `<Icon name="..." />` (Google Material Symbols Rounded) exclusively—never install `lucide-react` or other icon libraries.
- Always run `npm run verify` before finishing.
