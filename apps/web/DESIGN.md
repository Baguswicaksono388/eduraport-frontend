---
name: EduRaport Web
description: Institutional academic ledger and archival paper design system for Indonesian multi-unit school ERP, e-raport, and parent portals.
colors:
  prussian-ink: "#0F2942"
  prussian-hover: "#163A5C"
  prussian-border: "#1E3A5F"
  cobalt-accent: "#1D4ED8"
  cobalt-hover: "#1E40AF"
  cobalt-dark: "#3B82F6"
  cobalt-glow: "#60A5FA"
  cobalt-tint: "#EFF6FF"
  cobalt-border: "#BFDBFE"
  cobalt-ring: "#93C5FD"
  archival-paper: "#F7F6F1"
  vellum-card: "#FDFCF9"
  vellum-header: "#F7F5EE"
  parchment-panel: "#EFECE4"
  parchment-hover: "#F2EFE7"
  parchment-active: "#E5E0D5"
  hairline-border: "#DEDAD0"
  hairline-subtle: "#EBE8DF"
  control-border: "#D6D2C7"
  ink-graphite: "#0D1117"
  slate-card: "#131820"
  slate-panel: "#1A202B"
  slate-hover: "#1F2633"
  slate-border: "#252D3D"
  slate-control-border: "#2C3545"
  slate-divider: "#1F2736"
  ink-text: "#0F172A"
  slate-body: "#334155"
  slate-secondary: "#475569"
  slate-muted: "#64748B"
  slate-disabled: "#94A3B8"
  dark-text: "#F1F5F9"
  pure-white: "#FFFFFF"
  emerald-stamp: "#047857"
  emerald-text: "#065F46"
  emerald-tint: "#ECFDF5"
  emerald-border: "#A7F3D0"
  amber-stamp: "#B45309"
  amber-text: "#92400E"
  amber-tint: "#FFFBEB"
  amber-border: "#FDE68A"
  crimson-stamp: "#B91C1C"
  crimson-text: "#991B1B"
  crimson-tint: "#FEF2F2"
  crimson-border: "#FECACA"
  cerulean-stamp: "#0369A1"
  cerulean-text: "#075985"
  cerulean-tint: "#F0F9FF"
  cerulean-border: "#BAE6FD"
typography:
  display:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "clamp(28px, 5vw, 54px)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bitter, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  mono:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "10px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "56px"
  touch-min: "44px"
components:
  button-primary:
    backgroundColor: "{colors.prussian-ink}"
    textColor: "{colors.pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.prussian-hover}"
  button-secondary:
    backgroundColor: "{colors.parchment-panel}"
    textColor: "{colors.ink-text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.parchment-active}"
  button-outline:
    backgroundColor: "{colors.vellum-card}"
    textColor: "{colors.ink-text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.slate-body}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.crimson-stamp}"
    textColor: "{colors.pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  button-success:
    backgroundColor: "{colors.emerald-stamp}"
    textColor: "{colors.pure-white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "44px"
  card-default:
    backgroundColor: "{colors.vellum-card}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-prussian:
    backgroundColor: "{colors.prussian-ink}"
    textColor: "{colors.pure-white}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input-default:
    backgroundColor: "{colors.vellum-card}"
    textColor: "{colors.ink-text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "8px 14px"
    height: "44px"
  badge-neutral:
    backgroundColor: "{colors.parchment-panel}"
    textColor: "{colors.slate-body}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-primary:
    backgroundColor: "{colors.cobalt-tint}"
    textColor: "{colors.prussian-ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-success:
    backgroundColor: "{colors.emerald-tint}"
    textColor: "{colors.emerald-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-warning:
    backgroundColor: "{colors.amber-tint}"
    textColor: "{colors.amber-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-danger:
    backgroundColor: "{colors.crimson-tint}"
    textColor: "{colors.crimson-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
  badge-info:
    backgroundColor: "{colors.cerulean-tint}"
    textColor: "{colors.cerulean-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
---

# Design System: EduRaport Web

## Overview

**Creative North Star: "Prospektus & Buku Induk Akademik"**

EduRaport Web treats school administration, grading, attendance, and foundation finance like an authoritative Indonesian academic ledger rather than a decorative SaaS dashboard. Uncoated archival paper surfaces, crisp 1px warm-stone hairlines, and deep Prussian ink binding create calm legibility across both dense desktop ledgers and field-ready mobile PWA screens.

The system operates identically across authenticated ERP workspaces, parent portals, and public prospectus pages (`/landing`, `/solusi/*`, `/vs/*`) in both light and dark modes. Rather than relying on ambient gradients, neon glows, or floating card stacks, hierarchy is established through serif institutional headings, tabular monospaced figures, and disciplined semantic stamps reserved strictly for real operational states.

**Key Characteristics:**
- Warm uncoated archival paper canvas paired with deep Prussian ink structural binding in light mode, inverting cleanly to ink graphite and slate panels in dark mode.
- Editorial serif display (`Bitter`) paired with utilitarian UI sans (`Public Sans`) and tabular monospaced numerals (`JetBrains Mono`).
- Hairline 1px ledger grids and divided strips replacing heavy drop shadows and multi-layer elevation.
- Strict 44px minimum touch ergonomics on primary interactive controls and mobile PWA navigation.

## Colors

A restrained archival palette anchored by Prussian academic ink and warm parchment neutrals, punctuated only by institutional Cobalt for active controls and four semantic status stamps.

### Primary
- **Prussian Ink** (`#0F2942`): Structural authority color used for the fixed navigation rail, primary action buttons, institutional `ER` seal, active card headers, comparison table headers, and dark hero/CTA bands. Hover shifts to **Prussian Hover** (`#163A5C`); internal structural borders use **Prussian Border** (`#1E3A5F`).
- **Institutional Cobalt** (`#1D4ED8`, dark `#3B82F6` / `#60A5FA`): Active interactive accent used for active sidebar navigation items, primary buttons in dark mode, progress fills, inline links, focus-visible outlines, and input focus rings (`#93C5FD` / `rgba(29,78,216,0.2)`). Hover uses **Cobalt Hover** (`#1E40AF`); badge and auto-context tints use **Cobalt Tint** (`#EFF6FF`) and **Cobalt Border** (`#BFDBFE`).

### Neutral
- **Archival Paper** (`#F7F6F1`) / **Ink Graphite** (`#0D1117` dark): Primary application canvas and dark-mode input ground.
- **Vellum Card** (`#FDFCF9`) / **Slate Card** (`#131820` dark): Elevated flat surface for cards, modals, drawers, bottom sheets, topbar, and form inputs.
- **Parchment Panel** (`#EFECE4`) / **Slate Panel** (`#1A202B` dark): Recessed surface for secondary buttons, neutral badges, table headers, and comparison footer bands. Hover/active states step to **Parchment Hover** (`#F2EFE7`) and **Parchment Active** (`#E5E0D5`), or **Slate Hover** (`#1F2633`).
- **Hairline Border** (`#DEDAD0`) / **Slate Border** (`#252D3D` dark): Primary 1px divider for cards, ledger grids, and sticky headers, with **Hairline Subtle** (`#EBE8DF`) / **Slate Divider** (`#1F2736`) and **Vellum Header** (`#F7F5EE`) for inner panel headers/footers and table row rules. Controls use **Control Border** (`#D6D2C7` / `#2C3545` dark).
- **Ink Text & Slate Scale**: Primary copy in **Ink Text** (`#0F172A`, dark `#F1F5F9`), secondary/label copy in **Slate Body** (`#334155`) and **Slate Secondary** (`#475569`), muted metadata in **Slate Muted** (`#64748B`), and placeholders/disabled states in **Slate Disabled** (`#94A3B8`).

### Semantic Status Stamps
- **Emerald Stamp** (`#047857`, text `#065F46`, bg `#ECFDF5`, border `#A7F3D0`): Passing attendance/readiness, verified status, and `success` buttons/badges.
- **Amber Stamp** (`#B45309`, text `#92400E`, bg `#FFFBEB`, border `#FDE68A`): Academic year seal indicator, warning banners, pain-point ledgers, and institutional rule lines under hero/CTA bands.
- **Crimson Stamp** (`#B91C1C`, text `#991B1B`, bg `#FEF2F2`, border `#FECACA`): Overdue SPP/alarm thresholds, validation errors, `danger` buttons, and mobile notification counter badges.
- **Cerulean Stamp** (`#0369A1`, text `#075985`, bg `#F0F9FF`, border `#BAE6FD`): Informational badges and system notices.

### Named Rules
**The Prussian Authority Rule.** Structural anchors (navigation rail, seal, table headers, primary light-mode CTAs) belong to Prussian Ink (`#0F2942`), while Institutional Cobalt (`#1D4ED8`) is reserved strictly for active navigation states, focus indicators, links, and dark-mode primary buttons.
**The Semantic Discipline Rule.** Emerald, Amber, Crimson, and Cerulean appear only to communicate genuine academic, attendance, or financial status—never as decorative card stripes or background washes.

## Typography

**Display Font:** `Bitter` (weights `600, 700, 800`, italic `600`; fallback `Georgia, serif`)
**Body Font:** `Public Sans` (weights `400, 500, 600, 700, 800`; fallback `system-ui, sans-serif`)
**Label/Mono Font:** `JetBrains Mono` (weights `500, 600, 700`; fallback `monospace`)

**Character:** Authoritative academic serif headings evoke printed Indonesian school ledgers and official reports, while `Public Sans` and tabular `JetBrains Mono` ensure rapid scanning across dense gradebooks and financial tables.

### Hierarchy
- **Display** (`700` Bold, `clamp(28px, 5vw, 54px)` on landing / `clamp(26px, 4vw, 40px)` on niche & comparison heroes, `1.12`–`1.25` line-height, `-0.025em` tracking): Hero headlines on public persuasion pages.
- **Headline** (`700` Bold, `24px–30px` / `1.5rem–1.875rem` in portal headers and `clamp(20px, 3vw, 28px)` in marketing section headings, `1.2` line-height): Page greeting headers and section titles.
- **Title** (`700` Bold, `16px–20px` / `1rem–1.25rem`, `1.3` line-height): Modal, drawer, card, and ledger directory section titles (`#0F2942` light / `#F1F5F9` dark).
- **Body** (`400–500`, `14px` / `0.875rem` in app UI and `15px–16.5px` in public prose, `1.65`–`1.75` line-height, constrained to `max-w-2xl` / `700px–760px`): Operational descriptions, form inputs, and long-form reading copy.
- **Label** (`700` Bold, `11px` / `0.6875rem`, `+0.05em` `tracking-wider`, uppercase): Form field labels and KPI strip headers; paired with `JetBrains Mono` (`10px–12px` stamps/colophons and `24px–32px` `tabular-nums` KPI numerals).

### Named Rules
**The Tabular Ledger Rule.** All numeric KPIs, currency amounts (`Rp`), percentages, dates, and code identifiers (`LVL-01`, `01`, academic year stamps) must render in `JetBrains Mono` with `tabular-nums` so vertical columns align cleanly.

## Layout

EduRaport uses a dual-shell spatial model: a persistent fixed rail + sticky topbar for authenticated ERP work, and centered single-column reading widths for auth and persuasion pages.

- **Authenticated Workspace (`default.vue`):** Fixed left Prussian sidebar (`288px` / `w-72` at `>=1024px` `lg:`) with main content offset `lg:pl-72`. Sticky translucent topbar (`bg-[#FDFCF9]/95` light, `backdrop-blur-sm`, `1px` bottom border) houses the mobile drawer trigger, system label, theme toggle, and active academic year stamp. Main content container is constrained to `max-w-7xl` (`1280px`) with `24px` mobile / `32px` desktop padding and `96px` (`pb-24`) bottom clearance on mobile for the fixed `64px` (`h-16`) bottom navigation bar.
- **Ledger Grids (`index.vue`, `PrincipalDashboard.vue`, `FoundationDashboard.vue`, `landing.vue`):** Summary strips and feature directories use 2-to-4-column grids (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` or `3`-column) joined by `1px` `divide-x`/`divide-y` or `gap-px bg-[#DEDAD0]` rules inside a single bordered `8px`-radius container.
- **Auth Pages (`login.vue`, `register.vue`, `register-solo.vue`):** Vertically and horizontally centered single-column layout (`max-w-md` / `448px`, `24px` outer padding) topped by the `ER` institutional seal header.
- **Public Persuasion Pages:** `landing.vue` uses a `1200px` container with `64px` fixed topbar and `84px` section padding; `solusi/[niche].vue` and `vs/[competitor].vue` use a `960px` container with `56px` section padding and `64px/56px` dark Prussian hero bands.
- **Breakpoints:** `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), plus compact mobile breakpoint `480px` on landing grids.

### Named Rules
**The Hairline Ledger Rule.** Group related summary metrics and directory cells inside a single bordered container divided by `1px` hairline rules rather than scattering disconnected floating cards across the canvas.
**The Dual-Device Touch Rule.** Dense tables and multi-column strips collapse cleanly to single-column vertical lists below `768px`, while primary interactive controls and mobile bottom navigation maintain a minimum `44px` hit area.

## Elevation & Depth

This system is **flat-by-default** and conveys hierarchy through tonal paper layering (`#F7F6F1` canvas, `#FDFCF9` card, `#EFECE4` recessed panel) and `1px` solid hairline borders rather than multi-level elevation shadows. Shadows appear only on interactive solid buttons, subtle card rests in light mode, fixed mobile navigation, marketing preview windows, and modal/drawer overlays.

### Shadow Vocabulary
- **Card Rest** (`box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04)`): Subtle light-mode lift on `BaseCard` (`shadow-none` in dark mode).
- **Button Tactile** (`box-shadow: 0 1px 2px rgba(15, 41, 66, 0.16)` primary; `0 1px 2px rgba(185, 28, 28, 0.18)` danger; `0 1px 2px rgba(4, 120, 87, 0.18)` success): Crisp micro-definition on solid action buttons.
- **Mobile Bottom Bar** (`box-shadow: 0 -2px 8px rgba(15, 23, 42, 0.04)`): Upward hairline separation above scrolled mobile content.
- **Overlay Scrim & Panels** (`bg-[#0F172A]/45–60` backdrop with Tailwind `shadow-xl` on `BaseModal` and `shadow-2xl` on `BaseDrawer` / `AppBottomSheet`): Reserved strictly for transient Teleport overlays (`z-100`/`z-101`).
- **Showcase Preview** (`box-shadow: 0 20px 44px rgba(15, 23, 42, 0.12)` `.exec-window`, `0 12px 32px rgba(15, 23, 42, 0.08)` `.ai-mockup-window`, `0 10px 28px rgba(15, 41, 66, 0.08)` `.price-card.featured`): Landing-page preview depth only.

### Named Rules
**The Flat-By-Default Rule.** Standard workspace panels and ledger cards sit flush inside `1px` `#DEDAD0` (`#252D3D` dark) hairlines; shadows are omitted in dark mode and reserved for active overlays and solid action buttons.

## Shapes

Controlled, institutional geometry with tight corner radii (`4px–8px`) and zero pill-shaped action buttons.

- **Micro Stamps & Badges (`4px` / `rounded`):** `AppBadge`, status indicators, monospaced code tags, and inline curriculum chips.
- **Controls & Inputs (`6px` / `rounded-md`, `--r: 6px`):** `BaseButton`, `BaseInput`, `<select>` fields, sidebar nav links, close icon buttons, and the square `ER` institutional monogram seal (`40px` / `44px`).
- **Containers & Ledgers (`8px` / `rounded-lg`):** `BaseCard`, `BaseModal`, 4-column summary strips, feature directories, and comparison tables (`10px` on the landing `.exec-window` preview; `12px` `rounded-t-xl` mobile top corners on `AppBottomSheet`).
- **Circular Indicators (`9999px` / `rounded-full`):** Status dots (`6px`), progress bar tracks/fills (`8px` height), bottom-sheet grab handle (`40px x 4px`), and bottom-nav notification pills.

## Components

### Buttons
Tactile, crisp-cornered action controls built in `BaseButton.vue` with `150ms` `ease-out` transitions and subtle press feedback (`active:scale-[0.99]`).
- **Shape:** Gently squared institutional corners (`6px` radius / `rounded-md`).
- **Primary:** Prussian Ink (`#0F2942`) background, white text, subtle tactile shadow (`0 1px 2px rgba(15,41,66,0.16)`), switching to Institutional Cobalt (`#1D4ED8`) in dark mode; default `md` padding (`8px 16px`, `min-height: 44px`), `lg` (`10px 24px`, `48px`), `icon` (`10px`, `44px x 44px`), `sm` (`6px 12px`, `34px`).
- **Hover / Focus:** Hover shifts to `#163A5C` (`#1E40AF` dark); keyboard focus renders a `2px` Cobalt ring (`rgba(29, 78, 216, 0.4)`). Disabled/loading states reduce opacity to `50%`.
- **Secondary / Outline / Ghost / Semantic:** `secondary` uses Parchment Panel (`#EFECE4` / `#1A202B` dark); `outline` uses Vellum Card (`#FDFCF9`) with `1px` `#D6D2C7` border; `ghost` is transparent with `#EFECE4/80` hover; `danger` (`#B91C1C`) and `success` (`#047857`) match primary shadow grammar.

### Chips
Compact status stamps (`AppBadge.vue`) engineered for instant legibility in tables, sidebars, and headers.
- **Style:** `4px` radius (`rounded`), `1px` tinted border matching semantic family (`neutral`, `primary`, `success`, `warning`, `danger`, `info`), `font-semibold`, optional `6px` leading status dot. Sizes: `xs` (`10px`, `2px 6px`), `sm` (`12px`, `2px 8px`), `md` (`12px`, `4px 10px`).
- **State:** Static semantic states; inside dark Prussian navigation (`default.vue`), active route badges invert to translucent white (`bg-white/20 text-white border-white/30`).

### Cards / Containers
Structured archival panels (`BaseCard.vue`) and multi-cell ledger strips.
- **Corner Style:** `8px` radius (`rounded-lg`).
- **Background:** Vellum Card (`#FDFCF9`, dark `#131820`); optional `gradient` prop renders solid Prussian Ink (`#0F2942`) with `#1E3A5F` border and white text. Optional header slot uses `rgba(247, 245, 238, 0.7)` (`rgba(24, 30, 41, 0.6)` dark) with a `1px` `#EBE8DF` bottom rule.
- **Shadow Strategy:** `0 1px 2px rgba(15, 23, 42, 0.04)` in light mode, `none` in dark mode.
- **Border:** `1px` solid `#DEDAD0` (`#252D3D` dark).
- **Internal Padding:** `none` (`0px`), `sm` (`16px`), `md` (`20px`, `24px` at `>=640px`), `lg` (`24px`, `32px` at `>=640px`).

### Inputs / Fields
High-contrast archival form fields (`BaseInput.vue`) designed for error-free data entry.
- **Style:** Vellum Card (`#FDFCF9`, dark `#0D1117`) background, `1px` `#D6D2C7` (`#2C3545` dark) border, `6px` radius (`rounded-md`), `8px 14px` padding, `min-height: 44px`, `14px` medium text, optional left `prefix`, topped by an `11px` bold uppercase `#475569` label.
- **Focus:** Border shifts to `#0F2942` (`#60A5FA` dark) with a `2px` Cobalt halo (`rgba(29, 78, 216, 0.2)`).
- **Error / Disabled:** Border and focus ring shift to Crimson `#B91C1C` with `12px` error message below.

### Navigation
Dual-surface institutional binding (`default.vue` + `AppBottomNav.vue`).
- **Style & Typography:** Desktop (`>=1024px`) fixed `288px` (`w-72`) Prussian `#0F2942` sidebar with `#1E3A5F` right border, `ER` square seal (`40px`), `#163656` quick-search input, `10px` uppercase section headers (`text-blue-200/65`), `12px` semibold links with `10px` descriptive subtitles, and role badges.
- **Default / Hover / Active States:** Default links sit in `text-blue-100/85`, hover adds `bg-white/10`, and active routes highlight in solid Cobalt `#1D4ED8` with white text.
- **Mobile Treatment:** Sidebar moves into a `max-w-[85vw]` slide-out drawer paired with a fixed `64px` (`h-16`) `AppBottomNav` (`#FDFCF9` / `#131820`) offering 5 `>=44px` touch tabs, `bg-[#0F2942]/10` active icon pills, and `#B91C1C` counter badges.

### Overlays & Institutional Signature (`BaseModal`, `BaseDrawer`, `AppBottomSheet`)
Consistent `Teleport`-backed panels over a `rgba(15, 23, 42, 0.45–0.50)` scrim with `200ms` ease-out enter / `150ms` ease-in leave transitions. All three share the `#F7F5EE` header/footer tint, `1px` `#EBE8DF` inner rules, and `#0F2942` `16px` bold title; `AppBottomSheet` adapts responsively from a mobile bottom sheet (`rounded-t-xl`, `40px x 4px` grab handle, `max-h-[88vh]`, `safe-bottom`) to a centered `max-w-lg` dialog at `>=640px`.

## Do's and Don'ts

### Do:
- **Do** use Archival Paper (`#F7F6F1`) and Vellum Card (`#FDFCF9`) surfaces with `1px` `#DEDAD0` hairlines (`#0D1117` / `#131820` / `#252D3D` in dark mode) for all workspace containers.
- **Do** enforce `JetBrains Mono` with `tabular-nums` on every KPI value, currency column, percentage, and reference stamp.
- **Do** preserve `min-h-[44px]` (`44px`) touch targets on primary buttons, form inputs, bottom navigation items, and mobile sheet close controls.
- **Do** pair `Bitter` bold serif headings with `Public Sans` UI copy and `11px` uppercase field labels.
- **Do** reserve Emerald (`#047857`), Amber (`#B45309`), Crimson (`#B91C1C`), and Cerulean (`#0369A1`) strictly for semantic statuses, alerts, and official seals.

### Don't:
- **Don't** introduce gradient text, neon glows, or decorative top/side accent stripes on standard cards.
- **Don't** stack heavy ambient drop shadows onto resting workspace cards when a `1px` hairline border and tonal surface step already establish separation.
- **Don't** use pill-shaped (`9999px`) action buttons; reserve `rounded-full` for status dots, progress tracks, and notification counters.
- **Don't** place cool Tailwind gray/zinc borders (`slate-100`, `zinc-800`) inside archival paper or ink graphite containers.
