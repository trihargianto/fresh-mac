---
name: Fresh Mac
description: A calm daylight page that writes one Homebrew command for everything a new Mac needs.
colors:
  pill-black: "#000000"
  pill-text: "#f8f8f8"
  daylight-ground: "#fbfaf6"
  paper: "#ffffff"
  wash: "#f3f1eb"
  window-chrome: "#f8f7f3"
  ink: "rgb(0 0 0 / 0.86)"
  ink-solid: "#1c1b19"
  ink-secondary: "#6e6c66"
  ink-tertiary: "#9a978f"
  hairline: "#e7e4dc"
  hairline-strong: "#d6d2c8"
  failure-red: "#c2412d"
typography:
  display:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(40px, 5.4vw, 62px)"
    fontWeight: 300
    lineHeight: 1.04
    letterSpacing: "-0.04em"
    fontVariation: "'opsz' 60"
  headline:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(34px, 4.4vw, 48px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.04em"
    fontVariation: "'opsz' 60"
  title:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "34px"
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: "-0.035em"
    fontVariation: "'opsz' 48"
  title-small:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "26px"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.03em"
    fontVariation: "'opsz' 36"
  wordmark:
    fontFamily: "Source Serif 4, Iowan Old Style, Georgia, serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontVariation: "'opsz' 30"
  body-lead:
    fontFamily: "Geist, -apple-system, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Geist, -apple-system, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geist, -apple-system, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  caption:
    fontFamily: "Geist, -apple-system, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    fontFeature: "'tnum'"
  command:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  pill: "999px"
  sheet: "24px"
  panel: "20px"
  window: "14px"
  item: "12px"
  code: "6px"
  icon: "22%"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  gutter: "28px"
  gutter-narrow: "18px"
  section: "88px"
  chapter: "140px"
  measure: "1120px"
components:
  button-primary:
    backgroundColor: "{colors.pill-black}"
    textColor: "{colors.pill-text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "50px"
    padding: "0 26px"
  button-primary-hover:
    backgroundColor: "#2a2926"
  button-primary-compact:
    backgroundColor: "{colors.pill-black}"
    textColor: "{colors.pill-text}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 18px"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-solid}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "50px"
    padding: "0 26px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "40px"
    padding: "0 18px"
  button-quiet-hover:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink-solid}"
  button-small:
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0 14px"
  add-control:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-solid}"
    rounded: "{rounded.pill}"
    size: "36px"
  add-control-picked:
    backgroundColor: "{colors.pill-black}"
    textColor: "{colors.pill-text}"
  mix-segment:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 16px"
  mix-segment-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-solid}"
  nav-pill:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "6px"
  nav-count:
    backgroundColor: "{colors.pill-black}"
    textColor: "{colors.pill-text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 6px 0 16px"
  nav-search:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink-tertiary}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
  terminal-window:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.window}"
    padding: "20px 24px 18px"
  terminal-window-bar:
    backgroundColor: "{colors.window-chrome}"
    textColor: "{colors.ink-tertiary}"
    height: "38px"
    padding: "0 14px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 16px"
  setup-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-solid}"
    rounded: "{rounded.pill}"
    padding: "5px"
  picks-panel:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    width: "400px"
  modal-sheet:
    backgroundColor: "{colors.daylight-ground}"
    rounded: "{rounded.sheet}"
    padding: "36px 36px 32px"
    width: "720px"
  toast:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-solid}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 18px"
  icon-tile-paper:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.icon}"
  icon-tile-ink:
    backgroundColor: "{colors.ink-solid}"
    textColor: "{colors.pill-text}"
    rounded: "{rounded.icon}"
---

# Design System: Fresh Mac

## Overview

**Creative North Star: "Calm Daylight"**

Fresh Mac is a quiet morning page. A warm daylight ground, a short light serif sentence, a white macOS-style Terminal window holding the visitor's command, and one black pill that copies it. Everything else steps back: secondary actions are text pills, lists are hairline rows, and the only colour on screen belongs to real app icons and the window's traffic-light dots.

Density is low and centred at the top, then settles into a measured editorial column (1120px) for the catalog and the how-it-works chapter. Things that float over the page (the nav pill, the Terminal window, the Your Mac pill and its popup, the toast, the app sheet) are white paper with a soft warm shadow; everything in the flow is flat and separated by hairlines. Motion is short and exponential: the command settles from a soft blur when it changes, and an opened app's icon flies from its row into the sheet.

The world explicitly refuses the reference product it grew past: no three-column card grid, no dark floating bottom bar with an icon strip, no "Best X for Mac" section links.

**Key Characteristics:**
- Warm off-white ground with white paper surfaces and warm grey hairlines.
- Source Serif 4 at weight 300 with tight negative tracking for every heading.
- Geist for all interface text; Geist Mono only for text that gets pasted into Terminal.
- Fully round pills for every control; one solid black pill carries the main action.
- No accent hue: picked and selected states are ink.
- Real app icons, with bare marks seated on a paper or ink tile.

## Colors

A neutral daylight palette with no accent: warm paper tones, three steps of ink, and black for the one action that matters.

### Primary
- **Pill Black** (pill-black): the solid fill of the main action (Copy command, Add to your Mac), the Your Mac count in the nav, the checked installer switch, and the picked add control. Text on it is **Pill Text** (pill-text), a near-white that keeps the black from glaring.

### Neutral
- **Daylight Ground** (daylight-ground): the page itself and the app sheet's surface. Also the browser theme colour.
- **Paper** (paper): every floating surface: nav pill, Terminal window, Your Mac pill and popup, toast, chips, outline buttons, paper icon tiles.
- **Wash** (wash): recessed fills: the mix control track, the nav search field, quiet-button hover, inline code, the lifted icon slot left behind during the morph.
- **Window Chrome** (window-chrome): the Terminal window's title bar and the popup row hover.
- **Ink** (ink): body text at 86% black.
- **Ink Solid** (ink-solid): headings, names, active text, focus rings, text selection, and the ink icon tile.
- **Ink Secondary** (ink-secondary): leads, blurbs, quiet buttons, unselected mixes.
- **Ink Tertiary** (ink-tertiary): meta lines, the window title, the shell prompt, placeholders, step numbers.
- **Hairline** (hairline): every divider and the border of every paper surface.
- **Hairline Strong** (hairline-strong): outline button and add-control borders, the unchecked switch track, the scrollbar thumb.

### Status
- **Failure Red** (failure-red): only a copy that failed. The button turns red with white text until it resets.

### Named Rules
**The Ink Picks Rule.** Selected and picked states are drawn in ink or black, never in a hue. Colour on the page belongs to app icons, the traffic-light dots and a failed copy, nothing else.

**The One Copy Rule.** Exactly one black Copy pill is visible at a time. The Your Mac pill's Copy folds away while the page's own command is on screen.

## Typography

**Display Font:** Source Serif 4 (with Iowan Old Style, Georgia)
**Body Font:** Geist (with -apple-system, system-ui)
**Mono Font:** Geist Mono (with ui-monospace, SF Mono, Menlo)

**Character:** A light, optically sized serif speaks in short sentences; a plain grotesque does the work. The contrast is weight, not size: headings at 300 sit beside 500-weight interface labels.

### Hierarchy
- **Display** (300, clamp(40px, 5.4vw, 62px), 1.04): the home headline only, capped at 19ch and balanced. 38px on phones.
- **Headline** (300, clamp(34px, 4.4vw, 48px), 1.05): chapter titles ("Browse every app", "How it works"). Inner page titles use the same voice at clamp(40px, 5.6vw, 60px).
- **Title** (300, 34px, 1.1): section titles such as search results.
- **Title Small** (300, 24 to 26px, 1.15): category names, step headings, "Questions", the Your Mac popup title.
- **Wordmark** (500, 19px, 1): the Fresh Mac mark in the nav; the footer mark repeats it at 17px.
- **Body Lead** (400, 17px): the line under a page title, up to 56 to 60ch.
- **Body** (400, 15px, 1.55): running text; FAQ answers cap at 68ch.
- **Label** (500, 14px): buttons, mixes, nav links, app names at body size.
- **Caption** (400, 12 to 13px, tabular figures): counts, meta lines, the window title, fact labels.
- **Command** (Geist Mono 400, 14px, 1.7): Homebrew command lines and the installer line.

### Named Rules
**The Light Serif Rule.** Every heading is Source Serif 4 at weight 300, tracked between -0.03em and -0.04em, with its optical size set (36, 48 or 60). Only the wordmark and footer mark take 500.

**The Terminal Mono Rule.** Geist Mono appears only on text a visitor pastes into Terminal: command lines and the Homebrew installer line. Labels inside the Terminal window, counts and the empty state stay in Geist.

## Layout

The page is a single flex column. Content sits in a 1120px measure with a 28px gutter (18px under 640px, always at least the safe-area inset). The hero centres its headline, mix control and an 820px Terminal window; the sticky nav pill is also capped at 820px.

Below the fold the rhythm is chapters: the catalog starts 120px down, sections at 88px, How it works at 140px, the footer 140px after that (64, 88 and 100px on phones). Each category is a row: a sticky 250px text column (name, blurb, an "All x" arrow link) beside its list, 48px apart, divided by hairlines. Apps run two across as hairline-topped rows (40px column gap, each at least 280px). Inner pages split into the list and a sticky 380px command column.

Two breakpoints: at 900px category heads, split pages and steps stack, and the nav links hide; at 640px the gutter tightens, the mixes become one edge-to-edge scrolling row, the window's icon row hides, app rows go single column, and the app sheet docks to the bottom edge.

### Named Rules
**The Flexbox Only Rule.** Every layout is flexbox, wrapping where it needs columns. CSS grid is not used anywhere.

**The Rows Not Cards Rule.** Apps are listed as hairline-separated rows (icon, name, one line, meta, round add control), never as cards and never in a three-column grid.

## Elevation & Depth

Flat by default. In-flow content has no shadow and is separated by 1px hairlines. Shadow belongs to paper that floats over the page, and it is warm (a brown-black at low alpha) and soft, lifted from below. The nav and Your Mac pills add a frosted backdrop blur so the page reads through them; the modal backdrop is a light warm tint with a 3px blur.

### Shadow Vocabulary
- **Lift** (`box-shadow: 0 1px 2px rgb(40 32 16 / 0.05), 0 12px 32px -12px rgb(40 32 16 / 0.16)`): the sticky nav pill.
- **Lift High** (`box-shadow: 0 1px 2px rgb(40 32 16 / 0.06), 0 24px 56px -20px rgb(40 32 16 / 0.28)`): the Terminal window, the Your Mac pill and popup, the toast.
- **Sheet** (`box-shadow: 0 2px 4px rgb(40 32 16 / 0.06), 0 40px 80px -24px rgb(40 32 16 / 0.36)`): the app detail sheet only.
- **Segment** (`box-shadow: 0 1px 2px rgb(40 32 16 / 0.1), 0 2px 8px -2px rgb(40 32 16 / 0.12)`): the selected mix inside its wash track.

### Named Rules
**The Floating Paper Rule.** Only surfaces that float over the page carry a shadow: nav pill, Terminal window, Your Mac pill, popup, toast, sheet, selected mix. Anything in the document flow is flat and divided by hairlines.

## Shapes

Round and soft. Every control is a full pill (999px) or a circle: buttons, mixes, chips, the search field, the nav and Your Mac pills, the toast, the add control, the switch. Containers step down in radius as they get smaller: the app sheet at 24px (top corners only when docked on phones), the popup at 20px, the Terminal window at 14px, popup rows and the window's icon button at 12px, inline code at 6px. App icons and their tiles are rounded at 22% so a bare mark on a tile reads like a real macOS icon; the large icon on a detail page uses 24px. Every paper surface carries a 1px hairline border.

### Named Rules
**The Pill Rule.** Controls are fully round (999px or 50%). Square or slightly rounded buttons do not exist in this system.

## Components

### Buttons
Calm, tactile pills that shrink slightly on press (scale 0.97, 180ms).
- **Shape:** full pill (999px), 1px border, label weight 500.
- **Primary:** Pill Black fill, Pill Text label, 50px tall with 26px sides in the page (Copy command, Add to your Mac), 40px in the Your Mac pill. Hover lifts to a warm near-black (#2a2926).
- **Outline:** Paper fill, Hairline Strong border, Ink Solid label. Used for a picked "On your Mac" state.
- **Quiet:** no fill or border, Ink Secondary label; hover fills with Wash and darkens to Ink Solid. Carries every secondary action (Download Brewfile, Share link, Clear all, Undo).
- **Sizes:** 50px, 40px and 32px (13px label); icon buttons are square at the same heights.
- **Copy feedback:** the label swaps to "Copied" with a check for 1.8s without changing width; a failure turns the pill Failure Red for 3.2s.
- **Focus:** a 2px Ink Solid outline offset 3px, everywhere.

### Add Control
The round 36px add button at the end of every app row. Paper with a Hairline Strong border and a plus; hover darkens the border to ink; picked, it turns solid Pill Black with a check (200ms) and presses to scale 0.92.

### Mix Control
A segmented control of pills inside a Wash track with a hairline border. Unselected mixes are Ink Secondary text; the selected one is a Paper pill with the segment shadow. On phones it becomes a single scrolling row of outlined pills and the selected mix turns solid black.

### Chips
Paper pills, 36px, hairline border, Ink Secondary text; hover darkens border and text. Used only for the "other categories" row on a category page.

### Navigation
One white pill (52px, 48px on phones) floating 14px below the top edge, frosted at 92% white with the Lift shadow. Inside: the serif wordmark with its drawn mark, a Wash search field that fills the space, two quiet text links, and the Your Mac button: a flat black pill with no border, set in Geist, holding a translucent count bubble, that opens the Your Mac popup. Under 640px the wordmark collapses to its mark and the links hide.

### Terminal Window (signature)
A white macOS-style window: 14px radius, hairline border, Lift High shadow, a 38px Window Chrome title bar with the three traffic-light dots and a centred tertiary title. Inside: a heading and tabular summary, the picked apps as a row of 28px icons with a "+n" count (opens the popup), labelled command lines with a tertiary `$` prompt in Geist Mono, and the installer switch below a hairline. Package names never break at their hyphens. When the command changes it settles from a 5px blur to sharp in 240ms.

### Your Mac Pill and Popup
A white frosted pill fixed at bottom centre with a "Your Mac" label, a pick count and a chevron in a Wash circle. Its Copy and share actions slide in only after the page's own command scrolls away. The chevron opens a 400px Paper popup (20px radius, Lift High) that rises from the pill: a serif title, count, Clear all, and rows of 32px icon, name and a round remove control. The nav's Your Mac button opens the same popup, and so does a link to /#your-mac, on load or on a hash change.

### App Detail Sheet
A Daylight Ground sheet (max 720px, 24px radius, Sheet shadow) over a warm tinted, lightly blurred backdrop. The app's icon morphs from its row into the sheet with a View Transition (420ms, a slight blur mid-flight); the sheet rises in 380ms and leaves in 180ms. On phones it docks to the bottom edge.

### App Icons
Real icons at fixed sizes (28, 32, 40, 44, 96, 112px). Bare brand marks sit on a Paper tile with a hairline or an Ink Solid tile, inset to match a macOS icon's own transparent margin; tools with no icon get a drawn Terminal prompt on ink.

### Toast
A Paper pill rising 12px from the bottom-left corner (400ms) with the Lift High shadow, holding a message and small quiet buttons (Undo in bold ink, a dismiss icon).

## Do's and Don'ts

### Do:
- **Do** keep one black pill as the main action in any view, with every other action as a quiet or outline pill.
- **Do** set every heading in Source Serif 4 at weight 300 with negative tracking and its optical size.
- **Do** list apps as hairline-separated rows with a round add control, two across on wide screens.
- **Do** give shadows only to paper that floats over the page, using the warm Lift, Lift High or Sheet values.
- **Do** show real app icons, seating bare marks on a paper or ink tile at 22% radius.
- **Do** keep motion short and exponential (cubic-bezier(0.16, 1, 0.3, 1)) and drop transforms under reduced motion.

### Don't:
- **Don't** add an accent hue for selection, links or picked state; use ink.
- **Don't** use Geist Mono for anything a visitor would not paste into Terminal.
- **Don't** put a small label, eyebrow or kicker above a heading; headings stand alone.
- **Don't** lay out apps as cards or in a three-column card grid.
- **Don't** draw a dark floating bottom bar with an icon strip; the bottom pill stays white and text-led.
- **Don't** write "Best X for Mac" section links; category links read "All x" with an arrow.
- **Don't** use CSS grid; build every layout with flexbox.
- **Don't** use a double em dash in copy.
