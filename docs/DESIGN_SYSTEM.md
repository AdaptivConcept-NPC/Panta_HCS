# Panta Healthcare Solutions — Design System

**Version:** 1.0 (planning)  
**Date:** 7 December 2026  
**Sources:** `Panta.pdf` (39-page company profile), `Design_Doc.docx` (brand palette)  
**Status:** Ready for design and build planning. Items marked **Proposed** or **Confirm** require client sign-off.  
**Owner:** Panta Healthcare Solutions / web build team

---

## Contents

1. [How to use this document](#1-how-to-use-this-document)
2. [Brand foundation](#2-brand-foundation)
3. [Design tokens](#3-design-tokens)
4. [Layout patterns](#4-layout-patterns)
5. [Components](#5-components)
6. [Page templates](#6-page-templates)
7. [Accessibility](#7-accessibility)
8. [Content design and microcopy](#8-content-design-and-microcopy)
9. [React implementation guide](#9-react-implementation-guide)
10. [Governance and QA](#10-governance-and-qa)
11. [Appendix A: Source extraction map](#appendix-a-source-extraction-map)
12. [Appendix B: Asset production checklist](#appendix-b-asset-production-checklist)
13. [Appendix C: Open questions](#appendix-c-open-questions)

---

## 1. How to use this document

This is the single source of truth for how Panta Healthcare Solutions looks, sounds and behaves online. It translates the print company profile into a digital system that can be built in React.

**Rules of use**

1. Use the tokens in [Section 3](#3-design-tokens). Do not introduce new colours, fonts, spacing or radii without updating this document.
2. Build pages from the patterns in [Section 4](#4-layout-patterns) and the components in [Section 5](#5-components). Avoid one-off layouts.
3. Every page must follow the content and accessibility rules in Sections 7–8.
4. The print profile is the visual reference, not a pixel-perfect template. The web version must be more readable, faster and accessible — especially where the print palette fails contrast.
5. When the profile and this document disagree on a detail, this document wins for digital. The profile remains the authority on business facts.
6. Anything marked **Proposed** is a recommendation, not a client-approved fact. Anything marked **Confirm** is a content or asset gap.

**Source hierarchy**

| Priority | Source | Use for |
|---|---|---|
| 1 | Client-approved copy deck (to be produced from `SITE_MAP.md`) | Final website copy |
| 2 | `Panta.pdf` | Business facts, service inclusions, methodology, values, contact details |
| 3 | `DESIGN_SYSTEM.md` (this document) | Visual, interaction and accessibility decisions |
| 4 | `Design_Doc.docx` | Core brand colours only |

---

## 2. Brand foundation

### 2.1 Brand essence

| Element | Definition |
|---|---|
| **Purpose** | To help healthcare practices and providers across South Africa achieve and sustain quality healthcare. |
| **Positioning** | A South African healthcare quality partner that builds practical systems, develops people and supports improvement for the long term. |
| **Promise** | You will know where your service stands, what to address first, and how to sustain the standard after we leave. |
| **Personality** | Authoritative · Plain-spoken · Principled · Practical · Warm · Locally rooted |
| **Enemy** | The expensive mirror: a gap report that documents the problem and changes nothing. Generic templates. Compliance theatre. |
| **Audience** | Healthcare providers, practice owners, managers and healthcare groups across South Africa — including primary care, specialist, nurse-led and other health professional services. |
| **Brand pillars** | **Standards** (quality is non-negotiable) · **Partnership** (we build with you, not at you) · **Practicality** (real systems for real workflows) · **Permanence** (skills transfer, not dependency) |

**Differentiators from the profile** (p.3)

- Specialist focus on regulatory compliance and healthcare provider quality transformation.
- Practical, inspection-focused methodology — not theory, not templates; real, site-specific solutions.
- Three service tiers designed to meet practices where they are.
- Built on South African regulatory reality: Regulated Norms and Standards, NHI policy, HPCSA Ethical Rules and IPC guidelines.

### 2.2 Tagline hierarchy

| Level | Line | Use |
|---|---|---|
| **Master brand line** | *Health quality standards should be non-negotiable.* | Hero, brand campaigns, editorial pull quotes |
| **Descriptor** | Healthcare quality, compliance and training support for health services. | Metadata, footer, partner introductions |
| **Campaign line** | Preparing healthcare providers to sustain quality healthcare. | Section dividers, service campaigns |
| **Supporting line** | Turning compliance into everyday excellence. | Capability pages, presentations |
| **Proof line** | Practical systems. Lasting standards. | Short social and print applications |

Do not use more than one campaign line in the same viewport. The master brand line is a conviction, not a product claim; do not dilute it with exclamation marks or sales language.

### 2.3 Voice and tone

**We sound like:** a senior healthcare quality leader who has sat on both sides of an inspection — direct, calm, specific and generous with plain-language explanation.

**Voice principles**

1. **Say it plainly.** Prefer short declaratives. Replace jargon with the operational meaning.
2. **Lead with conviction.** State the standard, then explain why it matters.
3. **Contrast the old way.** The profile's strongest rhythm is “Not X. Y.” Use it sparingly and honestly.
4. **Use concrete practice detail.** Waiting rooms, pharmacy shelves, registers, consent forms, hand hygiene, staff rotas.
5. **Respect the reader.** Practice owners are busy, competent professionals. Do not patronise or sell fear.
6. **Never guarantee an inspection outcome.** Panta advises and implements; the regulator decides.

**Do / Don't**

| Do | Don't |
|---|---|
| “We build the system with your team.” | “We guarantee inspection success.” |
| “A clear, risk-ranked picture of where your practice stands.” | “World-class, cutting-edge compliance solutions.” |
| “Plain-language SOPs written for your workflow.” | “Robust, holistic, synergy-driven deliverables.” |
| “The standard holds after we leave.” | “We'll handle everything forever.” |
| “Request a readiness consultation.” | “Buy now.” |
| “South African regulatory reality.” | “International best practice” as a generic claim |

**Preferred vocabulary**

| Use | Avoid |
|---|---|
| practice, establishment, healthcare service provider | clinic (unless the client uses it), facility (generic) |
| inspection-ready, readiness, compliance | audit-proof, bulletproof, guaranteed |
| Regulated Norms and Standards (capitalised when naming the regulation) | “the norms” in formal copy |
| healthcare practices and providers | “GPs and Specialists” as a title case phrase |
| programme, organisation, centre, behaviour (South African English) | program, organization, center, behavior |
| practice (noun) / practise (verb) | mixing the two |
| NHI, OHSC, HPCSA, IPC, POPIA — spell out on first use | unexplained acronyms |

**Punctuation and style**

- Sentence case for headings and buttons; uppercase only for eyebrows, labels and the display face.
- Use the serial comma only where it prevents ambiguity.
- Use spaced em dashes for parenthetical breaks, as in the profile: “compliance — not a checklist — is a system.”
- Numerals for 10 and above, measurements, money and statistics; spell out one to nine in body copy.
- Dates: 7 December 2026. Phone numbers: 082 782 4413.
- Use “South Africa” on first mention, “the country” thereafter. Use “Gauteng” not “Gauteng province”.

**Claims and disclaimers**

- Substantiate “30+ years”, “three and a half decades” and any director credentials before publication. Keep evidence on file.
- Accreditation and inspection outcomes are never guaranteed. Use the standard disclaimer in the footer and on service pages:
  > Panta Healthcare Solutions provides advisory and implementation support. Inspection and accreditation outcomes remain the responsibility of the practice and the relevant authority.
- POPIA: collect only the data needed for an enquiry; explain why; store consent records; never publish patient-identifiable images without written consent.

### 2.4 Logo system

**Anatomy**

The logo is a lotus flower with a water drop above it and ripples below, paired with the serif wordmark “Panta Healthcare Solutions”.

- **Lotus** — care, growth, dignity, calm.
- **Water drop** — life, health, the precious resource at the centre of care.
- **Ripples** — reach, impact and the spread of quality standards.
- **Serif wordmark** — authority, heritage and trust; it balances the softness of the mark.

**Required files** (Confirm — request from client or vectorise from original artwork)

| Asset | Format | Use |
|---|---|---|
| Primary horizontal lockup (colour) | SVG + PNG @2x | Header, footer, documents |
| Reversed lockup (white wordmark + colour icon) | SVG + PNG @2x | Dark panels, photo overlays |
| All-white lockup | SVG + PNG @2x | Single-colour dark applications |
| All-charcoal lockup | SVG + PNG @2x | Fax, forms, low-colour print |
| Stacked lockup | SVG | Square spaces, social avatars |
| Icon only | SVG + PNG | Favicon, app icon, small spaces |
| Favicon | ICO + 512px PNG | Browser tab |
| Open Graph image | 1200×630 PNG | Social sharing |

**Clear space and minimum size**

- Clear space on all sides = the height of the lotus icon (the “x” unit). No text, image edge or other logo may enter this zone.
- Minimum width for the horizontal lockup: **140px** digital / **40mm** print.
- Minimum icon size: **24px** digital / **8mm** print.
- Never redraw, retype or re-colour the wordmark. The official logo is artwork, not a font.

**Placement**

- Header: icon + wordmark at 32–40px height, left-aligned, with the navigation to the right.
- Footer: reversed lockup on charcoal or teal-800.
- Photo overlays: only with a scrim of at least 40% charcoal, or on the calm negative space of the image.
- Do not place the logo on the gold brand colour at small sizes; use charcoal on gold or the reversed lockup on teal-700/800.

**Misuse**

- No stretching, squashing, rotating, tilting or adding drop shadows.
- No gradients, outlines, glows or extra symbols.
- No placing the icon inside another shape or circle.
- No recolouring outside the approved teal, gold, charcoal and white versions.
- No separating the icon and wordmark except for the approved icon-only asset.
- No placing on a busy photo without a scrim.
- No using the wordmark as body text.

### 2.5 Graphic language

The profile's visual identity is editorial and architectural: large colour blocks, diagonal cuts, circular photo masks, ghost typography and oversized page numbers. Translate these into repeatable web motifs — not decoration on every section.

| Motif | Description | Web use | Rules |
|---|---|---|---|
| **Gold square marker** | A small solid gold square before a section heading | Eyebrow / heading lockup | 12–16px; aligned to the cap height; never used as a bullet for body text |
| **Two-tone heading** | First words in charcoal, key word in `gold.700` | Section headings | One accent word or phrase only; never colour a whole sentence; use gold-700 on white for smaller text |
| **Gold label bar** | Solid gold rectangle with a charcoal label | Tier, phase, module and pillar labels | Rectangular, no radius; label uppercase or title case; 8px vertical padding |
| **Ghost spine label** | Vertical word set in large translucent type along the left edge | Section identity | 10–14vw; 8–12% opacity; `aria-hidden`; hide below 1024px; never the only section label |
| **Oversized numeral** | Large translucent page or section number in a corner | Section numbering, process steps | 18–28vw; 4–8% opacity; `aria-hidden`; keep clear of body text |
| **Hairline crosshair** | 1px lines, plus signs and right angles | Section corners, dividers | 1px; 24–64px long; 30–60% opacity; decorative only |
| **Diagonal band** | Teal and/or gold angled strips at a section edge | Section transitions, hero frames | 8–16px thick; 4–8° angle; do not cut through body text; simplify on mobile |
| **Colour panel** | Full-bleed teal, gold, charcoal or ash panel behind content | Editorial sections, quotes, CTAs | One dominant panel per viewport; charcoal text on teal/gold; white text only on teal-700+ |
| **Circle crop** | Photo masked to a circle | Portraits, detail shots, hero montage | 1:1; white ring 4–8px optional; never crop faces at the edge |
| **Full-bleed photo** | Edge-to-edge documentary image | Hero, section dividers | Text overlay only with a scrim; keep the focal point in the safe area |
| **Teal dot** | Small solid teal circle | Risk domain labels, list markers | 8–10px; pair with a text label; never the only indicator |
| **Numbered circle** | Gold circle with a charcoal number | Values, reasons, steps | 40–56px; numbers 1–9; use text labels alongside |

**Composition rules**

- Maximum two brand colours per section, plus neutrals. Teal + gold is the signature pairing; use it at full strength once per page, not everywhere.
- Let one element dominate: a photo, a headline, a colour panel or a number. Do not let all four compete.
- Keep 60–70% of the viewport calm (white, ash or a single photo). The brand feels premium because it is restrained.
- Diagonals should feel architectural, not playful. Keep angles consistent within a page (choose 4° or 8°, not both).
- Never place body copy over a photo without a scrim that meets contrast requirements.
- Do not use the ghost label or oversized numeral as the accessible section heading. They are decoration; the real heading must be semantic HTML.

---

## 3. Design tokens

### 3.1 Colour

The brand palette from `Design_Doc.docx` is white, teal `#2FBACB` and gold `#CC9933`. The print profile adds charcoal text, an ash-grey panel (`#CCCCCC`) and photography. The web system expands these into accessible tints and shades.

#### Core palette

| Token | Hex | RGB | Role | Contrast notes |
|---|---|---|---|---|
| `teal.50` | `#EDFAFC` | 237 250 252 | Subtle teal tint | Backgrounds |
| `teal.100` | `#D6F3F7` | 214 243 247 | Tinted panels | Backgrounds |
| `teal.500` | `#2FBACB` | 47 186 203 | **Primary brand teal** | 2.33:1 on white — surface only |
| `teal.600` | `#1E9EAD` | 30 158 173 | Hover, borders | 3.21:1 on white — large UI only |
| `teal.700` | `#0E7C8A` | 14 124 138 | Accessible teal text, buttons | 4.92:1 on white — AA |
| `teal.800` | `#0A5F6A` | 10 95 106 | Dark panels, pressed states | 7.35:1 on white — AAA |
| `gold.50` | `#FAF4E8` | 250 244 232 | Subtle gold tint | Backgrounds |
| `gold.100` | `#F2E3C4` | 242 227 196 | Tinted panels | Backgrounds |
| `gold.400` | `#DDB05A` | 221 176 90 | Hover highlight | Decorative |
| `gold.500` | `#CC9933` | 204 153 51 | **Primary brand gold / CTA** | 6.16:1 with charcoal — AA |
| `gold.600` | `#B08227` | 176 130 39 | Hover | 4.57:1 with charcoal — AA |
| `gold.700` | `#8A6419` | 138 100 25 | Accessible gold text | 5.36:1 on white — AA |

#### Neutrals

| Token | Hex | Role |
|---|---|---|
| `neutral.0` | `#FFFFFF` | Page background, reversed text |
| `neutral.50` | `#F7F7F5` | Warm paper background |
| `neutral.100` | `#F1F1EF` | Subtle section background |
| `neutral.200` | `#E4E4E2` | Borders, dividers |
| `neutral.300` | `#CCCCCC` | **Ash panel** — exact print panel grey |
| `neutral.400` | `#A8ACAD` | Disabled text, decorative lines |
| `neutral.500` | `#7A7F81` | Decorative lines and disabled states only; use `neutral.600` for text |
| `neutral.600` | `#5A5F61` | Secondary text |
| `neutral.700` | `#3F4548` | Body text — 9.74:1 on white |
| `neutral.800` | `#2C3032` | Strong secondary surfaces |
| `neutral.900` | `#1F2326` | Headings, primary text — 15.83:1 on white |

#### Semantic colours

| Token | Hex | Background tint | Use |
|---|---|---|---|
| `success.600` | `#2E7D4F` | `#E3F3E9` | On track, resolved, success |
| `warning.600` | `#A86500` | `#FFF1D6` | At risk, attention |
| `danger.600` | `#B3261E` | `#FBE6E4` | Critical, error, off track |
| `info.600` | `#0E7C8A` | `#D6F3F7` | Informational messages |

#### Scrims and overlays

| Token | Value | Use |
|---|---|---|
| `scrim.charcoal` | `rgba(31, 35, 38, 0.55)` | Text over photos |
| `scrim.teal` | `rgba(14, 124, 138, 0.82)` | Teal photo treatment |
| `scrim.gold` | `rgba(204, 153, 51, 0.88)` | Gold photo treatment |
| `scrim.white` | `rgba(255, 255, 255, 0.88)` | Light photo treatment |

#### Accessible colour pairings

Use this table as the contract for text and backgrounds.

| Foreground | Background | Ratio | Verdict |
|---|---|---|---|
| `neutral.900` `#1F2326` | `teal.500` `#2FBACB` | 6.79:1 | ✅ AA all text |
| `neutral.900` `#1F2326` | `gold.500` `#CC9933` | 6.16:1 | ✅ AA all text |
| `neutral.900` `#1F2326` | `neutral.300` `#CCCCCC` | 9.86:1 | ✅ AAA |
| `neutral.700` `#3F4548` | `neutral.0` `#FFFFFF` | 9.74:1 | ✅ AAA |
| `neutral.700` `#3F4548` | `neutral.50` `#F7F7F5` | 9.08:1 | ✅ AAA |
| `teal.700` `#0E7C8A` | `neutral.0` `#FFFFFF` | 4.92:1 | ✅ AA |
| `gold.700` `#8A6419` | `neutral.0` `#FFFFFF` | 5.36:1 | ✅ AA |
| `neutral.0` `#FFFFFF` | `teal.700` `#0E7C8A` | 4.92:1 | ✅ AA |
| `neutral.0` `#FFFFFF` | `teal.800` `#0A5F6A` | 7.35:1 | ✅ AAA |
| `neutral.0` `#FFFFFF` | `gold.700` `#8A6419` | 5.36:1 | ✅ AA |
| `neutral.0` `#FFFFFF` | `teal.500` `#2FBACB` | 2.33:1 | ❌ Fails — avoid for text |
| `neutral.0` `#FFFFFF` | `gold.500` `#CC9933` | 2.57:1 | ❌ Fails — avoid for text |
| `gold.500` `#CC9933` | `neutral.0` `#FFFFFF` | 2.57:1 | ❌ Fails — decorative only; use `gold.700` for text |

**Rules**

1. Teal and gold are **surface** colours. Body copy on them is `neutral.900`, not white.
2. White body text is only allowed on `teal.700`, `teal.800`, `gold.700`, `neutral.800` or `neutral.900`, or over a photo scrim that meets contrast.
3. Gold text on white must use `gold.700`. `gold.500` is a decorative accent only — it fails contrast at every text size.
4. Never use colour alone to convey meaning. Risk ratings pair a colour with a label and icon.
5. Focus rings: `gold.500` on dark surfaces, `teal.700` on light surfaces. Use a 3px ring with a 2px offset.

### 3.2 Typography

The profile uses three typographic voices plus a serif wordmark:

- **Display / campaign:** a bold condensed sans, all caps — closest Google Font: **Oswald** (600/700).
- **Section headings:** a geometric grotesque, heavy — closest Google Font: **Montserrat** (700/800/900).
- **Body / UI:** a humanist sans — closest Google Font: **Open Sans** (400/600/700).
- **Wordmark:** a high-contrast serif — closest Google Font: **Playfair Display** (logo artwork only, not a web font).

> **Important:** do not set the logo in Playfair Display. Use the official SVG. Playfair is only a reference for brand collateral or when the logo cannot be supplied.

#### Type scale

| Token | Family | Weight | Size (desktop) | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| `display.xl` | Oswald | 700 | `clamp(3rem, 7vw, 7rem)` | 0.92 | 0.01em | Hero, full-bleed section dividers |
| `display.lg` | Oswald | 600 | `clamp(2.5rem, 5vw, 4.5rem)` | 0.98 | 0.01em | Campaign bands, CTA headlines |
| `h1` | Montserrat | 800 | `clamp(2.5rem, 4.5vw, 4rem)` | 1.02 | -0.02em | Page titles |
| `h2` | Montserrat | 800 | `clamp(2rem, 3.5vw, 3rem)` | 1.08 | -0.02em | Section headings |
| `h3` | Montserrat | 700 | `clamp(1.5rem, 2.2vw, 2rem)` | 1.15 | -0.01em | Card and block titles |
| `h4` | Montserrat | 700 | `1.25rem` | 1.3 | 0 | Minor headings |
| `eyebrow` | Open Sans | 700 | `0.75rem` | 1.2 | 0.16em | Uppercase labels, category |
| `lead` | Open Sans | 400 | `clamp(1.125rem, 1.6vw, 1.375rem)` | 1.6 | 0 | Page and section introductions |
| `body` | Open Sans | 400 | `1.0625rem` (17px) | 1.7 | 0 | Paragraphs |
| `body.sm` | Open Sans | 400 | `0.875rem` | 1.6 | 0 | Captions, metadata, legal |
| `quote` | Open Sans | 400 italic | `clamp(1.375rem, 2.5vw, 2rem)` | 1.35 | 0 | Pull quotes |
| `stat` | Montserrat | 800 | `clamp(2.5rem, 4vw, 4rem)` | 1 | -0.03em | Statistics |
| `button` | Open Sans | 700 | `0.875rem` | 1 | 0.08em | Buttons, uppercase |
| `nav` | Open Sans | 600 | `0.9375rem` | 1.2 | 0.02em | Navigation |
| `legal` | Open Sans | 400 | `0.8125rem` | 1.6 | 0 | Legal and footer fine print |

#### Responsive behaviour

- Mobile H1: 36–40px. Mobile H2: 30–34px. Mobile display: 40–52px.
- Body remains at least 16px on mobile; never shrink body copy below 16px.
- Line length: body 60–70 characters; lead 45–60; headings max 18 words (or 3 lines).
- Avoid all-caps for anything longer than 6 words. The display face is for short, high-impact lines only.

#### Font loading

```ts
// app/fonts.ts (Next.js)
import { Open_Sans, Oswald, Montserrat } from "next/font/google";

export const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-open-sans",
  display: "swap",
});

export const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});
```

- Preload only `Open Sans 400` and `Oswald 700`; let the rest swap.
- Subset to Latin. Do not load Cyrillic, Greek or Vietnamese.
- Fallback stacks:
  - Display: `var(--font-oswald), "Arial Narrow", "Helvetica Neue Condensed", sans-serif`
  - Heading: `var(--font-montserrat), "Helvetica Neue", Arial, sans-serif`
  - Body: `var(--font-open-sans), "Segoe UI", Roboto, Arial, sans-serif`
- Avoid faux bold and faux italic. If a weight is unavailable, use the nearest loaded weight.

#### Heading composition

- Section headings use sentence case and the two-tone pattern: charcoal + one `gold.700` word.
- Example: `Our <span class="text-gold-text">Services</span>` renders as “Our Services”.
- On teal or gold panels: charcoal only. Emphasise with weight or an underline, not a second colour — neither white nor gold passes contrast on those surfaces.
- On charcoal or `teal.800`: white + `gold.400`, headings 24px and larger only.
- Keep the accent to one word or short phrase. Do not highlight entire clauses.
- Headings may include a lead-in eyebrow above and a short lead paragraph below. Do not stack more than three text elements before body copy.

### 3.3 Spacing

Base unit: **4px**. Use the scale; do not invent values.

| Token | Value | Typical use |
|---|---|---|
| `space.0` | 0 | Reset |
| `space.1` | 4px | Icon gaps, fine adjustments |
| `space.2` | 8px | Inline gaps, label padding |
| `space.3` | 12px | Tight stacks |
| `space.4` | 16px | Default gap, card padding (mobile) |
| `space.5` | 20px | Form gaps |
| `space.6` | 24px | Card padding, paragraph gaps |
| `space.8` | 32px | Grid gaps, block padding |
| `space.10` | 40px | Section inner spacing |
| `space.12` | 48px | Component separation |
| `space.16` | 64px | Section padding (mobile/tablet) |
| `space.20` | 80px | Large block spacing |
| `space.24` | 96px | Section padding (desktop) |
| `space.32` | 128px | Hero / feature spacing |
| `space.40` | 160px | Maximum editorial spacing |

**Section rhythm**

- `--section-y`: `clamp(4rem, 8vw, 8rem)` — default vertical padding.
- `--section-y-sm`: `clamp(3rem, 6vw, 5rem)` — compact sections.
- `--section-y-lg`: `clamp(5rem, 10vw, 10rem)` — hero and campaign bands.
- Adjacent sections should share a boundary, not double-pad. Use a single section's bottom padding plus the next section's top padding only when the background changes.
- Heading → lead: 16px. Lead → body: 24px. Body → CTA: 32px. Eyebrow → heading: 12px.

### 3.4 Grid and breakpoints

| Breakpoint | Min width | Columns | Gutter | Page margin | Container |
|---|---|---|---|---|---|
| `xs` | 0 | 4 | 16px | 20px | 100% |
| `sm` | 480px | 4 | 20px | 24px | 100% |
| `md` | 768px | 8 | 24px | 32px | 100% |
| `lg` | 1024px | 12 | 24px | 40px | 100% |
| `xl` | 1280px | 12 | 24px | 48px | 1240px |
| `2xl` | 1536px | 12 | 32px | 64px | 1320px |

**Container tokens**

- `--container`: `77.5rem` (1240px)
- `--container-wide`: `90rem` (1440px)
- `--container-narrow`: `47.5rem` (760px) — legal and article prose
- `--gutter`: `clamp(1.25rem, 4vw, 4rem)`

**Column recipes**

| Layout | Desktop span | Mobile |
|---|---|---|
| Editorial split (heading rail / content) | 4 / 8 | Stack |
| Even split | 6 / 6 | Stack |
| Media + copy | 7 / 5 or 5 / 7 | Stack, media first unless copy is the priority |
| Card grid (3-up) | 4 / 4 / 4 | 1-up, 2-up at `sm` if cards are short |
| Card grid (4-up) | 3 / 3 / 3 / 3 | 1-up, 2-up at `md` |
| Feature + sidebar | 8 / 4 | Stack |
| Quote panel | 5 / 7 | Stack |

Use CSS Grid, not flex percentage math. Align text to the grid, not to the viewport edge.

### 3.5 Radius, borders and elevation

| Token | Value | Use |
|---|---|---|
| `radius.none` | 0 | Default for panels, buttons, inputs, tables |
| `radius.sm` | 2px | Buttons, inputs, chips |
| `radius.md` | 8px | Photo cards, media frames |
| `radius.full` | 9999px | Circles, avatars, status dots |

**Borders**

- Default: `1px solid neutral.200`.
- Emphasis: `2px solid gold.500`.
- Card top bar: `4px solid gold.500`.
- Hairline decor: `1px solid currentColor` at 30–60% opacity.
- Avoid thick borders on all sides; the brand uses one strong edge or a top bar.

**Elevation**

| Token | Value | Use |
|---|---|---|
| `shadow.none` | none | Default |
| `shadow.soft` | `0 8px 24px rgba(31,35,38,0.08)` | Floating cards, menus |
| `shadow.lifted` | `0 16px 40px rgba(31,35,38,0.12)` | Modals, active cards |
| `shadow.photo` | `0 24px 60px rgba(31,35,38,0.18)` | Circular hero images |

The brand is flat and editorial. Shadows should be rare. If a card needs a shadow to be understood, the layout is unclear.

### 3.6 Motion

| Token | Value | Use |
|---|---|---|
| `duration.fast` | 150ms | Hover, focus, colour changes |
| `duration.base` | 250ms | Accordions, tabs, menus |
| `duration.slow` | 400ms | Section reveals |
| `duration.hero` | 600ms | Hero entrance |
| `ease.out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances, reveals |
| `ease.in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | State changes |
| `stagger` | 60–80ms | Card and list reveals |

**Allowed patterns**

- Fade-up: opacity 0→1 and translateY(16px→0) on first scroll into view.
- Stagger: 60ms per item, maximum 6 items.
- Hover lift: translateY(-2px) and border colour change; 200ms.
- Image zoom: scale(1.03) inside an overflow-hidden frame; 400ms.
- Accordion: height and opacity; 250ms.
- Mobile drawer: slide from the right; 250ms; focus trapped.
- Sticky header: background and shadow transition; 200ms.

**Avoid**

- Parallax, scroll-jacking, auto-rotating carousels, infinite marquees.
- Motion that delays reading or hides content until animation completes.
- More than one competing animation in a viewport.
- Animation on page load for body copy. Reveal only on scroll, once.

**Reduced motion**

Wrap all motion in `@media (prefers-reduced-motion: no-preference)` or use a `useReducedMotion` hook. When reduced motion is on: no transforms, no parallax, no autoplay; keep opacity changes at ≤100ms or remove them entirely.

### 3.7 Iconography

**Style**

- 24px grid, 1.75px stroke, rounded caps and joins, `currentColor`.
- Outline only. Do not mix filled and outline icons in the same list.
- Use **Lucide** as the base set; commission custom icons only if the brand needs a hand-drawn quality later.
- Size: 16px inline, 20px buttons, 24px list/feature, 32–40px hero/feature.

**Icon colour**

- On light: `neutral.900` or `teal.700`.
- On dark: `neutral.0`; `gold.400` only on `neutral.900` or `teal.800` surfaces.
- In a circle: 48–64px circle in `teal.500` or `gold.500`, icon in `neutral.900`.
- Never use an icon as the only label. Pair with text or an accessible name.

**Suggested icon map**

| Concept | Lucide icon |
|---|---|
| Regulatory compliance | `ClipboardCheck` |
| NHI accreditation readiness | `BadgeCheck` |
| Clinical governance & documentation | `Building2` / `FileText` |
| Patient safety & IPC | `HeartPulse` / `ShieldCheck` |
| Medicines & equipment | `Pill` / `Stethoscope` |
| Staff development | `Users` / `GraduationCap` |
| Risk assessment | `ShieldAlert` / `Activity` |
| Quality improvement | `LineChart` / `TrendingUp` |
| Partnership | `Handshake` |
| Integrity | `Scale` / `Lock` |
| Practical over theoretical | `Wrench` / `Lightbulb` |
| Skills transfer | `Network` / `ArrowUpRight` |
| South African reality | `MapPin` / `Landmark` |
| Contact | `Phone`, `Mail`, `MapPin`, `Globe` |
| Download | `Download` |
| Arrow link | `ArrowRight` |

### 3.8 Photography and illustration

**Art direction**

- Documentary, not stock. Real South African practices, real rooms, real paperwork, real equipment.
- Natural light, eye-level, candid moments. Avoid direct flash, heavy filters and staged handshakes.
- Show the work: files and evidence folders, pharmacy shelves, hand hygiene, sterilisation, a practice manager at a desk, a training room, a clinician with a patient (with consent).
- Diverse representation across race, age, gender and practice setting. Avoid tokenism; show people with agency and competence.
- Leave negative space for headlines. Shoot or crop with text placement in mind.
- Use a mix of wide environmental shots, medium portraits and detail close-ups.

**Treatment**

- Full colour for people and interiors.
- Teal or gold duotone at 10–20% for section dividers and campaign bands.
- Charcoal gradient scrim for text over photos: `linear-gradient(180deg, rgba(31,35,38,0.1), rgba(31,35,38,0.7))`.
- Circle crops for portraits and detail shots; 1:1, face centred, no cropping at the eyes.
- Diagonal crops for hero montages; keep the subject inside the safe area.

**Aspect ratios**

| Use | Ratio |
|---|---|
| Hero | 16:9 or 3:2 |
| Section divider | 21:9 or 16:9 |
| Editorial image | 4:3 |
| Card image | 3:2 |
| Portrait / circle | 1:1 |
| Before/after pair | 4:3 each |

**Shot list for the website** (Confirm — commission or license)

1. GP consultation with a patient, warm natural light.
2. Practice manager reviewing files and registers.
3. Pharmacy/medicine room shelves, labelled and organised.
4. Hand hygiene at a clinical sink.
5. Decontamination/sterilisation area.
6. Staff training session around a table.
7. Practice team in a corridor or reception.
8. Detail: compliance file, evidence folder, checklist.
9. Detail: stethoscope, laptop, notebook.
10. Director portrait (neutral background, confident, approachable).
11. Exterior or reception of a South African practice.
12. Hands reviewing a risk register or QI plan.

**Alt text**

- Describe the content and function, not the file name: “Practice manager reviewing a compliance file with a colleague.”
- Decorative images use empty `alt=""`; never repeat the adjacent caption.
- Do not identify patients or staff by name unless consent is on file.

---

## 4. Layout patterns

These are the repeatable compositions that make the site feel like Panta. Each pattern maps to React components in Section 5. Use them in the order shown in the page templates (Section 6).

### 4.1 Full-bleed photo hero

```
┌──────────────────────────────────────────────────────────┐
│ [logo]        About  Services  Approach  Why    [CTA]    │  transparent header
│                                                          │
│  EYEBROW                                                 │
│  HEALTH QUALITY STANDARDS                                │
│  SHOULD BE NON-NEGOTIABLE.                               │
│  Subheadline…                                            │
│  [ Primary CTA ]  [ Secondary CTA ]                      │
│                                                          │
│  Est. 2022 · Naturena · 30+ years                        │
│                                     ╱╱ teal + gold bands │
└──────────────────────────────────────────────────────────┘
```

- Height: 80–92vh desktop, 70vh tablet, auto with 56px top/bottom padding mobile.
- Photo: full-bleed, focal point right or centre; headline in the left 55%.
- Scrim: charcoal gradient from 55% at the bottom-left to 10% at the top-right.
- Header: transparent over the hero, solid white after 80px scroll.
- Mobile: headline over the photo with a stronger scrim; CTAs full-width; trust strip below the image.
- Do not put a carousel in the hero. One image, one message.

### 4.2 Editorial split

```
┌──────────────────────────────────────────────────────────┐
│  ─── gold square                                         │
│  EYEBROW                       Lead paragraph…           │
│  H2 two-tone                   Body copy…                │
│  (4 cols)                      Body copy…                │
│                                [CTA]                     │
│                                (8 cols)                  │
└──────────────────────────────────────────────────────────┘
```

- Desktop: 4/8 or 5/7 grid, 48–64px gap.
- Heading rail stays left; content right. The rail may include the eyebrow, heading, a short lead and a CTA.
- Mobile: stack; heading first, then lead, then body.
- Use for “The reality”, “Our approach”, “Who we are”, “Director's note”.

### 4.3 Colour panel with ghost spine

```
┌──────────────────────────────────────────────────────────┐
│ TEAL PANEL                                               │
│  ┃                                                       │
│  ┃  EYEBROW                                              │
│  ┃  H2 two-tone                                           │
│  ┃  Body copy…                                            │
│  ┃  [CTA]                                                 │
│  ghost word (vertical, 8% opacity)                        │
└──────────────────────────────────────────────────────────┘
```

- Full-bleed panel in `teal.500`, `gold.500`, `neutral.300` or `neutral.900`.
- Content constrained to the container; 8/4 or 7/5 split.
- Ghost spine sits in the outer margin, behind content, `aria-hidden`, hidden below 1024px.
- Text: charcoal on teal/gold/ash; white on charcoal or teal-800.
- Use one panel per page; do not stack teal and gold panels back to back.

### 4.4 Diagonal section transition

```
┌───────────────────────────────┐
│ white section                 │
│                               │
│              ╱╱╱╱╱╱╱╱╱╱╱╱╱╱  │  8px teal + gold bands
├─────────────╱─────────────────┤
│ teal section                  │
└───────────────────────────────┘
```

- Bands: 8–16px thick, 4–8° angle, teal + gold, 8px apart.
- Implement with `clip-path: polygon(...)` on a decorative div, or an inline SVG. Do not clip the content container.
- Keep the angle consistent within a page.
- On mobile, reduce to a single 6px band or remove it; never let the band cross text.
- Use at the boundary between a photo hero and a white section, or between a colour panel and white.

### 4.5 Numbered feature list

```
┌──────────────────────────────────────────────────────────┐
│  ❶  Quality, Always                                      │
│      We hold the standard. No shortcuts…                 │
│                                                          │
│  ❷  Partnership Over Transaction                        │
│      We don't consult and disappear…                     │
└──────────────────────────────────────────────────────────┘
```

- Gold circle 40–56px, number in `neutral.900`.
- Title 20–24px Montserrat 700; body 16–17px Open Sans.
- Vertical gap 32–40px; hairline divider between items optional.
- On desktop, the number may sit in the left rail with the text in the right column.
- Use for values, reasons, principles, process steps.

### 4.6 Service tier cards

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ TIER 1          │  │ TIER 2          │  │ TIER 3          │
│ Basic Readiness │  │ Standard…       │  │ Comprehensive…  │
│ Best for…       │  │ Best for…       │  │ Best for…       │
│ ✓ item          │  │ ✓ item          │  │ ✓ item          │
│ ✓ item          │  │ ✓ item          │  │ ✓ item          │
│ [View package]  │  │ [View package]  │  │ [View package]  │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

- Three equal cards, 4px gold top bar, 1px border, white background.
- Tier label in an uppercase eyebrow; title 24–28px; best-for 14px; 3–4 inclusions with gold checks.
- Featured card (Tier 2 or Tier 3) may invert to charcoal with white text and gold accents.
- Equal height; CTA pinned to the bottom.
- Mobile: stack; keep the tier label and CTA visible.

### 4.7 Process rail

```
 PHASE 1 ──── PHASE 2 ──── PHASE 3 ──── PHASE 4 ──── PHASE 5 ──── PHASE 6
   ●             ●             ●             ●             ●             ●
 Title         Title         Title         Title         Title         Title
 Body          Body          Body          Body          Body          Body
 Output        Output        Output        Output        Output        Output
```

- Horizontal on desktop (6 steps), vertical on mobile.
- Gold label bar above each phase title; 1px connector line between circles.
- Number in a gold circle or as a ghost numeral behind the title.
- Output line uses a check icon + italic body.
- On desktop, the rail may scroll horizontally if 6 steps do not fit; provide arrow controls and keyboard access.

### 4.8 Gold “What's included” panel

```
┌──────────────────────────────────────────────────────────┐
│  GOLD PANEL                                              │
│  What's included:                                        │
│  ✓ Baseline Compliance Assessment — …                    │
│  ✓ High-Level Certification Readiness Gap Analysis — …   │
│  ✓ Review of Existing Policies & Procedures — …          │
└──────────────────────────────────────────────────────────┘
```

- Full-width within the content column, `gold.500` background, charcoal text.
- Heading 20–24px; checklist 16–17px; check icons `neutral.900`.
- Padding 32–48px; no radius.
- Use once per service page. If the list is longer than 8 items, split into two columns on desktop.

### 4.9 Quote panel

```
┌──────────────────────────────────────────────────────────┐
│  “The practices that survive inspections are not the     │
│   ones with no risks. They are the ones that found       │
│   them first.”                                           │
│                                                          │
│   — Attribution                                          │
└──────────────────────────────────────────────────────────┘
```

- Background: `gold.500`, `teal.500`, `teal.800` or `neutral.900`. Quote text is charcoal on gold/teal; white on teal.800/charcoal.
- Quote 24–36px italic, line height 1.35; 30–45 words total, max 60ch width.
- Attribution 14px uppercase eyebrow, not italic.
- Optional hairline crosshair in the corner.
- Use for director quotes, conviction statements and the “three pillars” quote.

### 4.10 Data table

```
┌──────────────┬─────────────────────────────┬────────────────────┐
│ OPTION       │ DESCRIPTION                 │ BEST SUITED FOR    │  teal header
├──────────────┼─────────────────────────────┼────────────────────┤
│ Full QI      │ Complete four-pillar…       │ Practices…         │
│ Programme    │                             │                    │
├──────────────┼─────────────────────────────┼────────────────────┤
│ QI Plan…     │ Structured QI Plan…         │ Practices…         │
└──────────────┴─────────────────────────────┴────────────────────┘
```

- Header: `teal.700` background, white text, 12px uppercase, 600 weight.
- Body: white, 1px `neutral.200` row dividers, 16px text, 16px vertical padding.
- First column 20–25% width; description 45–50%; last column 25–30%.
- On mobile: convert to stacked definition cards with the column label as an eyebrow. Do not squash a 3-column table into 320px.
- Always include a `<caption>` (visible or screen-reader only) and `scope="col"` headers.

---

## 5. Components

Components are grouped by job. Each entry gives purpose, anatomy, variants, states and rules. Names are suggestions for the React implementation.

### 5.1 Layout primitives

#### `Container`

- **Purpose:** constrain content to the grid.
- **Props:** `size?: "default" | "wide" | "narrow"`, `as?: ElementType`, `className?`.
- **Rules:** default 1240px; wide 1440px; narrow 760px. Always include horizontal gutters. Never nest two containers.

#### `Section`

- **Purpose:** vertical rhythm and background.
- **Props:** `tone?: "white" | "paper" | "ash" | "teal" | "gold" | "charcoal"`, `size?: "sm" | "default" | "lg"`, `id?`, `className?`.
- **Rules:** applies `--section-y`; sets text colour based on tone; does not include a container. Compose `<Section><Container>…</Container></Section>`.
- **Tones:** white `#FFF`, paper `neutral.50`, ash `neutral.300`, teal `teal.500`, gold `gold.500`, charcoal `neutral.900`.
- **Text on tones:** charcoal on white/paper/ash/teal/gold; white on charcoal. Never white on teal.500 or gold.500.

#### `SplitPanel`

- **Purpose:** two-column editorial layout.
- **Props:** `ratio?: "4/8" | "5/7" | "6/6" | "7/5" | "8/4"`, `align?: "start" | "center"`, `gap?: "md" | "lg"`, `reverse?: boolean`.
- **Rules:** stacks at `lg` and below; `reverse` only changes visual order, not DOM order (keep reading order semantic).

#### `ColorPanel`

- **Purpose:** full-bleed colour block with constrained content.
- **Props:** `tone`, `ghost?: string`, `number?: string`, `bleed?: "left" | "right" | "full"`.
- **Rules:** one ghost and one number maximum; both `aria-hidden`; hide ghost below 1024px.

#### `DiagonalBand`

- **Purpose:** decorative teal/gold transition.
- **Props:** `variant?: "hero" | "section" | "footer"`, `angle?: 4 | 8`, `flip?: boolean`.
- **Rules:** `aria-hidden`; 8–16px bands; no interaction; reduce or remove on mobile.

#### `GhostLabel`

- **Purpose:** large translucent vertical word.
- **Props:** `children: string`, `side?: "left" | "right"`, `tone?: "dark" | "light"`.
- **Rules:** `aria-hidden`, `writing-mode: vertical-rl`, 10–14vw, 8–12% opacity, `pointer-events: none`, hidden below 1024px.

#### `OversizedNumber`

- **Purpose:** editorial page/section number.
- **Props:** `children: string | number`, `position?: "br" | "bl" | "tr"`, `tone?`.
- **Rules:** `aria-hidden`, 18–28vw, 4–8% opacity, behind content, never overlapping body copy on mobile.

#### `HairlineCross`

- **Purpose:** architectural corner detail.
- **Props:** `size?: 24 | 40 | 64`, `position?: "tl" | "tr" | "bl" | "br"`, `tone?`.
- **Rules:** 1px lines, 30–60% opacity, decorative only; max two per section.

### 5.2 Navigation

#### `UtilityBar`

- **Purpose:** phone, email and a short trust line above the header.
- **Content:** `082 782 4413` · `pantahealthcaresolutions@gmail.com` · `Naturena, Johannesburg`.
- **Rules:** hidden on mobile; 36–40px tall; `neutral.900` background, white text; phone and email are links.

#### `SiteHeader`

- **Purpose:** primary navigation and conversion.
- **Anatomy:** logo (left) · desktop nav (centre/right) · phone link (optional) · “Book a consultation” button (right) · mobile menu trigger.
- **States:** transparent over hero; solid white with 1px border after scroll; compact height on scroll (80px → 64px).
- **Rules:** sticky; skip link before it; logo link goes to `/`; current page indicated with `aria-current="page"` and a gold underline; mobile trigger is 44×44px.

#### `DesktopNav`

- **Items:** About · Services (dropdown) · Our Approach · Why Panta · Insights · Contact.
- **Dropdown:** three groups — Packages, Specialist services, Value-added. Each item has a name and one-line description. Close on Escape, click outside and route change; open on hover after 150ms and on focus/Enter.
- **Rules:** keyboard accessible; `aria-expanded`; no mega-menu wider than 720px; no more than 8 links per group.

#### `MobileNav`

- **Purpose:** full-height drawer.
- **Anatomy:** close button · logo · accordion groups · contact links · CTA.
- **States:** closed, open, submenu open.
- **Rules:** focus trap; `aria-modal`; body scroll lock; close on route change; 44px targets; phone and email visible at the bottom.

#### `Footer`

- **Purpose:** trust, navigation, contact and legal.
- **Columns:** brand + blurb (4) · Services (2) · Company (2) · Contact (4).
- **Content:** reversed logo, short descriptor, address, phones, email, website, legal links, disclaimer, copyright.
- **Rules:** `neutral.900` background, white text; links `neutral.300` with gold hover; one accent line; no newsletter unless a real consent flow exists.

#### `Breadcrumbs`

- **Purpose:** orientation on service and article pages.
- **Rules:** Home / Services / Basic Readiness Package; 14px; separator `/`; current page not a link; include `BreadcrumbList` schema.

#### `SkipLink`

- **Purpose:** jump to main content.
- **Rules:** visually hidden until focus; first focusable element; “Skip to main content”.

### 5.3 Typography components

#### `Eyebrow`

- **Props:** `children`, `tone?: "default" | "on-dark" | "gold"`, `withSquare?: boolean`.
- **Anatomy:** 12px gold square + 12px uppercase Open Sans 700, tracking 0.16em.
- **Rules:** max 6 words; not a heading; may be a `<p>` or `<span>`.

#### `SectionHeading`

- **Props:** `eyebrow?`, `title: ReactNode`, `accent?: string`, `lead?`, `align?: "left" | "center"`, `as?: "h1" | "h2" | "h3"`, `tone?`.
- **Anatomy:** eyebrow → heading (two-tone) → optional lead.
- **Rules:** one `<h1>` per page; the accent is a `<span>` inside the heading, not a separate element; the heading must read correctly without colour. The `onDark` tone is intended for `neutral.900` surfaces; on `teal.800`, use white throughout and keep any gold accent at 24px or larger.

#### `DisplayHeading`

- **Props:** `children`, `as?: "h1" | "h2" | "p"`, `size?: "xl" | "lg"`, `tone?`.
- **Rules:** Oswald, uppercase, max 8 words; used for hero and campaign bands; not for long headings.

#### `Lead`

- **Props:** `children`, `tone?`.
- **Rules:** 20–22px, line 1.6, max 55ch; one per section.

#### `Prose`

- **Props:** `children`, `size?: "default" | "sm"`, `tone?`.
- **Rules:** styles `p`, `ul`, `ol`, `a`, `strong`, `em`, `blockquote`, `h2`–`h4` inside MDX; max 68ch; links `teal.700` with underline; no centred body copy longer than 2 lines.

#### `PullQuote`

- **Props:** `quote`, `attribution?`, `tone?: "gold" | "teal" | "charcoal" | "white"`, `size?`.
- **Anatomy:** opening quote mark optional → quote (italic) → attribution (uppercase eyebrow).
- **Rules:** max 45 words; use real quotation marks; attribution required unless it is a brand conviction line.

#### `Stat`

- **Props:** `value`, `label`, `suffix?`, `tone?`.
- **Anatomy:** value in Montserrat 800 / Oswald 700 → label in 14px uppercase.
- **Rules:** value and label must be in the same block; animate the number only if reduced motion is off; do not use a stat without a source.

#### `GoldSquare`

- **Purpose:** the small gold square marker.
- **Rules:** 12–16px, `aria-hidden`, aligned to the eyebrow cap height; never used as a body bullet.

### 5.4 Actions

#### `Button`

- **Purpose:** primary, secondary and tertiary actions.
- **Variants:**

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| `primary` | `gold.500` | `neutral.900` | none | Main CTA on light surfaces |
| `primary-hover` | `gold.600` | `neutral.900` | none | Hover |
| `secondary` | transparent | `neutral.900` | 1px `neutral.900` | Secondary action on light |
| `on-dark` | `gold.500` | `neutral.900` | none | Main CTA on photo/charcoal |
| `outline-light` | transparent | `neutral.0` | 1px `neutral.0` | Secondary action on dark/photo |
| `ghost` | transparent | `teal.700` | none | Inline action, filters |
| `link` | transparent | `teal.700` | none | Text link with arrow |

- **Sizes:** `sm` 36px height / 16px padding; `md` 44px / 24px; `lg` 52px / 32px.
- **States:** hover (darken 8%), active (darken 12%, translateY(1px)), focus-visible (3px ring, 2px offset), disabled (40% opacity, no pointer), loading (spinner + label, width locked).
- **Rules:** rectangular, `radius.sm` (2px) or 0; uppercase 14px, tracking 0.08em; one primary button per viewport; icon optional on the right; never put a button inside a link.
- **Accessibility:** use `<button>` for actions and `<a>` for navigation; 44×44px minimum touch target; visible label; no icon-only buttons without an `aria-label`.

#### `LinkArrow`

- **Purpose:** editorial “read more” link.
- **Anatomy:** label + `ArrowRight` (16px) that shifts 4px on hover.
- **Rules:** underline on hover; 44px minimum height; not used as the only CTA on a page.

#### `Chip` / `Badge`

- **Variants:** `tier` (gold bar, charcoal text), `status` (semantic tint), `tag` (white with border), `risk` (dot + label).
- **Rules:** rectangular (2px radius), 12–14px, uppercase optional; status chips include a text label, not just colour.

#### `PhoneLink` / `EmailLink`

- **Purpose:** trackable contact actions.
- **Rules:** `tel:` and `mailto:`; include the visible number/address; analytics event on click; no obfuscation that breaks accessibility.

### 5.5 Cards

#### `ServiceTierCard`

- **Anatomy:** tier label (gold bar) → title → best-for line → 3–4 check items → price note (“Request a quote”) → CTA.
- **Variants:** `default` (white, gold top bar), `featured` (charcoal, gold accents), `compact` (home page, 3 items).
- **States:** hover (border gold, translateY(-2px)), focus-within (ring), current (gold left border).
- **Rules:** equal height in a grid; CTA at the bottom; title max 3 lines; no more than 4 inclusions on the card — link to the detail page for the rest.

#### `SpecialistServiceCard`

- **Anatomy:** icon in a teal circle → title → 2-line description → link.
- **Rules:** 3-up desktop, 1-up mobile; icon 24px; no more than 2 lines of description; link label is the service name or “Explore”.

#### `FocusAreaCard`

- **Anatomy:** line icon → title → 1–2 line description → 3 bullet examples.
- **Rules:** 3×2 grid desktop, 1-up mobile; bullets 15px; icon 32px; no card shadow.

#### `ValueCard` / `ReasonCard`

- **Anatomy:** gold numbered circle → title → body.
- **Rules:** number 1–9; body 30–45 words; vertical rhythm 32px; use a hairline divider between rows on desktop if the list is long.

#### `ProcessStep`

- **Anatomy:** phase label bar → title → body → output line with check icon.
- **Variants:** `rail` (horizontal), `stack` (vertical), `compact` (home page).
- **Rules:** output text uses “Output:” prefix consistently; no more than 2 outputs per step; phase numbers are sequential.

#### `DomainCard`

- **Anatomy:** teal dot + “Domain 1” eyebrow → title → intro → “Key risk areas” list → regulatory alignment line.
- **Rules:** risk list max 8 items; regulatory line uses 12–14px; domain cards may be accordions on mobile.

#### `TrainingModuleCard`

- **Anatomy:** module number + icon → title → intro → “Training content covers” list → delivery method.
- **Rules:** max 8 content bullets; delivery method in a tinted footer; keep the module order.

#### `QIPillarCard`

- **Anatomy:** pillar number → title → intro → activities list → output.
- **Rules:** 4 cards, 2×2 desktop; each pillar has a distinct icon; output in italics.

#### `ArticleCard`

- **Anatomy:** category eyebrow → title → 2-line excerpt → date + reading time → arrow link.
- **Rules:** no author avatar unless a real author page exists; image optional; title max 3 lines.

#### `ContactCard`

- **Anatomy:** icon → label → value (link) → optional secondary line.
- **Rules:** address, phone, email, hours; each value is a link where possible; no fake map image.

#### `StatCard`

- **Anatomy:** value → label → optional source.
- **Rules:** 4-up desktop, 2-up mobile; hairline separators; value 40–56px; no animation unless in view.

#### `TestimonialCard` (placeholder only)

- **Rules:** do not invent testimonials. Use only with written consent, a real name/role and practice permission. Until then, show an invitation to share feedback, not fabricated quotes.

### 5.6 Lists and data

#### `CheckList`

- **Anatomy:** gold check icon + text; 16–17px; 12px gap.
- **Variants:** `default` (charcoal text), `on-gold` (charcoal text, charcoal checks), `on-dark` (white text, gold checks).
- **Rules:** max 10 items visible; split into two columns on desktop if longer; no nested checklists.

#### `IconList`

- **Anatomy:** 24px icon + label + optional description.
- **Rules:** align icons to the first line of text; use a consistent icon style; no more than 6 items in a row.

#### `NumberedList`

- **Anatomy:** number or gold circle + text.
- **Rules:** numbers are sequential; do not use numbers as decoration if order does not matter (use bullets instead).

#### `DataTable`

- **Anatomy:** caption → header row → body rows → optional footer note.
- **Rules:** header `teal.700` with white text; 1px row dividers; 16px cell padding; numeric columns right-aligned; responsive stacked cards below 768px; include `scope` and a caption.
- **States:** default, hover row (`neutral.50`), selected (gold left border), empty (message + action).

#### `ComparisonTable`

- **Purpose:** compare tiers or “inspector vs partner”.
- **Rules:** max 4 columns; first column is the row label; use check/dash icons with text alternatives; highlight the recommended column with a gold top border, not a full gold fill.

#### `RiskBadge`

- **Variants:** Critical (danger), High (gold-700), Medium (warning), Low (success).
- **Anatomy:** dot + label + optional icon.
- **Rules:** always include the text label; do not rely on red/green alone; use the same order everywhere.

#### `FAQAccordion`

- **Anatomy:** question button + plus/minus icon + answer panel.
- **Rules:** all closed by default; allow multiple open; `aria-expanded`, `aria-controls`; answer max 120 words; include `FAQPage` schema on the page.

### 5.7 Media

#### `ResponsiveImage`

- **Props:** `src`, `alt`, `width`, `height`, `sizes`, `priority?`, `ratio?`, `className?`.
- **Rules:** use `next/image`; provide width/height or aspect ratio to prevent CLS; AVIF/WebP; `sizes` matching the grid; `priority` only for the hero; blur placeholder for large images.

#### `DuotoneImage`

- **Purpose:** teal/gold photo treatment.
- **Rules:** CSS `filter` + overlay, not a destructive edit; keep the original; ensure text contrast.

#### `CircleImage`

- **Purpose:** portrait/detail in a circle.
- **Rules:** 1:1; white ring 4–8px optional; face centred; min 120px; decorative ring `aria-hidden`.

#### `BeforeAfter`

- **Anatomy:** two images side by side with “BEFORE” / “AFTER” captions.
- **Rules:** same aspect ratio and crop; captions 14px uppercase; alt text describes each state; no slider unless both images are exactly aligned.

#### `VideoEmbed`

- **Rules:** privacy-enhanced embed (YouTube-nocookie or Vimeo); poster image; captions; transcript link; no autoplay with sound; pause control.

#### `LogoWall` (if partners are added)

- **Rules:** greyscale logos at 60% opacity; hover to full colour; alt text with partner name; only use with permission.

### 5.8 Forms

#### `FormField`

- **Anatomy:** label (always visible) → optional hint → control → error message → optional character count.
- **Rules:** label above the control; `htmlFor`/`id`; required indicator as text (“Required”) not an asterisk alone; hint `aria-describedby`; error announced with `role="alert"`; no placeholder-only labels.

#### `Input` / `Textarea` / `Select`

- **Styles:** 48px height (textarea auto), 1px `neutral.300` border, 2px radius, white background, 16px text, 12px padding; focus `2px teal.700` border + 3px ring at 20% opacity; error `2px danger.600`; disabled `neutral.100`.
- **Rules:** inputs never smaller than 44px; 16px font on mobile to prevent zoom; select uses a native control or accessible listbox; no custom dropdown without keyboard support.

#### `Checkbox` / `Consent`

- **Rules:** 20×20px; label to the right; full label clickable; POPIA consent is unchecked by default; link to privacy policy; store the consent version and timestamp.

#### `FormLayout`

- **Rules:** single column by default; two columns only for short paired fields (first/last name, phone/email) at `md`+; max 560px wide for a contact form; group related fields with a `<fieldset>` and `<legend>`.

#### `ErrorSummary`

- **Purpose:** summarise errors at the top of the form.
- **Rules:** focus the summary on submit; link each error to its field; plain-language messages; no blame.

#### `SuccessPanel`

- **Purpose:** confirm submission.
- **Rules:** replace the form, keep the page title; state what happens next and when; include phone/email; no confetti; announce with `role="status"`.

### 5.9 Feedback and overlays

#### `Accordion`

- **Rules:** button row 56px min; plus/minus icon rotates 180°; one or multiple open (specify per use); content remains in the DOM for SEO; keyboard support; no nested accordions.

#### `Tabs`

- **Rules:** only for short, parallel content (e.g., three tiers on mobile); `role="tablist"`, arrow-key navigation; do not use tabs for long service content that needs to be indexable — use anchored sections or accordions.

#### `Dialog`

- **Rules:** used for the mobile nav, image lightbox or a booking shortcut; focus trap; Escape closes; restore focus; `aria-modal`; max width 560px; no full-screen modal on desktop unless necessary.

#### `Alert` / `Toast`

- **Variants:** info, success, warning, error.
- **Rules:** icon + text; not colour-only; toast auto-dismiss after 5s with a close button; alerts persist until dismissed; never use a toast for a form error.

#### `Tooltip`

- **Rules:** avoid for essential information; hover/focus only; 200ms delay; dismiss on Escape; not for touch-only interfaces.

### 5.10 CTA patterns

#### `CTABand`

- **Anatomy:** eyebrow → headline → one-line body → primary CTA + secondary contact link.
- **Tones:** charcoal with gold CTA; teal.700 with gold CTA; gold with charcoal CTA.
- **Rules:** one per page, near the end; no more than 2 actions; include a phone number for users who prefer to call; diagonal band optional.

#### `InlineCTA`

- **Anatomy:** short sentence + text link.
- **Rules:** used inside editorial sections; no button styling; one per section.

#### `StickyMobileCTA`

- **Purpose:** keep “Book” and “Call” reachable on mobile.
- **Rules:** bottom bar, 56px, two actions; appears after 400px scroll; hides when the footer is in view; does not cover form fields; `aria-label`.

#### `ContactStrip`

- **Anatomy:** three columns — phone, email, address — with icons.
- **Rules:** full-width, `neutral.50` or `neutral.900`; all values are links; includes hours if confirmed.

---

## 6. Page templates

Templates define the order of sections. They are not rigid; remove a section if it has no real content. Never invent testimonials, client logos or statistics to fill a template.

### 6.1 Home

```
1. Hero (full-bleed photo)
2. Proof strip (4 stats)
3. The reality (editorial split)
4. Three tiers (service cards)
5. What we cover (6 focus-area cards)
6. Our approach (editorial split + 4 principles)
7. Methodology (process rail, 6 phases)
8. Three foundations (risk / training / QI cards + quote)
9. Why Panta (numbered reasons, 5)
10. Director's quote panel
11. CTA band
12. Contact strip
```

**Rules:** the hero must answer “what is this, who is it for, what do I do next” within 5 seconds. The three tiers appear after the hero and proof strip, so users understand the offer before seeing commitment. Do not put a carousel or a video background in the hero.

### 6.2 Service hub (`/services`)

```
1. Compact hero (no full-bleed photo; teal panel + heading)
2. Intro (lead + body)
3. Tier comparison table
4. Three tier cards
5. Specialist services (3 cards)
6. Value-added services (occupational health)
7. How to choose (3 questions)
8. FAQ
9. CTA band
```

**Rules:** the comparison table is the centrepiece; it must be readable on mobile as stacked cards. Every tier card links to a detail page.

### 6.3 Service detail

```
1. Compact hero (eyebrow, H1, standfirst, best-for chips, CTA)
2. Intro: what this package is
3. What's included (gold panel / checklist)
4. What you walk away with (outcome list)
5. How it works (process steps)
6. Who it's for / not the right fit (two columns)
7. FAQ
8. Related services
9. CTA band
```

**Rules:** the H1 is the package name; the standfirst is one sentence; the CTA appears in the hero and at the end; no price unless the client supplies one. For Tier 2, use the corrected copy in `SITE_MAP.md`, not the swapped paragraph in the print profile.

### 6.4 Editorial / About

```
1. Compact hero (H1 + lead)
2. Story (editorial split)
3. Team leadership (team image + team-based copy)
4. Vision & mission (two panels)
5. Values (6 numbered)
6. Reach & focus (6 cards)
7. Partnership & support (summary + link)
8. CTA band
```

**Rules:** use anchor links for leadership, vision, values and reach sections. Use approved team photography; verify team names and credentials before publishing individual profiles.

### 6.5 Approach / Methodology

```
1. Compact hero (H1 + lead)
2. Philosophy (editorial split)
3. Four principles (numbered feature list)
4. Methodology intro
5. Six phases (process rail / stacked)
6. Outputs summary
7. CTA band
```

**Rules:** each phase needs an output line; the phase numbers must match the service pages. Fix the source error where Phase 3 repeats Phase 1’s output.

### 6.6 Hub / index (Insights)

```
1. Compact hero (H1 + lead)
2. Featured article (optional)
3. Article grid (3-up)
4. Topic filter (optional, if 9+ articles)
5. CTA band
```

**Rules:** no filter until there are at least 9 articles; article cards use the category, title, excerpt and date; pagination or “Load more” with accessible status.

### 6.7 Article

```
1. Breadcrumbs
2. Article header (category, H1, standfirst, author/date, reading time)
3. Featured image (optional)
4. Table of contents (if 4+ H2s)
5. Prose body (H2/H3, lists, quotes, tables)
6. Key takeaways (3–5 bullets)
7. Author box (if a real author)
8. Related articles
9. CTA band
```

**Rules:** max 68ch; no full-bleed text; images have captions; the CTA is contextual (e.g., risk register article → risk assessment service).

### 6.8 Contact / booking

```
1. Compact hero (H1 + lead)
2. Two-column: contact details + form
3. “What happens next” (3 steps)
4. Map (optional)
5. Contact strip
```

**Rules:** the form is the primary action; phone and email are visible without scrolling on desktop; the booking page may embed Cal.com/Calendly instead of a form; POPIA consent is required.

### 6.9 Legal

```
1. Narrow header (H1 + last updated)
2. Prose (max 760px)
3. Contact for privacy queries
```

**Rules:** no decorative panels; readable line length; table of contents for long policies; legal review required.

### 6.10 404 / 500

```
1. Short message
2. Search or key links (Home, Services, Contact)
3. CTA
```

**Rules:** friendly, not cute; no blame; include the phone number.

---

## 7. Accessibility

Target: **WCAG 2.2 Level AA** across the site, with AAA where practical for body text.

### 7.1 Colour and contrast

- Use the accessible pairings in [3.1](#31-colour). The two brand colours fail contrast with white; this is the most common risk in this identity.
- Brand teal `#2FBACB` and gold `#CC9933` are surfaces. Put charcoal on them; do not put white body text on them.
- If a design calls for white text on teal, switch the surface to `teal.700` or `teal.800`.
- Gold text on white: use `gold.700` for body and links. Reserve `gold.500` for surfaces and decorative accents, never for text.
- Test every new pairing with a contrast checker before merge.

### 7.2 Structure and semantics

- One `<h1>` per page; headings in order, no skipped levels.
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`.
- Skip link as the first focusable element.
- Links describe their destination; avoid “click here” and “read more” without context (use `aria-label` if needed).
- Buttons are `<button>`; navigation is `<a>`; never a clickable `<div>`.
- Lists use `<ul>/<ol>`; tables use `<table>` with `<caption>` and `scope`.
- The ghost label and oversized numerals are `aria-hidden="true"`; they are not headings.

### 7.3 Keyboard and focus

- Every interactive element is reachable by keyboard in a logical order.
- Visible focus: 3px ring, 2px offset; `gold.500` on dark, `teal.700` on light. Never remove the outline without a replacement.
- Menus, accordions, tabs, dialogs and the mobile drawer follow the WAI-ARIA Authoring Practices.
- Escape closes overlays; focus returns to the trigger.
- No keyboard traps. The mobile drawer traps focus only while open.

### 7.4 Touch and target size

- Minimum 44×44px for all interactive targets, including icon buttons, nav links and form controls.
- Space adjacent targets by at least 8px.
- Sticky mobile CTA must not cover form fields, the cookie banner or the footer links.

### 7.5 Forms

- Labels are always visible; placeholders are examples, not labels.
- Required fields are marked in text; errors are specific and next to the field.
- Error summary at the top with links to each field.
- Autocomplete attributes for name, email, phone, organisation.
- Do not disable the submit button as the only validation; allow submit and explain errors.
- POPIA consent is explicit, unchecked by default, and linked to the privacy policy.

### 7.6 Motion and media

- Respect `prefers-reduced-motion`; remove transforms and autoplay.
- No flashing content; no auto-playing video with sound.
- Video has captions and a transcript; audio has a transcript.
- Images have meaningful alt text; decorative images use `alt=""`.
- Do not use colour alone for risk ratings; pair with text and icons.

### 7.7 Content

- Plain language: short sentences, active voice, no unexplained acronyms.
- Define NHI, OHSC, HPCSA, IPC and POPIA on first use.
- Provide a glossary if the site adds many regulatory terms.
- Reading level: aim for a Grade 10–12 business reader; the subject is complex, the language should not be.
- Dates, phone numbers and addresses are text, not images.
- PDFs: provide an accessible HTML alternative or a tagged PDF; do not rely on scanned documents.

### 7.8 Testing checklist

- [ ] axe-core: zero critical/serious issues on every template.
- [ ] Keyboard-only walkthrough: header, menu, forms, accordions, footer.
- [ ] Screen reader spot check: NVDA + Chrome, VoiceOver + Safari.
- [ ] Zoom to 200%: no horizontal scroll, no clipped text.
- [ ] Mobile 320px: no horizontal scroll; tables stack.
- [ ] Contrast: all text and UI components pass.
- [ ] Reduced motion: no transforms, no autoplay.
- [ ] Forms: error summary, inline errors, success announcement.

---

## 8. Content design and microcopy

### 8.1 Page-level content rules

- Every page has one job and one primary CTA.
- The H1 states the page’s promise in plain language, not a pun.
- The first paragraph answers: who is this for, what will they get, why should they trust Panta?
- Use the “inverted pyramid”: conclusion first, detail second, background third.
- Keep paragraphs to 2–4 sentences on the web. The print profile’s long paragraphs must be broken up.
- Use subheads every 2–3 paragraphs on long pages.
- Replace print cross-references (“see page 12”) with links.
- Do not publish a claim without a source or evidence.

### 8.2 Headline formulas

Use these sparingly; they are tools, not a template for every heading.

| Formula | Example |
|---|---|
| Conviction | “Health quality standards should be non-negotiable.” |
| Contrast | “Not an auditor. A partner.” |
| Outcome | “Inspection-ready. Not inspection-surprised.” |
| Question | “Ready to know exactly where your practice stands?” |
| Specific promise | “Plain-language SOPs, written for your workflow.” |
| Three-beat | “Risk. People. Improvement.” |

### 8.3 CTA library

| Context | Primary | Secondary |
|---|---|---|
| Home hero | Book a readiness consultation | Explore our services |
| Services hub | Find your starting point | Talk to us |
| Tier page | Request a Tier [n] quote | Compare packages |
| Risk page | Request a risk assessment | See the six domains |
| Training page | Discuss staff training | Explore the modules |
| QI page | Build your QI plan | See the four pillars |
| About | Read the director's note | Explore our approach |
| Contact | Send an enquiry | Call 082 782 4413 |
| Article | Book a readiness consultation | Explore the related service |

**Rules:** use sentence case; start with a verb; no “Submit”, “Learn more” or “Click here” as the primary label; keep labels under 6 words.

### 8.4 Form microcopy

| Element | Copy |
|---|---|
| Name | Full name |
| Practice | Practice name |
| Role | Your role |
| Email | Work email |
| Phone | Contact number |
| Service interest | What do you need help with? |
| Message | Tell us about your practice (optional) |
| Consent | I agree to Panta contacting me about this enquiry. I have read the privacy policy. |
| Submit | Send enquiry |
| Booking submit | Request consultation |
| Success | Thank you — we've received your request. We'll respond within one business day. |
| Error summary | Please check the highlighted fields and try again. |

### 8.5 Microcopy rules

- Errors: say what happened and how to fix it. “Enter a valid email address, e.g. name@practice.co.za.”
- Empty states: explain why the area is empty and what to do next.
- Loading: “Loading…” with a spinner; never a blank screen.
- Confirmation: restate what happens next and when.
- Phone/email: always show the actual value; do not hide it behind “Contact us”.
- Legal: link to the privacy policy and the disclaimer; do not use tiny grey text below 14px.

### 8.6 SEO copy rules

- Title: 50–60 characters, primary keyword + brand.
- Meta description: 140–155 characters, benefit + proof + CTA.
- H1: one per page, matches search intent.
- First 100 words: include the primary keyword naturally.
- Internal links: 3–6 per page, descriptive anchor text.
- Image alt: describe the image; include the keyword only if it is accurate.
- Avoid keyword stuffing, doorways and duplicate service pages.

---

## 9. React implementation guide

### 9.1 Recommended stack

| Layer | Recommendation | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript** | Static generation and metadata for a marketing site; server components keep JS small; image/font optimisation built in |
| Styling | **Tailwind CSS v4** + CSS variables | Fast iteration; tokens map cleanly; no runtime CSS-in-JS |
| Primitives | **Radix UI** | Accessible accordion, dialog, tabs, navigation menu |
| Variants | **class-variance-authority** + `clsx` + `tailwind-merge` | Typed component variants; predictable class merging |
| Motion | **Motion** (formerly Framer Motion), optional | Subtle reveals only; respect reduced motion |
| Forms | **React Hook Form + Zod** | Validation shared with the server; good UX |
| Content | Typed TS objects first; **Sanity/Payload** later if the client edits often | Keeps the first build simple; CMS can be added without changing page components |
| Analytics | Plausible or GA4 with consent | Privacy-friendly; POPIA-aware |
| Hosting | Vercel, Netlify or Cloudflare Pages | Preview deploys; global CDN; South African latency acceptable |
| Email | Resend / Postmark + a CRM webhook | Reliable transactional email; track enquiries |

**Why not a pure client-side SPA?** A compliance advisory site depends on organic search and fast first paint. Next.js gives static HTML, metadata and image optimisation without giving up React. If the client insists on Vite + React Router, keep the same components but add prerendering (vite-ssg) and a metadata solution.

### 9.2 Project structure

```
app/
  layout.tsx                 # fonts, header, footer, skip link, org schema
  page.tsx                   # Home
  about/page.tsx
  services/page.tsx
  services/[slug]/page.tsx   # tiers + specialist services
  approach/page.tsx
  why-panta/page.tsx
  insights/page.tsx
  insights/[slug]/page.tsx
  contact/page.tsx
  book/page.tsx
  legal/[slug]/page.tsx
  thank-you/page.tsx
  not-found.tsx
  sitemap.ts
  robots.ts
components/
  brand/                     # Logo, GhostLabel, OversizedNumber, DiagonalBand, HairlineCross
  ui/                        # Button, SectionHeading, Eyebrow, Card, Accordion, Field…
  sections/                  # Hero, ServiceTiers, FocusAreas, ProcessRail, CTABand…
  forms/                     # ContactForm, BookingForm, ConsentCheckbox
content/
  site.ts                    # nav, footer, contact, SEO defaults
  services.ts                # tiers + specialist services
  values.ts
  methodology.ts
  risk-domains.ts
  training.ts
  quality-improvement.ts
  faqs.ts
  insights.ts
lib/
  seo.ts
  analytics.ts
  utils.ts
  validation.ts
styles/
  globals.css
  tokens.css
public/
  images/
  icons/
  og/
```

**Rules**

- Server components by default. Add `"use client"` only for the header scroll state, mobile nav, accordion, tabs, form and any animation wrapper.
- Content lives in `content/`, not inside page components. Pages compose sections and pass data.
- One component per file; named exports; no default exports except Next.js pages/layouts.
- Use absolute imports (`@/components/...`).
- No inline hex values in components. Use tokens or Tailwind classes mapped to tokens.

### 9.3 Token CSS

```css
/* styles/tokens.css */
:root {
  /* Brand — teal */
  --panta-teal-50: #edfafc;
  --panta-teal-100: #d6f3f7;
  --panta-teal-500: #2fbacb;
  --panta-teal-600: #1e9ead;
  --panta-teal-700: #0e7c8a;
  --panta-teal-800: #0a5f6a;

  /* Brand — gold */
  --panta-gold-50: #faf4e8;
  --panta-gold-100: #f2e3c4;
  --panta-gold-400: #ddb05a;
  --panta-gold-500: #cc9933;
  --panta-gold-600: #b08227;
  --panta-gold-700: #8a6419;

  /* Neutrals */
  --panta-neutral-0: #ffffff;
  --panta-neutral-50: #f7f7f5;
  --panta-neutral-100: #f1f1ef;
  --panta-neutral-200: #e4e4e2;
  --panta-neutral-300: #cccccc;
  --panta-neutral-400: #a8acad;
  --panta-neutral-500: #7a7f81;
  --panta-neutral-600: #5a5f61;
  --panta-neutral-700: #3f4548;
  --panta-neutral-800: #2c3032;
  --panta-neutral-900: #1f2326;

  /* Semantic */
  --panta-success: #2e7d4f;
  --panta-success-bg: #e3f3e9;
  --panta-warning: #a86500;
  --panta-warning-bg: #fff1d6;
  --panta-danger: #b3261e;
  --panta-danger-bg: #fbe6e4;
  --panta-info: #0e7c8a;
  --panta-info-bg: #d6f3f7;

  /* Surfaces and text */
  --color-bg: var(--panta-neutral-0);
  --color-bg-subtle: var(--panta-neutral-50);
  --color-bg-panel: var(--panta-neutral-300);
  --color-text: var(--panta-neutral-700);
  --color-heading: var(--panta-neutral-900);
  --color-muted: var(--panta-neutral-600);
  --color-border: var(--panta-neutral-200);
  --color-brand: var(--panta-teal-500);
  --color-brand-strong: var(--panta-teal-700);
  --color-accent: var(--panta-gold-500);
  --color-accent-text: var(--panta-gold-700);
  --color-focus: var(--panta-teal-700);

  /* Type */
  --panta-font-display: var(--font-oswald), "Arial Narrow", "Helvetica Neue Condensed", sans-serif;
  --panta-font-heading: var(--font-montserrat), "Helvetica Neue", Arial, sans-serif;
  --panta-font-body: var(--font-open-sans), "Segoe UI", Roboto, Arial, sans-serif;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;

  /* Layout */
  --container: 77.5rem;
  --container-wide: 90rem;
  --container-narrow: 47.5rem;
  --gutter: clamp(1.25rem, 4vw, 4rem);
  --section-y: clamp(4rem, 8vw, 8rem);
  --section-y-sm: clamp(3rem, 6vw, 5rem);
  --section-y-lg: clamp(5rem, 10vw, 10rem);

  /* Shape */
  --radius-none: 0;
  --radius-sm: 2px;
  --radius-md: 8px;
  --radius-full: 9999px;

  /* Elevation */
  --shadow-soft: 0 8px 24px rgba(31, 35, 38, 0.08);
  --shadow-lifted: 0 16px 40px rgba(31, 35, 38, 0.12);
  --shadow-photo: 0 24px 60px rgba(31, 35, 38, 0.18);

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --duration-fast: 150ms;
  --duration-base: 250ms;
  --duration-slow: 400ms;
  --duration-hero: 600ms;
}
```

```css
/* styles/globals.css */
@import "tailwindcss";
@import "./tokens.css";

@theme {
  --color-teal: var(--panta-teal-500);
  --color-teal-strong: var(--panta-teal-700);
  --color-gold: var(--panta-gold-500);
  --color-gold-text: var(--panta-gold-700);
  --color-ink: var(--panta-neutral-900);
  --color-body: var(--panta-neutral-700);
  --color-ash: var(--panta-neutral-300);
  --color-paper: var(--panta-neutral-50);
  --font-display: var(--panta-font-display);
  --font-heading: var(--panta-font-heading);
  --font-body: var(--panta-font-body);
  --radius-card: var(--radius-md);
  --spacing-section: var(--section-y);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

> Tailwind v4 syntax evolves; treat the `@theme` block as a mapping example and adjust to the installed version. The example maps only the most-used tokens — map the full palette (`teal-50`…`800`, `gold-50`…`700`, `neutral-0`…`900`) before building.

### 9.4 Component conventions

- Use `cva` for variants and `cn()` (`clsx` + `tailwind-merge`) for class merging.
- Accept `className` and `...props` on every primitive.
- Prefer `asChild` (Radix Slot) for polymorphic buttons/links.
- Keep components presentational; data fetching and content live in pages or server functions.
- Use `forwardRef` only where a ref is needed (inputs, triggers).
- Document each component with a short JSDoc comment and a Storybook story if Storybook is adopted.

**Example: `Button`**

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-sm font-body font-bold uppercase tracking-[0.08em] transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-gold text-ink hover:bg-gold-600 focus-visible:ring-teal-strong",
        secondary: "border border-ink text-ink hover:bg-ink hover:text-white",
        onDark: "bg-gold text-ink hover:bg-gold-600 focus-visible:ring-gold",
        outlineLight: "border border-white text-white hover:bg-white hover:text-ink",
        ghost: "text-teal-strong hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof button>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(button({ variant, size }), className)} {...props} />;
}
```

**Example: `SectionHeading`**

```tsx
type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  accent?: string;
  lead?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: "default" | "onDark";
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  lead,
  as: Tag = "h2",
  align = "left",
  tone = "default",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className={tone === "onDark" ? "eyebrow text-gold-400" : "eyebrow text-teal-strong"}>
          <span aria-hidden className="mr-2 inline-block size-3 bg-gold" />
          {eyebrow}
        </p>
      )}
      <Tag className={tone === "onDark" ? "mt-3 text-white" : "mt-3 text-ink"}>
        {title} {accent && <span className="text-gold-text">{accent}</span>}
      </Tag>
      {lead && (
        <p className={tone === "onDark" ? "mt-4 text-lg text-neutral-200" : "mt-4 text-lg text-body"}>
          {lead}
        </p>
      )}
    </div>
  );
}
```

**Example: content-driven service page**

```tsx
// content/services.ts
export type ServiceTier = {
  slug: string;
  tier: 1 | 2 | 3;
  name: string;
  shortName: string;
  standfirst: string;
  bestFor: string[];
  inclusions: { title: string; description: string }[];
  outcomes: string[];
  featured?: boolean;
};

export const serviceTiers: ServiceTier[] = [
  {
    slug: "basic-readiness",
    tier: 1,
    name: "Basic Readiness Package",
    shortName: "Basic Readiness",
    standfirst: "A clear, evidence-based baseline of where your practice stands — and a prioritised plan for what to fix first.",
    bestFor: [
      "Establishments actively preparing for inspection",
      "Practices with identified compliance gaps",
      "Practices committed to real, sustained improvement",
    ],
    inclusions: [
      { title: "Baseline Compliance Assessment", description: "A structured review against current regulatory requirements, including formal practice registration assistance." },
      // …
    ],
    outcomes: [
      "A current compliance baseline",
      "A risk-ranked gap report",
      "A practical next-step plan",
    ],
  },
  // …
];
```

```tsx
// app/services/[slug]/page.tsx
import { notFound } from "next/navigation";
import { serviceTiers } from "@/content/services";

export function generateStaticParams() {
  return serviceTiers.map((s) => ({ slug: s.slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceTiers.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <main id="main">
      <ServiceHero service={service} />
      <ServiceInclusions service={service} />
      <ServiceOutcomes service={service} />
      <ServiceProcess />
      <ServiceFAQ />
      <CTABand />
    </main>
  );
}
```

### 9.5 Forms and integrations

- Use React Hook Form + Zod on the client; validate again on the server.
- Server action or `/api/enquiry` route:
  1. Validate payload.
  2. Honeypot + time-to-submit check.
  3. Rate limit by IP.
  4. Send email via Resend/Postmark to `pantahealthcaresolutions@gmail.com`.
  5. POST to CRM (HubSpot/Pipedrive/Google Sheet) if configured.
  6. Return `{ ok: true }` and redirect to `/thank-you`.
- Record consent: version, timestamp, IP hash, source page.
- Never log sensitive free-text in analytics.
- Add a privacy note beside the submit button.
- Booking: use Cal.com (self-hostable) or Calendly embed; pass UTM parameters; show a fallback phone/email if the embed fails.

### 9.6 SEO and metadata

```ts
// lib/seo.ts
export const site = {
  name: "Panta Healthcare Solutions",
  url: "https://www.pantahealthcare.co.za",
  phone: "+27827824413",
  email: "pantahealthcaresolutions@gmail.com",
  address: {
    street: "55 Marguerite Crescent",
    suburb: "Naturena",
    city: "Johannesburg",
    province: "Gauteng",
    country: "ZA",
  },
};

export function buildMetadata({ title, description, path, image }: MetaInput) {
  return {
    title,
    description,
    alternates: { canonical: `${site.url}${path}` },
    openGraph: {
      title,
      description,
      url: `${site.url}${path}`,
      siteName: site.name,
      images: [{ url: image ?? `${site.url}/og/default.jpg`, width: 1200, height: 630 }],
      locale: "en_ZA",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
```

- Root layout: `lang="en-ZA"`, `Organization` + `WebSite` JSON-LD.
- Service pages: `Service` schema.
- Contact: `LocalBusiness` (or `ProfessionalService`) with NAP.
- Articles: `Article` + `BreadcrumbList`.
- FAQs: `FAQPage` only when the questions and answers are visible on the page.
- `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt`.
- Canonicals on every page; no `noindex` on service pages.
- OG images: 1200×630, brand background, page title, logo.

### 9.7 Performance budgets

| Metric | Target |
|---|---|
| LCP (mobile) | < 2.5s |
| CLS | < 0.1 |
| INP | < 200ms |
| First-load JS | < 120KB gzip |
| Fonts | 3 families, Latin subset, 2 preloaded |
| Hero image | AVIF/WebP, ≤ 220KB at 1600px |
| Lighthouse Performance | ≥ 90 mobile |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse SEO | 100 |

**Techniques**

- `next/image` with correct `sizes`; `priority` only on the hero; lazy-load below the fold.
- Preload the hero image and the two primary fonts; `font-display: swap`.
- Avoid client-side libraries for static sections; use CSS for reveals where possible.
- Use `content-visibility: auto` on long below-the-fold sections if layout shift is controlled.
- Defer analytics until consent and idle.
- Compress and cache images at the CDN; set long cache headers for hashed assets.
- Test on a throttled 3G profile and a mid-range Android device.

### 9.8 Testing

- **Unit:** Vitest for utils and data helpers.
- **Component:** React Testing Library for Button, form validation, accordion.
- **E2E:** Playwright for the primary journey (home → service → contact → thank-you) and mobile nav.
- **Accessibility:** `@axe-core/playwright` on every template; manual keyboard and screen-reader checks.
- **Visual:** Playwright screenshots at 360, 768, 1280 and 1536px; review diffs.
- **Performance:** Lighthouse CI on PRs; budget assertions.

### 9.9 Deployment and operations

- Preview deploy per pull request; production on `main`.
- Environment variables: email API key, CRM webhook, analytics ID, booking URL.
- Redirects for any legacy URLs; monitor 404s for 30 days post-launch.
- Uptime monitoring for `/`, `/contact`, `/book`.
- Backups: content is in git; if a CMS is added, enable daily backups.
- Security headers: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Keep dependencies patched; run `npm audit` monthly.

---

## 10. Governance and QA

### 10.1 Ownership and versioning

| Role | Responsibility |
|---|---|
| Brand owner | Approves logo, colour, photography and tone |
| Content owner | Approves copy, claims and legal text |
| Design lead | Maintains this document and component library |
| Engineering lead | Maintains tokens, components and accessibility |
| Legal / POPIA | Reviews privacy, consent and disclaimers |

- Version this document with semantic versioning: `1.0`, `1.1`, `2.0`.
- Every token or component change gets a changelog entry and a visual diff.
- Deprecated tokens stay for one release with a migration note.

### 10.2 Design QA checklist

- [ ] Uses approved tokens; no rogue hex values, fonts, radii or shadows.
- [ ] One primary CTA per viewport; CTA labels follow the library.
- [ ] Heading hierarchy is correct; one H1.
- [ ] Two-tone heading has one accent phrase; reads correctly without colour.
- [ ] Ghost label and oversized number are decorative and hidden from assistive tech.
- [ ] Colour pairing passes contrast.
- [ ] Body line length 60–70ch; mobile body ≥16px.
- [ ] Grid alignment at 360, 768, 1280, 1536.
- [ ] No horizontal scroll at 320px.
- [ ] Focus states visible on every interactive element.
- [ ] Reduced-motion behaviour verified.
- [ ] Images have alt text and correct aspect ratio.
- [ ] Tables stack on mobile.
- [ ] Forms have labels, hints, errors and consent.

### 10.3 Content QA checklist

- [ ] Claims are substantiated; no guarantees of inspection outcomes.
- [ ] Service inclusions match the approved copy deck.
- [ ] Tier 2 copy no longer repeats the Tier 1 paragraph.
- [ ] Phase 3 output is correct (not a duplicate of Phase 1).
- [ ] “Panta Healthcare Solutions” spelled consistently; “Solution's” typo removed.
- [ ] South African English spelling.
- [ ] Acronyms defined on first use.
- [ ] Contact details match the profile.
- [ ] Legal disclaimer present in the footer and on service pages.
- [ ] Privacy policy linked from every form.
- [ ] Dates, phone numbers and addresses are text.

### 10.4 Launch checklist

- [ ] Domain and SSL configured; `www` redirect decided.
- [ ] `sitemap.xml` and `robots.txt` live.
- [ ] Google Search Console and Bing Webmaster verified.
- [ ] Google Business Profile updated (NAP, hours, services, photos).
- [ ] Analytics and conversion events tested.
- [ ] Forms deliver to the correct inbox and CRM.
- [ ] Thank-you page and auto-reply tested.
- [ ] 404 and 500 pages reviewed.
- [ ] OG images render correctly on LinkedIn, WhatsApp and X.
- [ ] Lighthouse and axe pass budgets.
- [ ] Privacy policy, cookie policy and terms published.
- [ ] Client sign-off on copy, photography and claims.
- [ ] Backup and rollback plan documented.

---

## Appendix A: Source extraction map

Page references are **PDF page numbers** (the file's 39 pages), not the printed table-of-contents numbers in the profile. The TOC is offset by one from “Our Approach” onward.

| PDF page | Content / visual element | Used in |
|---|---|---|
| 1 | Cover, logo, contact strip, circular photo montage | Brand foundation, Home hero |
| 2 | Table of contents, teal panel, gold bars | Navigation, section labels |
| 3 | Overview, manifesto quote, key differentiators | Home “The reality”, About |
| 4 | Team leadership section, team image | About leadership section |
| 5 | Who we are, the gap, landscape | About story |
| 6 | Reach & focus areas (6) | Home focus grid, About |
| 7 | “Preparing healthcare providers to sustain quality healthcare” divider | Campaign line, service hero |
| 8 | Vision & mission | About |
| 9 | Core values (6) | About values |
| 10 | “Turning compliance into everyday excellence” divider | Campaign line |
| 11 | Services intro, Tier 1 | Services hub, Tier 1 page |
| 12 | Tier 2 | Tier 2 page (copy corrected) |
| 13 | Tier 3 | Tier 3 page |
| 14 | Additional value-added services | Occupational health page |
| 15 | “Supporting healthcare practices…” divider | Campaign line |
| 16 | Our approach, practical over theoretical | Approach page |
| 17 | Skills transfer, rooted in SA reality | Approach page |
| 18 | Honest, ethical, confidential | Approach page |
| 19–20 | Methodology phases 1–6 | Approach page, Home process |
| 21 | Why choose us (5 reasons) | Why Panta page, Home |
| 22 | Partnership & support | Why Panta page |
| 23 | “Behind every checklist is a patient” divider | Campaign line, patient safety section |
| 24–27 | Risk assessment, 6 domains, risk register, rating | Risk assessment page |
| 28 | Why this matters, availability | Risk assessment page |
| 29–32 | Staff training, categories, modules 1–4, evidence | Staff training page |
| 33–37 | Quality improvement, 4 pillars, options, connection | QI page |
| 38 | Contact details | Contact page, footer |
| 39 | Back cover, tagline, logo | Footer, OG image |

## Appendix B: Asset production checklist

**Brand**

- [ ] Vector logo suite (primary, reversed, white, charcoal, stacked, icon)
- [ ] Favicon set and app icons
- [ ] Brand colour swatches (ASE/ACO for design tools)
- [ ] Font licences or confirmation of Google Fonts usage
- [ ] Brand guidelines PDF (this document exported)

**Photography**

- [ ] 12-shot library per the shot list (Section 3.8)
- [ ] Model releases and POPIA consent for identifiable people
- [ ] Hero image in 16:9 and 3:2 crops
- [ ] Director portrait (colour and duotone)
- [ ] Detail shots for service pages
- [ ] OG image template

**Icons and illustration**

- [ ] Lucide icon set installed and tree-shaken
- [ ] Custom icons for the six focus areas (optional)
- [ ] Risk rating icons (critical/high/medium/low)
- [ ] Before/after image pair (with client permission)

**Content**

- [ ] Approved copy deck per `SITE_MAP.md`
- [ ] Director name, title, qualifications and bio
- [ ] Testimonials/case studies (only with written consent)
- [ ] Pricing or “request a quote” confirmation
- [ ] Privacy policy, cookie policy, terms, PAIA manual
- [ ] Service area and hours confirmed
- [ ] Social links and WhatsApp number (if used)

## Appendix C: Open questions

1. What is the director's full name, professional title and preferred bio? The profile only says “Founder”.
2. Which qualifications, registrations and professional body memberships may be published?
3. Does Panta serve practices nationally, or only Gauteng? The profile says South Africa but the director's experience is described as Gauteng-based.
4. Are there real client testimonials, case studies or outcome metrics? If not, the site should not invent them.
5. Is pricing published, “from” pricing, or quote-only?
6. What are the business hours and preferred response time?
7. Which social profiles and WhatsApp number should be linked?
8. Who owns the logo vector files, and can we obtain them?
9. Are the profile photographs licensed for web use, or do we need a new shoot?
10. Which booking tool and CRM does Panta use (if any)?
11. Who will maintain the site after launch — developer, agency or client?
12. Are there existing domain, hosting or email constraints?
13. Should the site be English-only, or is Afrikaans needed later?
14. What is the legal entity name and registration number for the footer?
15. Are there partner or accreditation logos we may display?

---

*End of document. Companion: `SITE_MAP.md` for routes, page-by-page content definitions, content models and SEO.*

