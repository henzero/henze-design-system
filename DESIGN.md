---
name: HENZE
description: Portfolio of an independent multidisciplinary creative brand, built as an industrial parts catalogue.
colors:
  snowflake: "#f2f0f0"
  ink: "#1a1a1a"
  blue: "#1440d5"
  white: "#ffffff"
  blue-tint: "#d0d9f7"
  rule: "#d9d7d7"
  muted: "#666464"
  muted-dark: "#9b9999"
  rule-dark: "#3a3939"
  rule-blue: "#4a6be0"
typography:
  display:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 1.8rem + 6.4vw, 7.5rem)"
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.2rem + 4.6vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  heading:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 2.4vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Neue Regrade, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
  spec:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
    fontFeature: "\"tnum\""
  spec-micro:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0.04em"
    fontFeature: "\"tnum\""
rounded:
  none: "0px"
spacing:
  px: "1px"
  "15": "15px"
  "22": "22px"
  "33": "33px"
  "66": "66px"
  "96": "96px"
  nav: "66px"
components:
  action-key-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  action-key-ink-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
  action-key-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  action-key-blue-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  action-key-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  action-key-inverse:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  action-key-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
    height: "52px"
  nav-bar:
    backgroundColor: "{colors.snowflake}"
    textColor: "{colors.ink}"
    height: "66px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.blue}"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  placeholder-frame:
    backgroundColor: "{colors.white}"
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
---

# Design System: HENZE

## Overview

**Creative North Star: "The Parts Catalogue"**

HENZE presents its work the way an industrial maker presents hardware: every element is a numbered, specified part placed on one measured 12-column grid. The page is a flat Snowflake sheet ruled with 1px Coco's Black lines; the work is the only rich object on it, set in white image fields. Labels, figures and measurements are counted in Geist Mono; everything people read is Neue Regrade. Teenage Engineering is the binding reference for layout and composition, taken as principle, never copied.

Restraint carries the identity. Corners are square, surfaces are flat, depth comes from scale and space instead of shadow. HENZE Blue is a signal, not a fill: it marks the spade, the current and focused state, and at most one feature band per page. Personality lives in precise details: the spade that steps from outline to solid as state changes, the ActionKey with its seam, the S.xx index on every section rule, placeholders that state their own ratio and target pixel size.

The system rejects the generic style-guide look of rounded swatch cards and centred headings, and the freelancer-landing-page look of pills, gradients, glass and drop shadows.

**Key Characteristics:**
- One flat Snowflake ground, Coco's Black type and 1px rules, white image fields.
- Blue at roughly 10% of any view: spade, active, focus, one band.
- Square everything: no radius, no shadow, no border thicker than 1px.
- Neue Regrade for reading, Geist Mono only for counted values.
- Spacing in five steps: 15, 22, 33, 66, 96.
- The spade, outline at rest and solid when active, is the state vocabulary.

## Colors

Four brand colours from the HENZE board in a 70 / 20 / 10 balance (Snowflake and White / Coco's Black / HENZE Blue), plus six derived support values that exist only to give text and rules legible contrast on each surface.

### Primary
- **HENZE Blue** (#1440d5): the spade, the current nav item, the focus ring, the ActionKey arrow cell on hover, text selection, link arrows, and at most one statement band per page (`surface-blue`). White on it reads 7.7:1; Blue on Snowflake reads 6.8:1. This value is sampled from the brand artwork and is provisional: the official spec is still owed before production.

### Neutral
- **Snowflake** (#f2f0f0): the canvas, most of every page, the nav bar. Ink on it reads 15.3:1.
- **Coco's Black** (#1a1a1a): type, structural 1px rules (section starts, project spec lines), the footer and dark bands (`surface-ink`). White on it reads 17.4:1.
- **White** (#ffffff): image fields and placeholders, the brand lockup field, reversed type on Black and Blue.
- **Blue Tint** (#d0d9f7): the brandmark's pale fill and secondary text on Blue (5.5:1); the grid diagram's column fill.
- **Quiet Rule** (#d9d7d7): row dividers inside a section on Snowflake or White. Structure only, never text.
- **Muted** (#666464): secondary text on Snowflake (5.2:1) and White (5.9:1).
- **Muted Dark** (#9b9999): secondary text on Coco's Black (6.1:1).
- **Rule Dark** (#3a3939): 1px structure on Coco's Black.
- **Rule Blue** (#4a6be0): 1px structure on HENZE Blue.

### Named Rules
**The Signal Rule.** Blue is a signal, not a surface. It marks the spade, the current and focused state, and owns at most one band per page. Two blue ActionKeys in one view is one too many.

**The Surface Pairs Rule.** Each surface brings its own secondary-text and rule colour (`--surface-muted`, `--surface-rule`): Muted and Quiet Rule on Snowflake and White, Muted Dark and Rule Dark on Black, Blue Tint and Rule Blue on Blue. Never carry one surface's grey onto another.

## Typography

**Display Font:** Neue Regrade variable, 300–800 (with ui-sans-serif, system-ui)
**Body Font:** Neue Regrade
**Label/Mono Font:** Geist Mono 400 (with ui-monospace, SFMono-Regular, Menlo)
**Display slot:** `--font-display` resolves to Liebling when its files are added, and falls back to Neue Regrade until then. Liebling is not on hand; the slot is wired but empty.

**Character:** One grotesque does all the talking, tight and heavy at display sizes, open at reading sizes. Mono is the measuring instrument: small, uppercase, tabular, never a headline or a paragraph. Neue Regrade has no tabular figures, which is why counted values move to Mono.

### Hierarchy
- **Display** (500, 56–120px fluid, 0.92, −0.04em): the one oversized statement per page, such as the hero title.
- **Statement** (500, 40–88px fluid, 0.98, −0.035em): the large line in a full-width Blue or Black band (`text-statement`).
- **Heading** (500, 34–52px fluid, 1.04, −0.025em): section headings beside the rail; mobile menu links.
- **Title** (500, 28px, 1.12, −0.015em): sub-heads inside a section, featured project titles.
- **Lead** (400, 21px, 1.4): section intros and summaries, at most 38rem wide; supporting project titles at 500.
- **Body** (400, 17px, 1.55): running text, left aligned, max 38rem (about 68ch).
- **Small** (400–500, 14px, 1.4): captions, list descriptions, spec-list values.
- **Label** (500, 14px, +0.02 to +0.04em, uppercase): nav links and ActionKey labels.
- **Spec** (Geist Mono 400, 12px, 1.4, +0.02em, uppercase, tabular): numbers, dates, ratios, file sizes, section indices.
- **Spec micro** (Geist Mono 400, 11px, 1.35, +0.04em, uppercase, tabular): placeholder labels, figure notes, swatch metadata.

Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.

### Named Rules
**The Mono Measures Rule.** Geist Mono appears only where a value is counted or catalogued: P—001, 2026, 16:9, 2400 × 1350, S.04. Words people read are never set in Mono.

**The One Display Rule.** Display size is for one statement per page. Everything else steps down to Heading or below.

## Layout

A 12-column grid (`grid-12`) inside a 1440px page (`page`) with fluid gutters of `clamp(20px, 4.6vw, 66px)`. Columns collapse to 8 at 768–1023px and 4 below 768px; the column gap is 15px on mobile and 22px from 768px.

Every section is the same catalogue unit (`Section`): 66px top and bottom padding on mobile, 96px from 1024px, a 1px top rule in the surface's rule colour, then a 3-column rail holding the section index and name beside the heading, with content from column 4. Below 1024px the rail collapses to a ruled header line showing only the index.

Spacing comes from five steps exposed as Tailwind utilities (`p-15`, `gap-22`, `mt-33`, `pt-66`, `pb-96`): 15 inside groups (label to value, image to caption), 22 between related items, 33 between groups in a section, 66 for nav height and heading-to-content, 96 for desktop section padding. Small optical values (6px, 8px, 11px) appear only inside components for alignment.

Running text holds a 38rem measure (`--container-measure`). Compositions are asymmetric and grid-locked: a full-width feature followed by unequal supporting columns in mixed ratios, never a uniform card grid. Images fill their cells edge to edge; a full-bleed 21:9 moment breaks out of the gutter with a negative margin.

Breakpoints are Tailwind defaults: 640px (sm, used for hero and lockup adjustments), 768px (md, 8 columns, desktop nav), 1024px (lg, 12 columns, side rail).

## Elevation & Depth

Flat by construction. The theme resets `--radius-*` and `--shadow-*` to nothing, so no radius or shadow utility exists. Depth is conveyed only by surface change (Snowflake, White, Black, Blue fields butting edge to edge), by 1px rules, and by scale. Swatch and motion grids are built from `gap-px` over an Ink background, so their dividers are true 1px lines rather than borders.

### Named Rules
**The Flat Sheet Rule.** No shadow, glass, blur or gradient fill on any surface, at rest or in any state. Hover changes colour, fill or position, never elevation.

## Shapes

Square everywhere: 0px radius on controls, frames, fields and panels. Borders are 1px only. The 2px Blue focus outline is the only line heavier than 1px, and it is an outline, not a border.

The spade is the system's one recurring silhouette: a mitred, angular arrow form traced on a 200-unit grid (stroke 8.25, miter joins), with four variants: brandmark (Blue outline, Blue Tint fill), solid (Blue), mono (currentColor) and line (outline in currentColor). Utility icons match it: a 16-unit grid, 1.5 stroke, square caps, mitred joins, currentColor only (ArrowRight, ArrowUpRight, ArrowUp, Menu, Close).

Placeholders mark their corners with 9px registration ticks and a centred 22px crosshair, like a print proof.

## Components

### ActionKey (signature control)
A key on a hardware panel: a label cell and a square arrow cell joined by a 1px seam.
- **Shape:** square, 52px tall; label cell 22px horizontal padding; arrow cell 52 × 52 with a 1px left seam.
- **Label:** Neue Regrade 500, 14px, uppercase, +0.02em.
- **Tones:** Ink (default; Ink field, White label), Blue (one per view; Blue field, White label), Outline (transparent, Ink border and label), Inverse (White field, Ink label, for dark surfaces).
- **Hover / Focus:** only the arrow cell changes, in 140ms: Blue on Ink, Outline and Inverse; Ink on Blue. The arrow advances 3px in 260ms on expo-out. Focus shows the global 2px Blue ring at 3px offset, White on Black and Blue surfaces.
- **External:** ArrowUpRight replaces ArrowRight and the link opens in a new tab.
- **Disabled (`ActionButton`):** Quiet Rule border, transparent field, Muted label, no hover, arrow holds still.

### TextLink
Inline navigation. A 1px currentColor underline draws in from the left on hover, focus and `aria-current` (260ms expo-out). An optional 14px Blue arrow trails it and moves 2px on hover; external links always show ArrowUpRight.

### Navigation
- **Bar:** sticky, 66px, Snowflake, 1px Quiet Rule bottom border. Lockup (28px spade) at left, an optional Mono descriptor from 1024px, links at right from 768px.
- **Links:** Label style (14px, 500, uppercase, +0.04em). Hover turns the link Blue.
- **NavSpade live state:** a 12px spade before each link is hidden at rest, appears as a Blue outline on hover or focus, and fills solid when the item is current (`aria-current`, `data-active`; Blue text). Stroke is optically thickened at UI sizes (20 under 16px, 16 above); the shape is unchanged. In-page `#` items track the visible section by scroll-spy.
- **Mobile (<768px):** a Menu key (44px tall, label plus 16px icon) opens a fixed full-height ruled index: Heading-size links with an 18px NavSpade and a Mono number, Ink top rule, Quiet Rule rows, solid submark at the foot. Content outside the header goes inert, focus moves to the first link, Escape closes and returns focus.
- **Skip link:** first focusable element, Blue field, White Mono label.

### Section and SectionLabel
The catalogue page unit (see Layout). `SectionLabel` is the section's identifier on its top rule: a 12px solid spade (Blue on Snowflake and White; White on the Blue and Ink surfaces) plus the index in Spec (S.01, S.02), with the section name in the surface's muted colour under it in the desktop rail. It carries only an index and a name.

### SpecList
Definition rows: key in Spec, surface-muted, value in Small; columns `minmax(7rem, 1fr) 2fr`; 11px vertical padding; 1px surface rules above and between.

### ProjectCard (catalogue entry)
Not a card: no box and no background. A ratio-locked Frame sits on the page with a ruled spec line under it: 1px Ink top rule, then number (Spec, Muted), title (Title for feature, Lead 500 for support), year (Spec, Muted), and discipline (Small, Muted) on a second line. All information is visible without hover. Hover: the image scales 1.025 over 600ms, an alternate image fades in on hover-capable pointers, number and title turn Blue, and a Blue ArrowUpRight slides in 4px.

### Frame and Placeholder
`Frame` is the one image container: square, unframed, White behind, `overflow: hidden`, locked to 16:9, 3:2, 4:5, 1:1 or 21:9 so nothing shifts on load. `Placeholder` is a White (or Ink) field with corner registration marks, a centred crosshair, "Placeholder" and the ratio in Spec micro at the top, and the note plus the target size (for example 2400 × 1350 px) at the bottom. It is announced as an image with its ratio and note. Images render through next/image with `object-cover`.

### Caption
A figure index (Spec) plus text (Small, surface-muted) 15px under the image.

### Footer
`surface-ink`: Coco's Black, White type, 34px lockup with the solid submark, Index and Contact columns under Mono labels in Muted Dark, `link-draw` links, a Rule Dark top rule over the copyright line, and a Back to top link whose arrow lifts 2px on hover. Contact email and social links are open: with no email set (`CONTACT_EMAIL` undefined) the Contact column shows "Email pending confirmation" in Spec, Muted Dark, instead of a mailto link, and socials render nothing until supplied.

### Surfaces
Four fields, each with its own muted and rule pair: Snowflake (default), White, Ink (`surface-ink`) and Blue (`surface-blue`). Focus rings turn White on Ink and Blue.

### Brand marks
`Lockup` sets the spade and the outlined wordmark (Neue Regrade 600, +0.12em, as vector paths so it never falls back) at measured proportions: wordmark cap height 0.463 × spade height, ink-to-ink gap 0.22 × spade width. Size is the spade height. Exported SVGs live in `public/brand/` (lockup, lockup-reversed, logotype, brandmark, submark, spade-black, spade-white). The spade trace and the wordmark are approved traces from the brand board and still need checking against master artwork.

### Motion
Tokens: `--ease-out` cubic-bezier(0.16, 1, 0.3, 1) for arrivals; `--ease-in-out` cubic-bezier(0.65, 0, 0.35, 1) for panels and the loader; `--duration-fast` 140ms (colour, underline), `--duration-base` 260ms (arrows, spade fill and turn), `--duration-slow` 600ms (image scale).
- **SpadeState:** outline at rest; on hover or focus of its group it fills solid and turns a quarter (90°) in 260ms.
- **SpadeLoader:** a 22px Blue solid spade steps through quarter turns with holds between (`spade-step`, 2.4s, ease-in-out), plus a Spec label, in a `role="status"` wrapper. It animates only under `motion-safe`.
- **Reduced motion:** a global rule collapses every animation and transition to 0.01ms and smooth scrolling is enabled only under `no-preference`. State still reads because it is carried by colour and fill, not movement.
- **Specified for the site build, not yet built:** page changes fade opacity 0 → 1 over 260ms (no slides, no wipes); section headings and images reveal once with a 12px rise (never body text, never scroll-jacked). No component implements these yet.

## Do's and Don'ts

### Do:
- **Do** keep blue to about 10% of a view: the spade, the current and focused state, the arrow cell on hover, and at most one Blue band per page.
- **Do** use only the five spacing steps (15, 22, 33, 66, 96) between elements; reserve 6, 8 and 11px for alignment inside components.
- **Do** set every counted value (numbers, dates, ratios, sizes, indices) in Spec or Spec micro, uppercase and tabular.
- **Do** separate with 1px rules in the surface's own rule colour: Ink for section starts and spec lines, Quiet Rule for rows inside a section.
- **Do** carry state with the spade: hidden or outline at rest, solid when active, so it still reads with reduced motion.
- **Do** use ActionKey for primary actions and TextLink for inline navigation; one Blue ActionKey per view.
- **Do** hold every image to a listed ratio inside a Frame, and use a labelled Placeholder stating its ratio and target size until real work exists.
- **Do** switch from the outline brandmark to the solid submark below 28px; the solid spade works down to 12px as a UI marker.
- **Do** keep secondary text at AA on its own surface: Muted on Snowflake and White, Muted Dark on Black, Blue Tint on Blue.

### Don't:
- **Don't** round a corner or add a shadow, glass or blur. The theme has no radius or shadow tokens on purpose.
- **Don't** use colour gradients. (The 1px underline drawn with a `linear-gradient` in `link-draw` is a solid line, not a gradient.)
- **Don't** draw a border thicker than 1px; the 2px focus outline is the only heavier line.
- **Don't** use pills, rounded swatch cards, uniform card grids or centred headings.
- **Don't** set headlines or paragraphs in Geist Mono, or counted values in Neue Regrade.
- **Don't** fill a full-width band with Blue more than once per page; beyond that band, Blue fills only small parts (a Blue ActionKey, a panel presenting the reversed logotype).
- **Don't** stretch, redraw, or rotate the spade at rest, or tile it as a pattern; it repeats only as a state or index marker.
- **Don't** place the spade on a photograph.
- **Don't** use the orange board variant or the old HENZE.MOV mark.
- **Don't** hide essential information behind hover: every project card shows number, title, year and discipline at rest.
- **Don't** publish a disciplines list, contact email, social links or project imagery that has not been supplied.
