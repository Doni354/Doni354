# AGENTS.md — Doni354 Portfolio Design System & Engineering Rules

## 1. Visual Identity & Archetype
**Archetype:** Hybrid **Swiss CAD Precision Engineering** (ArtCraft) × **Kinetic Editorial Monograph** (Victoria Mitsu) for **Aidil Fitrah Romadhoni (Doni354)** — Full-Stack Web Developer & IoT Telemetry Engineer (FIKSI 2024 National Gold Medalist, Telkom University Surabaya).

### Strict Anti-Slop Rules (NON-NEGOTIABLE)
- **Strict `0px` border-radius everywhere** (buttons, badges, cards, inputs, modals, image frames). No rounded pill/bento bloat.
- **Zero drop shadows** (`box-shadow: none`). Separate structure exclusively with crisp `1px` architectural hairlines.
- **Zero generic AI gradients** (no purple/indigo/cyan mesh blobs or glowing glassmorphism cards).
- **Alternating high-contrast section surfaces** so the page reads like an engineered monograph, never a monotonous dark/light wall.
- **Typography as architecture:** Giant tight-tracked display headlines (`-0.045em`, line-height `0.86–0.95`), intentional solid + hollow `-webkit-text-stroke` contrast, sideways rotated section labels, and disciplined monospace metadata (`01 / ...`, coordinates, timestamps).

## 2. Color & Surface Tokens
- **Graphite (Hero, Archive, Stack):**
  - `--surface-graphite`: `#0e1013`
  - `--surface-graphite-raised`: `#14171c`
  - `--surface-graphite-sunken`: `#08090b`
  - `--ink-light`: `#f2f1ee`
  - `--ink-light-muted`: `rgba(242, 241, 238, 0.62)`
  - `--line-dark`: `rgba(242, 241, 238, 0.14)`
  - `--line-dark-strong`: `rgba(242, 241, 238, 0.28)`
- **Editorial Paper (About & Capabilities):**
  - `--surface-paper`: `#f4f1e8`
  - `--surface-paper-raised`: `#eae6da`
  - `--ink-dark`: `#0e1013`
  - `--ink-dark-muted`: `rgba(14, 16, 19, 0.64)`
  - `--line-light`: `rgba(14, 16, 19, 0.16)`
  - `--line-light-strong`: `rgba(14, 16, 19, 0.34)`
- **Deep Obsidian (Sticky Featured Builds & Awards):**
  - `--surface-obsidian`: `#07090b`
- **Signature Accents (Used Surgically):**
  - `--accent-signal`: `#00e5a0` (Electric Mint — IoT telemetry signal, active ruler indicator, Contact Finale surface)
  - `--accent-cad`: `#2d81ff` (CAD Electric Blue — precision active states, links, technical markers)
  - `--accent-gold`: `#f5b841` (FIKSI 2024 National Gold distinction)

## 3. Typography System (`next/font/google`)
- **Display (`--font-display`):** `Archivo` (700–900), uppercase/tight-tracked (`-0.04em` to `-0.055em`), tight leading (`0.86–0.98`).
- **Editorial Accent (`--font-serif`):** `Instrument Serif` (400 italic) used sparingly for human contrast inside headlines.
- **Body (`--font-sans`):** `Inter` (400–600), comfortable measure (`58–65ch`).
- **Technical / Metadata (`--font-mono`):** `JetBrains Mono` (400–600), uppercase tracked (`0.08em–0.14em`), tabular numbers (`font-variant-numeric: tabular-nums`) for ruler `%`, clocks, and index numbers.

## 4. Motion Choreography & 60fps Performance Budget
- **Smooth Scroll:** `lenis` synchronized with GSAP `ScrollTrigger.update` and `gsap.ticker`.
- **Standard Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out). Never bouncy cartoon springs.
- **GPU-Only Properties:** Animate only `transform` and `opacity` (and HTML5 `<canvas>` off-main-layout rendering).
- **Canvas Performance:** `TelemetryCanvas` must respect `devicePixelRatio` (capped at 2), pause via `IntersectionObserver` when offscreen, and render a crisp static CAD diagram under `prefers-reduced-motion: reduce`.
- **Accessibility:** Honor `prefers-reduced-motion: reduce`, maintain WCAG AA contrast on all 4 surfaces, full keyboard navigation for case study drawer and project filters.

## 5. Layout Architecture
- **Fixed Top Utility Bar:** `48px` height, full-bleed `1px` bottom border, vertical cell dividers, inverted active/CTA blocks.
- **Fixed Right-Edge CAD Drafting Ruler (Desktop `>= 1024px`):** `56px` rail with tick marks, live scroll percentage (`000%–100%`), signal indicator line, and clickable section jumps. Main content reserves `lg:pr-[56px]`.
- **Sticky Section Index Bars:** `sticky top-[48px]`, translucent backdrop blur, `1px` top/bottom hairlines (`01 / ABOUT`, `02 / FEATURED BUILDS`, `03 / ARCHIVE`, `04 / JOURNEY & AWARDS`, `05 / STACK`, `06 / CONTACT`).

