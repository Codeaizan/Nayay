---
name: NyayaGuide Design System
colors:
  surface: '#f7f9fc'
  surface-dim: '#d8dadd'
  surface-bright: '#f7f9fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f7'
  surface-container: '#eceef1'
  surface-container-high: '#e6e8eb'
  surface-container-highest: '#e0e3e6'
  on-surface: '#191c1e'
  on-surface-variant: '#44474e'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f4'
  outline: '#74777e'
  outline-variant: '#c4c6ce'
  surface-tint: '#4a5f81'
  primary: '#001632'
  on-primary: '#ffffff'
  primary-container: '#142b4a'
  on-primary-container: '#7d93b7'
  inverse-primary: '#b2c7ee'
  secondary: '#006a63'
  on-secondary: '#ffffff'
  secondary-container: '#99efe5'
  on-secondary-container: '#006f67'
  tertiary: '#221300'
  on-tertiary: '#ffffff'
  tertiary-container: '#3e2500'
  on-tertiary-container: '#c6841d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e3ff'
  primary-fixed-dim: '#b2c7ee'
  on-primary-fixed: '#021c3a'
  on-primary-fixed-variant: '#324768'
  secondary-fixed: '#9cf2e8'
  secondary-fixed-dim: '#80d5cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#00504a'
  tertiary-fixed: '#ffddb6'
  tertiary-fixed-dim: '#ffb959'
  on-tertiary-fixed: '#2a1800'
  on-tertiary-fixed-variant: '#643f00'
  background: '#f7f9fc'
  on-background: '#191c1e'
  surface-variant: '#e0e3e6'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  statutory-body:
    fontFamily: Source Serif 4
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
  citation-code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
  space-2xl: 3rem
---

## Brand & Style

This design system establishes an authoritative yet radically accessible civic-tech interface tailored for Indian citizens navigating legal frameworks. It bridges the divide between solemn judicial precision and empathetic, consumer-grade digital guidance.

### Design Movement
The interface operates on a **Modern Editorial Civic-Tech** philosophy:
- **Calibrated Authority:** Balances institutional gravitas with contemporary digital hygiene, steering clear of archaic bureaucratic clutter and frivolous consumer trends.
- **Cognitive Clarity:** Uses crisp structural delineation, structured typography pairings (authoritative serif for codified statutes versus warm grotesque sans-serif for AI synthesis), and restrained micro-interactions to foster trust during high-stakes legal inquiries.
- **Dignified Restraint:** Employs generous white space, structured borders, and refined saffron highlights to evoke Indian civic resonance without lapsing into ceremonial ornament.

## Colors

The palette is engineered to communicate constitutional solemnity, action-oriented clarity, and approachable civic assistance.

### Functional Roles
- **Primary Navy (`#142B4A`):** Anchors visual hierarchy, header surfaces, heavy typography, and systemic authority. Evokes constitutional law, judicial dignity, and institutional permanence.
- **Action Teal (`#0F766E`):** Governs primary workflows, interactive focus states, verified badges, and actionable guidance routes. Provides an affirmative, reassuring counterweight to judicial navy.
- **Saffron Highlight (`#E9A23B`):** Reserved for statutory citations, alert warnings, active navigation indicators, and contextual notes. Adds localized civic distinction with high contrast.
- **Canvas Base (`#F7F9FC`):** A warm, low-glare neutral surface that prevents eye fatigue across dense legal briefings and multipage document intake flows.
- **Card Surface (`#FFFFFF`):** High-clarity white for active consultation cards, conversational message containers, and data panels.
- **Border & Rule (`#E5EAF0`):** Subtle structural divider that defines bounding frames without creating visual noise or heavy borders.
- **Text Tiers:**
  - **Dominant (`#0F1E33`):** High-density ink for headers and key findings.
  - **Secondary (`#475569`):** Neutral slate for interpretive plain-language explanations.
  - **Muted (`#64748B`):** Peripheral metadata, timestamp indicators, and statutory index numbers.

## Typography

The type system implements a bifurcated typographic strategy designed to cleanly delineate legal reality from algorithmic guidance:

- **Structural UI & Guidance (Inter & Plus Jakarta Sans):** Handles core navigation, AI conversational plain-text summaries, operational metrics, and form workflows. Plus Jakarta Sans brings open counters and approachable authority to titles, while Inter handles body text legibility across varied device viewports.
- **Statutory Direct Quotes (`Source Serif 4`):** Verbatim clauses from the Bharatiya Nyaya Sanhita, Constitution of India, and High Court precedents are exclusively rendered in Source Serif 4. This establishes instant visual boundaries between legal text and plain-English AI explanations.
- **Legal Citations & Reference Codes (`JetBrains Mono`):** Section numbers, case law citations, and statutory references (e.g., `BNS § 302(1)`, `AIR 1973 SC 1461`) leverage tabular monospaced sizing for precise scannability.

## Layout & Spacing

The spatial engine strictly implements an **8px base grid** designed to support both dense reference panels and conversational interfaces.

### Grid Dynamics
- **Desktop (1024px+):** 12-column layout with 24px gutters (`1.5rem`) and 40px outer safe margins (`2.5rem`). Content max-width is constrained to `1280px` for dense dashboard modes and `840px` for focused conversational case analysis to preserve reading speed.
- **Tablet (768px - 1023px):** 8-column layout with 16px gutters (`1rem`) and 24px margins (`1.5rem`). Collapses secondary statutory panels into slide-over sheets.
- **Mobile (< 768px):** 4-column fluid layout with 16px gutters and 16px margins (`1rem`). Side-by-side comparative views reflow to vertical stacked tabs.

### Spatial Rhythm
- Apply `space-xs` (4px) and `space-sm` (8px) for tightly coupled label-icon pairs, badge padding, and chip clusters.
- Apply `space-md` (16px) for interior card content stacking and standard form control rhythm.
- Apply `space-lg` (24px) for card exterior margins and section separations within panels.
- Apply `space-xl` (32px) and `space-2xl` (48px) exclusively for page-level structural headers and major civic category breaks.

## Elevation & Depth

Visual hierarchy relies on crisp surfaces, low-contrast structural outlines, and restrained ambient shadows rather than dramatic skeuomorphic depth.

### Depth Archetype
- **Surface Tier 0 (Canvas Base):** Ground layer tinted with `#F7F9FC`. Completely flat without shadows.
- **Surface Tier 1 (Cards, Modals, Panels):** Pure white (`#FFFFFF`) with a 1px boundary stroke (`#E5EAF0`) and an ambient tinted drop shadow: `0 1px 3px rgba(20, 43, 74, 0.04), 0 4px 12px rgba(20, 43, 74, 0.03)`.
- **Surface Tier 2 (Floating Assist Bars, Flyouts, Popovers):** Pure white (`#FFFFFF`) framed with `#E5EAF0` and elevated via `0 8px 24px rgba(20, 43, 74, 0.08)`.
- **Interactive State Elevation:** Interactive cards do not jump or float on hover; instead, they shift their border from `#E5EAF0` to Action Teal (`#0F766E`) while subtly shifting ambient shadow opacity to convey responsive feedback.

## Shapes

The design uses a **Level 2 (Rounded)** shape system, pairing architectural order with consumer usability:

- **Form Fields & Buttons:** `0.5rem` (8px) for input fields, primary action buttons, and dropdown triggers to maintain visual stability.
- **Content Cards & Modular Units:** `0.75rem` to `1rem` (12px to 16px) radius, creating comfortable visual framing for dense advisory panels.
- **Interactive Tags & Badges:** `0.375rem` (6px) for statutory references; pill-shaped (`9999px`) exclusively for dynamic status markers and audio dictation widgets.

## Components

### Buttons
- **Primary Action:** Solid Action Teal (`#0F766E`) with pure white text, 8px border-radius, font weight 600. Focus ring: 2px offset Teal outline. Hover: darken by 6% (`#0D655E`).
- **Secondary (Institutional):** Navy outline (`#142B4A`, 1.5px stroke) on transparent background, navy typography.
- **Subtle / Ghost:** Slate neutral (`#475569`) with no default border; reveals a `#F1F5F9` background on hover.

### Statutory Blockquote
- Designed specifically for legal extracts. Features an ivory/tinted left accent border in Saffron (`#E9A23B`, 4px wide), background surface in warm `#FDFBF7`, padding of 16px, and typography set in `Source Serif 4` at 15px with italic posture. Must include an integrated bottom row displaying statutory title and year in `JetBrains Mono`.

### Citation Chips & Source Attributions
- Compact pill or 6px-rounded modules consisting of a light neutral background (`#F1F5F9`), bordered by `#E2E8F0`. 
- Incorporates an icon indicating the source type (e.g., Supreme Court seal, Parliament act icon, legal gazette marker) followed by the legal identifier in 11px semi-bold JetBrains Mono. Hovering opens an instant citation tooltip detailing validity and date.

### AI Explanation Cards
- White surface bounded by `#E5EAF0`, accented with an Action Teal top rule (2px).
- Internal layout cleanly splits into two vertical layers:
  1. Plain-language synthesis in `Inter` (14px/22px).
  2. Expandable drawer at bottom featuring verbatim statutory provisions, legal precedents, and source links.

### Input Fields & Legal Prompt Input
- Input containers feature 8px radius, `#FFFFFF` background, and `#E5EAF0` 1.5px borders. Placeholder text in `#94A3B8`.
- Focus state switches border to `#0F766E` with an ambient glow (`box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.12)`).
- Dedicated prompt containers integrate native voice input toggles (supporting multi-lingual Indian regional languages) and quick-action chips for common legal categories.

### Persistent Legal Disclaimer Banner
- Fixed or dockable base container styled in subtle neutral surface (`#F8FAFC`) with a crisp top border (`#E2E8F0`).
- Displays an amber warning glyph alongside compact 12px Inter typography clearly stating: *"NyayaGuide provides legal information and literacy assistance, not formal legal counsel. Consult an advocate enrolled with the Bar Council of India for representation."*