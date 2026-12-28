---
name: "AD CARS Studio Design System"
description: "High-contrast automotive detailing, ceramic coating, and PPF studio design system combining crisp studio whites, warm stone surfaces, deep obsidian bays, and ember orange accents."
---

## Overview

AD CARS is a premier automotive protection, ceramic coating, paint protection film (PPF), and window tint studio in Al-Ahsa, Saudi Arabia. The design system translates the precision of a dust-controlled detailing bay onto the screen: crisp studio whites and warm stone surfaces alternate with deep obsidian dark bands, punctuated by high-energy ember orange accents.

- **Brand Personality:** Precision-engineered, authoritative, meticulous, and understatedly luxurious.
- **Target Audience:** Performance, luxury, and daily-driver vehicle owners in Al-Ahsa who notice every panel and demand factory-grade paint preservation.
- **Design Style:** High-Contrast Editorial Studio — generous negative space, razor-sharp typographic hierarchy, pill-shaped interactive controls, and alternating light/dark architectural bands.

## Colors

The palette pairs pure studio white and warm stone (`#F4F3F1`) with deep obsidian carbon (`#111214`) and signature ember orange (`#FF5A1F`).

- **Primary & Ember:** `#C83C09` provides WCAG AA contrast with white text for primary interactive buttons, while `#FF5A1F` delivers the unmistakable ember glow for studio highlights, stat suffixes, and active indicators.
- **Surfaces:** Alternates cleanly between `surface` (`#FFFFFF`), `surface-container` (`#F4F3F1`), and `obsidian` (`#111214` / `#18191C`) for hero, process, and footer bands.
- **Neutrals:** Slate charcoal (`#5B6068`) for body copy on light surfaces and soft silver (`#A1A6AE`) on obsidian surfaces.

```yaml
colors:
  primary: "#C83C09"
  on-primary: "#FFFFFF"
  ember: "#FF5A1F"
  on-ember: "#111214"
  surface: "#FFFFFF"
  on-surface: "#111214"
  surface-container: "#F4F3F1"
  on-surface-container: "#111214"
  surface-container-high: "#E8E6E1"
  on-surface-variant: "#5B6068"
  outline: "#D4D1CB"
  outline-variant: "#E6E4DF"
  obsidian: "#111214"
  on-obsidian: "#FFFFFF"
  obsidian-elevated: "#1A1C20"
  on-obsidian-elevated: "#F4F3F1"
  obsidian-muted: "#A1A6AE"
  obsidian-outline: "#2A2D33"
  success: "#16A34A"
  on-success: "#272727"
  warning: "#D97706"
  on-warning: "#2A2A2A"
  error: "#DC2626"
  on-error: "#FFFFFF"
```

## Typography

**Inter Tight** drives both display headlines and functional UI copy with tight tracking on large headings and crisp legibility at small sizes. **JetBrains Mono** is used for technical studio eyebrows (`01 / WHY AD CARS`), film thickness specs (`6 MIL`, `9H`), and numeric telemetry.

```yaml
typography:
  display-xl:
    fontFamily: "Inter Tight"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 68px
    letterSpacing: -1.8px
  display-xl-mobile:
    fontFamily: "Inter Tight"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.8px
  display-lg:
    fontFamily: "Inter Tight"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 54px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Inter Tight"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Inter Tight"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.8px
  headline-lg-mobile:
    fontFamily: "Inter Tight"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter Tight"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "Inter Tight"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter Tight"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter Tight"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter Tight"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter Tight"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter Tight"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 1.0px
```

## Layout & Spacing

The layout uses a **1280px max-width centered container** on desktop with generous vertical section padding (`80px` to `96px`) and an **8px base spacing grid**. Mobile viewports (`390px`) collapse multi-column grids to single columns with `20px` horizontal page padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface contrast** (alternating white, warm stone, and obsidian bands) and **subtle 1px hairline borders** (`outline` on light, `obsidian-outline` on dark) rather than heavy drop shadows. Floating navigation pills and hero callout badges use subtle dark translucency with crisp 1px borders.

## Shapes

Interactive controls (buttons, nav pills, category tabs, status badges) are **fully pill-rounded (`9999px`)**, contrasting cleanly against **structured architectural cards (`20px` to `24px`)** and sharp-edged studio photography frames.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and understated. Button hover states and tab switches respond within `150ms`, while accordion expansions and gallery filters transition smoothly over `250ms` using deceleration easing.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, technical, and confident without hype. Speak like a master installer explaining paint depth and film thickness.
- **Capitalisation:** Sentence case for all headlines, navigation, and body copy; uppercase monospace for section eyebrows (`01 / WHY AD CARS`) and spec badges (`9H`, `6 MIL`).
- **Terminology:** Always use "studio", "bay", "panel", "ceramic coating", "paint protection film (PPF)", and "paint correction".
- **Action labels:** Clear verb-first phrases (`Book Your Detail`, `View Packages`, `Explore All Services`, `Send Request`).
- **Numbers & Hours:** Use `tabular-nums` for all pricing (`SAR`), warranty years, ratings (`4.8/5`), and studio hours (`Sat–Thu · 9:00–12:00 & 15:00–22:00`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
