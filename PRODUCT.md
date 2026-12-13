# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (user's choice). Static site, run locally with `npm run dev`. No deploy target set.

## Users

A single student (the author) at Facultad de Informática, UNLP. They have already passed both cursada midterms of Programación Concurrente (shared memory and distributed memory). They are now preparing for the theoretical promotion exam, which exempts them from the final. They study alone, in focused sessions at a desktop, and also review on a phone.

## Product Purpose

A study site that turns the promotion-exam lessons into a reading experience that feels alive instead of static. Each section is one class (clase) that matches one theory PDF (Teoría 1 to 10). Classes are added progressively as the tutoring advances. Success means the student can reread a class quickly, find the high-frequency exam topics at a glance, and stay engaged while reading.

## Positioning

The content is a tutor's explanation written for this specific exam. Each concept goes from the problem to the idea, to an analogy, to a worked example. Topics that past promotion and final exams have asked are flagged with their dates, taken from `promocion/Recopilación de Promo y Finales.pdf`. It is not a copy of the slides.

## Operating Context

- Source material lives in `../../teoricos/` (Teoría PDFs) and `../../bibliografia/` (Andrews, Grama).
- Past exam questions live in `../Recopilación de Promo y Finales.pdf`.
- Content is written in Spanish (Rioplatense voice, as given in the tutoring sessions). Code is written in the cátedra's pseudocode: `co/oc`, `<await>`, `process`, `P/V`, and similar.
- New classes are appended over time. Adding a class must be cheap: one content file per class.

## Capabilities and Constraints

- Mode: read-only animated reading. The user chose "Solo lectura animada", so there are no quizzes, no interactive simulators and no saved progress.
- Required: animations, transitions and effects so the site does not feel static.
- Required: the same explanations given in the tutoring sessions, carried over faithfully.
- Content includes tables, pseudocode blocks, ASCII diagrams (for example the Butterfly Barrier for N=16), callouts, and closing practice questions.

## Evidence on Hand

- Clase 1 and Clase 2 tutoring text, from the session of 2026-12-05/06.
- Exam-frequency data, taken from the promotion and finals compilation.

## Product Principles

1. Comprehension first: motion must never hide or delay the text the student needs.
2. Exam relevance is visible: frequently asked topics are marked, with their exam dates.
3. One class equals one section: progressive and easy to extend.
4. Faithful to the cátedra: the notation and definitions match the course material.

## Accessibility & Inclusion

Respect `prefers-reduced-motion`: content must stay fully readable with animations off.
