# Material Studio UI — Canonical Design System Specification

> **Single Source of Truth for All Applications & Coding Agents.**
> Repository: **https://github.com/enc0dex264/material-ui**
> Aesthetic: **Google Material Design 3 (M3) + Gemini Minimalism**
> Palette: **Deep Enterprise Blue (Primary) + Deep Enterprise Teal (Secondary)**
> Stack: **Next.js (App Router) + TypeScript + Tailwind CSS v4**
> Assets: **Google Sans Flex + JetBrains Mono + Google Material Symbols Rounded**

---

## 1. Non-Negotiable Visual Rules (Hard Constraints)

Every coding agent working in this repository or any app cloned from it MUST obey these rules:

1. **Zero Raw Colors Outside `src/styles/tokens.css`:**
   - NEVER write raw hex codes (`#0b57d0`, `#131314`), `rgb()`, `rgba()`, or Tailwind default palette classes (`bg-blue-500`, `text-gray-700`, `border-slate-200`, `bg-[#...]`).
   - ALWAYS use semantic Material 3 Tailwind classes (`bg-primary`, `bg-surface-container-low`, `text-on-surface`, `text-on-surface-variant`, `border-outline-variant`).
2. **Tonal Surface Hierarchy Over Heavy Shadows & Borders:**
   - Structure screens by layering M3 tonal surfaces (`background` → `surface-container-low` → `surface-container` → `surface-container-high`) just like Google Gemini.
   - Reserve hairline borders (`border-outline-variant/60`) for outlined cards, tables, and form inputs. Never add harsh drop shadows or decorative neon glow effects.
3. **Import UI Primitives Exclusively from `@/components/ui`:**
   - NEVER write raw `<button>`, `<input>`, `<select>`, `<textarea>`, or `<table>` elements in application screens (`src/app/**` or feature folders).
   - ALWAYS import from `@/components/ui`.
4. **Google Official Assets Only:**
   - **Icons:** ALWAYS use `<Icon name="..." />` backed by Google **Material Symbols Rounded** (`filled={true}` for active nav/selected states, `filled={false}` for idle states). NEVER install or import `lucide-react`, `react-icons`, `@heroicons/*`, `@mui/*`, `antd`, or `@chakra-ui/*`.
   - **Typography:** ALWAYS use `Google Sans Flex` via `.md-*` typography classes (`md-display-small`, `md-headline-small`, `md-title-medium`, `md-body-medium`, `md-label-large`) and `font-mono tabular-nums` (`JetBrains Mono`) for IDs, currency, metrics, and code.
5. **Dual Light + Dark Theme Native:**
   - NEVER add manual `dark:bg-*` / `dark:text-*` overrides. Semantic tokens switch automatically between Light (`#F8FAFD` / `#F0F4F9`) and Gemini Dark (`#131314` / `#1E1F20`).
6. **Verify Before Finishing:**
   - ALWAYS run `npm run verify` (`npm run check:ui && npm run lint && npm run build`) before declaring any UI task complete.

---

## 2. Semantic Color Tokens (`src/styles/tokens.css`)

| Role | Tailwind Class | Light Value | Dark Value (Gemini) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Background** | `bg-background` | `#F8FAFD` | `#131314` | Main viewport canvas |
| **Surface** | `bg-surface` | `#FFFFFF` | `#131314` | Outlined cards, tables, inputs |
| **Surface Low** | `bg-surface-container-low` | `#F0F4F9` | `#1E1F20` | Sidebar rail, default cards, prompt bar, metric tiles |
| **Surface Default** | `bg-surface-container` | `#E9EEF6` | `#242629` | Hover elevation on tonal cards |
| **Surface High** | `bg-surface-container-high` | `#E1E8F2` | `#2B2E33` | Dialogs, select menus, neutral chips |
| **On Surface** | `text-on-surface` | `#1F1F1F` | `#E3E3E3` | Primary body & heading ink |
| **On Surface Variant** | `text-on-surface-variant` | `#444746` | `#C4C7C5` | Secondary labels, helper text, muted icons |
| **Outline Variant** | `border-outline-variant` | `#C4C7C5` | `#3C4043` | Subtle dividers, table borders, outlined inputs |
| **Primary (Enterprise Blue)** | `bg-primary` / `text-on-primary` | `#0B57D0` | `#A8C7FA` | Primary CTA buttons, active focus, key highlights |
| **Primary Container** | `bg-primary-container` / `text-on-primary-container` | `#D3E3FD` | `#0842A0` | Active nav pill, tonal buttons, FABs |
| **Secondary (Enterprise Teal)** | `bg-secondary` / `text-on-secondary` | `#006A6A` | `#6BD8D8` | Analytics accents, healthcare/data highlights |
| **Secondary Container** | `bg-secondary-container` / `text-on-secondary-container` | `#C2EFEF` | `#004F50` | Active filter chips, segmented active state, teal tonal buttons |
| **Success / Warning / Error** | `bg-{role}-container` / `text-on-{role}-container` | Harmonized M3 | Harmonized M3 | Status badges, banners, validation |

---

## 3. Shape Scale & Typography Classes

- **Shape Scale:**
  - `rounded-xs` (`4px`): Checkboxes, keyboard hints
  - `rounded-sm` (`8px`): Filter chips, compact tags
  - `rounded-md` (`12px`): Inputs, select menus, snackbars
  - `rounded-lg` (`16px`): Cards, data tables, banners, FABs
  - `rounded-xl` (`28px`): Dialogs, Gemini Prompt Composer, Hero panels, Side Sheets
  - `rounded-full` (`9999px`): All buttons, nav active pills, search bar, avatars, switches
- **Typography Scale (in `globals.css`):**
  - `.md-display-large`, `.md-display-small`, `.md-headline-medium`, `.md-headline-small`
  - `.md-title-large`, `.md-title-medium`, `.md-title-small`
  - `.md-body-large`, `.md-body-medium`, `.md-body-small`
  - `.md-label-large`, `.md-label-medium`, `.md-label-small`
  - `.md-brand-text` (Deep Blue → Teal subtle Gemini-style headline accent)

---

## 4. Approved Component Catalog (`@/components/ui`)

Import everything from `@/components/ui`:

- **Layout & Shell:** `AppShell`, `ThemeProvider`, `ThemeToggle`, `Divider`
- **Actions:** `Button` (`variant: filled | tonal | outlined | text | elevated`, `tone: primary | secondary | danger`, `size: sm | md | lg`), `IconButton`, `FAB`
- **Icons:** `Icon` (`name`, `size: xs|sm|md|lg|xl`, `filled`, `tone`) — use verified Material Symbols Rounded names (e.g., `auto_awesome`, `space_dashboard`, `analytics`, `search`, `add`, `check_circle`, `settings`, `tune`, `upload`, `download`, `send`, `arrow_upward`, `fact_check`, `verified`, `policy`, `bolt`, `speed`). Avoid unverified ligatures like `spark`.
- **Containers:** `Card` (`variant: filled | elevated | outlined`, `padding: none|sm|md|lg`), `CardHeader`, `CardContent`, `CardFooter`
- **Status & Filtering:** `Badge`, `Chip`
- **Inputs & AI:** `TextField`, `TextArea`, `Select`, `SearchBar`, `PromptComposer`
- **Controls:** `Switch`, `Checkbox`, `RadioGroup`
- **Navigation:** `Tabs`, `SegmentedButton`, `Breadcrumbs`
- **Data Display:** `MetricCard`, `DataTable`
- **Feedback:** `Banner`, `ProgressBar`, `Spinner`, `EmptyState`, `Skeleton`, `Avatar`
- **Overlays:** `Dialog`, `SideSheet`, `SnackbarProvider`, `useSnackbar`

---

## 5. Golden Page Archetypes

Always base new screens on one of these three approved layouts (implemented live in `src/app/`):

1. **Workspace & Analytics Dashboard** (`src/app/page.tsx`):
   `AppShell` → Minimal Hero / Optional `PromptComposer` → 4-column `MetricCard` grid → `SearchBar` + `Chip` filter bar → `DataTable` → `SideSheet` row inspector.
2. **Conversational AI Studio** (`src/app/patterns/page.tsx` — AI Studio tab):
   `AppShell` → Centered `max-w-3xl` message stream (user tonal right bubble, assistant clean left stream with `auto_awesome` avatar + `Badge` citations) → Bottom `PromptComposer`.
3. **Forms & Settings** (`src/app/patterns/page.tsx` — Settings tab):
   `AppShell` → `max-w-2xl` vertical stack of `Card` sections (`filled` for identity, `outlined` for governance toggles with `Switch` + `Divider`) → Right-aligned `Button` footer (`text` cancel + `filled` save).
