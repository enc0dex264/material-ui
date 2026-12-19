---
description: Mandatory UI Design System rule for all of Aman's web applications (Material Studio UI — Google Material Design 3 + Gemini Minimalism + Enterprise Blue/Teal).
---

# Global UI Design System Standard — Material Studio UI

Whenever creating, scaffolding, or editing ANY web application UI for Aman:

1. **Always use the `material-studio-ui` skill** (`~/.gemini/config/skills/material-studio-ui/SKILL.md`) and canonical starter repository (`https://github.com/enc0dex264/material-ui`, local copy `/Users/aman/.gemini/antigravity/scratch/material-studio-ui`) as the foundation for all new web apps.
2. **Design Language:** Google Material Design 3 (M3) + Gemini minimalism with **Deep Enterprise Blue** (`#0B57D0` light / `#A8C7FA` dark) primary and **Deep Enterprise Teal** (`#006A6A` light / `#6BD8D8` dark) secondary accents on tonal surfaces (`#F8FAFD` / `#F0F4F9` light; `#131314` / `#1E1F20` dark).
3. **Google Assets Only:** Use `Google Sans Flex`, `JetBrains Mono`, and **Google Material Symbols Rounded** (`<Icon name="..." />`). Never install or import `lucide-react`, `@mui/*`, `antd`, `react-icons`, or `@chakra-ui/*`.
4. **Zero Drift Rule:** Never write raw hex/RGB colors or Tailwind default palette classes (`bg-blue-500`, `text-gray-700`, `bg-[#...]`) outside `src/styles/tokens.css`. Always use semantic M3 classes (`bg-primary`, `bg-surface-container-low`, `text-on-surface`, etc.) and import all UI primitives exclusively from `@/components/ui`.
5. **Mandatory Verification:** Before finishing any UI task in a Material Studio app, run `npm run verify` (`npm run check:ui && npm run lint && npm run build`).
