---
name: Concurrente · Promoción
description: Study site for the Programación Concurrente promotion exam, framed as a Marey graphic timetable.
colors:
  paper: "#f2f4ef"
  paper-deep: "#e6eae2"
  ink: "#14171a"
  ink-soft: "#3b444c"
  grid: "#c7cec3"
  grid-strong: "#9aa597"
  p1-cobalt: "#2546c8"
  p2-signal-red: "#d7362b"
  p3-green: "#1e8a5a"
  p1-wash: "#dde3f6"
  p2-wash: "#f6dcd8"
  p3-wash: "#d8ece2"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 1.4rem + 5.2vw, 5.6rem)"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.01em"
  heading:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.6vw, 2.45rem)"
    fontWeight: 760
    lineHeight: 1.08
    letterSpacing: "0.005em"
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.06em"
  body:
    fontFamily: "Source Serif 4 Variable, Source Serif 4, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: "0em"
  code:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  tab: "2px"
  code: "3px"
spacing:
  rail: "15.5rem"
  measure: "68ch"
  margin-note: "12.5rem"
components:
  exam-chip:
    backgroundColor: "{colors.p2-signal-red}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.tab}"
    padding: "0.05rem 0.38rem"
  note-tab:
    backgroundColor: "{colors.p1-cobalt}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    padding: "0.12rem 0.5rem"
  code-block:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    padding: "1rem 1.15rem"
---

# Design System: Concurrente · Promoción

## Overview

The whole site is a **Marey graphic timetable**, the kind where stations run down the side, time runs across, and each train is a line. In this world, a process is a train. A sloped segment means the process executes, a flat one means it waits, crossings are interleaving, and a shaded station is a barrier.

The world owns the frame: the masthead timetable, the line diagram in the rail, the section stations, and how tables, callouts and stamps are set. The reading column stays calm, in a serif reading face at 68ch on cool timetable paper.

Key characteristics:

- Paper with a faint vertical time grid, fixed to the viewport.
- Hairline rules everywhere, with a 2–3px ink rule opening every major block.
- Condensed grotesk in caps for the frame. Serif for reading. Mono only for code.
- Colour means a process, never decoration.

## Colors

### Primary

- **Signal red `#d7362b`** is P2. It is also the exam stamp ("Tomado en"), the current station, and barrier labels.

### Secondary

- **Cobalt `#2546c8`** is P1, links, the "Para el examen" callout and ordered-list numerals.

### Tertiary

- **Green `#1e8a5a`** is P3, the "Truco" callout and the arrival dots of the Butterfly diagram.

### Neutral

- **Paper `#f2f4ef`** is the ground.
- **Paper deep `#e6eae2`** is the ground for code.
- **Ink `#14171a`** is text and rules.
- **Ink soft `#3b444c`** is secondary text.
- **Grid `#c7cec3`** and **grid strong `#9aa597`** are hairlines, the time grid and pending stations.

### Named Rules

- **The Branch Rule.** Every saturated colour is a process line or a state. No gradients, no decorative tints. Washes (`*-wash`) only fill the surface behind their own colour.

## Typography

### Hierarchy

| Role | Face | Setting |
|---|---|---|
| Display | Archivo, width 62% | Uppercase, weight 850, home hero only |
| Station number | Archivo, width 62% | Weight 850, signal red |
| H2 | Archivo, width 68% | Uppercase, weight 760 |
| H3 and H4 | Archivo, width 82–90% | Sentence case, weight 700 |
| Labels and tabs | Archivo, width 70–74% | Uppercase, weight 800, tracking 0.06em, tabular numerals |
| Body | Source Serif 4, optical sizing | 17px / 1.62, measure 68ch |
| Code | JetBrains Mono | Only for code and inline code |

### Named Rules

- **Timetable numerals.** Every number in the frame uses `tabular-nums`.

## Layout

- **Class page:** a 15.5rem sticky rail plus the main column. The main column holds the masthead (running head, Marey chart, then title block), and below it the prose at 68ch. At ≥1240px a 12.5rem margin-note lane holds the "Tomado en" stamps, and code blocks extend into that lane.
- **Below 960px:** the rail collapses into a horizontal row of station discs.
- **Below 640px:** charts and the Butterfly diagram scroll horizontally instead of shrinking illegibly.

## Elevation & Depth

Flat. There are no shadows. Depth comes from rules: a 2–3px ink rule over a block, 1px hairlines between rows.

## Shapes

Square. A 2–3px radius only on stamp chips and inline code. Circles are reserved for stations and train dots.

## Components

### Navigation

The rail line diagram: dashed track, solid track through classes that exist, a ring per station, and the current station filled in signal red. The current class expands into its section list. A red train dot slides to the section being read; it follows live scroll and nothing is persisted.

### Chips

The exam stamp: a red rule, the "Tomado en" label and red date chips. It hangs in the margin lane with a dashed leader. When it scrolls in, it is revealed with a clip-path wipe.

### Cards / Containers

Callouts (`Note`) carry a coloured tab on a 2px top rule over a wash. There are no cards.

### Signature Component

`MareyChart`: SVG timetable, with stations as horizontal hairlines and time as vertical hairlines. Process lines draw in with `stroke-dashoffset` (1.7s, staggered 260ms). The legend sits above the chart.

## Do's and Don'ts

### Do:

- Draw a new class's masthead as a timetable of that class's mechanism.
- Mark every exam-frequent topic with an `Exam` stamp that carries the real dates.
- Animate diagrams once, on entry, in the order of the explanation.

### Don't:

- Don't add colours that do not name a process or state.
- Don't set running text or headings in mono.
- Don't use cards, eyebrow kickers or offset shadows.
