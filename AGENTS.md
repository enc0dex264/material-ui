# Mandatory UI & Design System Rules (AGENTS.md)

This repository uses **Material Studio UI** (Google Material Design 3 + Gemini Minimalism + Deep Enterprise Blue/Teal).

## Mandatory Requirements for Every Coding Agent

1. **Read `DESIGN_SYSTEM.md` before writing or modifying any UI code.**
2. **Never write raw colors** (hex `#...`, `rgb()`, `hsl()`, arbitrary Tailwind `bg-[#...]`, or default Tailwind palette classes like `bg-blue-500` / `text-gray-600`) outside `src/styles/tokens.css`. Use semantic M3 classes (`bg-primary`, `bg-surface-container-low`, `text-on-surface`, etc.).
3. **Never write raw HTML controls** (`<button>`, `<input>`, `<select>`, `<textarea>`, `<table>`) outside `src/components/ui/`. Always import from `@/components/ui`.
4. **Never install or import competing UI/icon libraries** (`lucide-react`, `@mui/*`, `antd`, `@chakra-ui/*`, `react-icons`). Use `<Icon name="..." />` (Google Material Symbols Rounded) and `@/components/ui`.
5. **Never add `dark:` color overrides.** Semantic tokens handle Light (`#F8FAFD`/`#F0F4F9`) and Dark (`#131314`/`#1E1F20`) automatically.
6. **Always run `npm run verify`** (`npm run check:ui && npm run lint && npm run build`) before finishing any UI change.
