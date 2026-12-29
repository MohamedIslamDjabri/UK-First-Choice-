---
name: "UK's First Choice Property Solutions — Design System"
description: "Editorial British trades and architectural roofing design system built around deep navy, bright orange, crisp white, and cool slate neutrals."
---

## Overview

A refined, trustworthy, editorial web design system for **UK’s First Choice Property Solutions**, a Cardiff-based roofing and property-services company serving homeowners, landlords, and property owners across South Wales. The visual language pairs authoritative deep navy (`#092653`) with strategic bright orange (`#F58220`) calls to action, generous whitespace, architectural photography, and restrained structural geometry—deliberately avoiding generic SaaS templates, rounded pill clutter, glassmorphism, and decorative gradients.

## Colors

The palette is anchored by the official company logo: **Deep Navy** establishes reliability and craftsmanship, **Bright Orange** highlights primary quotation actions and key interactive touchpoints, **White** and **Light Background** keep content airy and legible, and **Dark Grey** supports clear editorial reading.

```yaml
colors:
  deep-navy: "#092653"
  bright-orange: "#F58220"
  pure-white: "#FFFFFF"
  dark-grey: "#555555"
  success: "#1B6E3A"
  on-success: "#FFFFFF"
  warning: "#964900"
  on-warning: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#092653"
    on-primary: "#FFFFFF"
    primary-container: "#EDF0FF"
    on-primary-container: "#092653"
    secondary: "#F58220"
    on-secondary: "#092653"
    secondary-container: "#FFEDE4"
    on-secondary-container: "#311300"
    accent-text: "#A84E00"
    background: "#F5F6F8"
    on-background: "#1B1C1C"
    surface: "#F5F6F8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F2F5"
    surface-container: "#E8EBEF"
    surface-container-high: "#DDE1E7"
    on-surface: "#092653"
    on-surface-variant: "#555555"
    outline: "#6E717A"
    outline-variant: "#D0D4DC"
```

## Typography

A modern, authoritative sans-serif pairing: **Alatsi** brings architectural poise to display and section headings without needing heavy weights or uppercase shouting, while **Instrument Sans** delivers crisp legibility for editorial copy, service specifications, and forms. **Source Code Pro** is reserved for postcodes, telephone numbers, and reference identifiers where tabular clarity helps.

```yaml
typography:
  display-lg:
    fontFamily: "Alatsi"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alatsi"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alatsi"
    fontSize: 38px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Alatsi"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Alatsi"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.6px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop layouts use a centred **12-column editorial grid** (`max-w-7xl`, 1280px max width) with generous 24px–32px gutters and deliberate vertical rhythm (`64px`–`96px` section spacing). Mobile layouts collapse cleanly to a single column with `16px`–`20px` horizontal margins, ensuring zero horizontal overflow and comfortable thumb-friendly tap targets.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is communicated primarily through crisp tonal separation between Pure White (`#FFFFFF`), Light Background (`#F5F6F8`), and Deep Navy (`#092653`) bands, paired with subtle `1px` `outline-variant` borders. Shadows are restrained to very light, diffused ambient elevation (`0 4px 20px rgba(9, 38, 83, 0.06)`) on sticky headers, dropdown menus, and interactive form containers—never heavy drop shadows or glowing effects.

## Shapes

Architectural precision calls for crisp, understated corner radii rather than overly round pill shapes. Buttons, inputs, and structured content frames use `4px` (`sm`) or `6px` (`DEFAULT`), while photographic frames and featured panels use `8px` (`md`).

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp, purposeful, and restrained. Links, buttons, and accordion panels respond quickly without bouncy overshoot or distracting decorative loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Straightforward, reassuring, and grounded in British English ("workmanship", "enquiries", "quotations", "guttering", "surrounding areas"). Avoids hype, superlatives, and invented claims.
- **Capitalisation:** Sentence case for body copy, form labels, and descriptions; clean Title Case for navigation items and page headings. Avoid unnecessary all-caps blocks except for small introductory section eyebrows.
- **Do's and Don'ts:**
  - **Do** preserve the official logo image (`uploads/modern-property-solutions-logo-b04ffa.png`) at its natural aspect ratio in header and footer.
  - **Do** vary section layouts (split editorial, full-bleed hero, asymmetric portfolio grid, structured step lists, clean forms).
  - **Don't** invent company history, years of experience, accreditations, insurance status, guarantees, or verified customer reviews.
  - **Don't** use generic SaaS card grids, glassmorphism, `backdrop-blur`, glowing effects, or excessive pill buttons.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
