---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/clases/[slug].astro"]
---

# Surface: study site (home + class pages)

Mode: read. Single student preparing for the Programación Concurrente promotion exam. They reread one class per session, mostly at a desk and sometimes on a phone. Scope: home index plus one page per class (MDX). Read-only animated reading: no quizzes and no saved progress.

## Direction contract

THESIS: Concurrency is a timetable. Every class is framed by a Marey graphic timetable: processes are train lines over a time grid, and they cross (interleaving), wait and meet (barriers). It refuses the default docs site, with its sidebar, indigo accent and cards.

OWN-WORLD: Cool timetable paper `#F2F4EF`, ink `#14171A` and hairline grid `#C7CEC3`. The only colours are branch inks, and each one has a meaning:
- cobalt `#2546C8` is P1;
- signal red `#D7362B` is P2, and also the "tomado en examen" stamp;
- green `#1E8A5A` is P3.

Faces:
- Archivo condensed, with tabular numerals, for the frame and the headings;
- Source Serif 4 for the reading column;
- JetBrains Mono only for code.

Ruled hairline tables carry a small ink tab.

STORY: The reader lands, sees which class they are at on the line and which topics past exams asked, reads calmly, and leaves knowing the next class.

FIRST VIEWPORT:
- Class page: a left rail with the line diagram of stations 01–10 and the current station marked as the platform. At the top, a full-width animated Marey chart in which P1 and P2 draw, cross and meet at a barrier station. Below it, the class title in condensed caps and the summary, with the "Tomado en" stamps in the right margin.
- Home: the same chart as the masthead, then the station list for the 10 classes. Done classes are solid, upcoming ones dashed.

FORM: grounded candidate 5 of 7 (Marey graphic timetable). seed:6cf3b9c16434162b
Raises:
- tensegrity: margin notes with leader lines;
- datamatics: total palette commitment;
- japanese-high-density: hairline table system;
- cutting-bench: the rail marks where you are. It is live scroll position, not persisted, because the user declined saved progress.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
