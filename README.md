# Software Design Study Guide

Interactive study guide for York University **LE/EECS 3311 A Software Design (Fall 2026, Prof. Song Wang)**.

The final exam is **Saturday 12 December 2026, 14:00–16:00 America/Toronto**, LAS C, closed book, 120 minutes, worth 40%. About 10% is multiple choice (5–10 questions) and about 90% is written (3–5 questions). Those logistics come from the Fall 2026 review slides. The Winter 2022 sample (3 hours, TC AVIVA) is the question bank, not the sitting.

## Run it

```bash
npm install
npm test
npm run build
npm run dev
```

The app is a static React + TypeScript + Vite + Tailwind site. Routing is hash-based, and `base` is `./`, so it can be hosted at `https://xassasinsoulx.github.io/software-design-study-guide/`. Progress (XP, streak, quiz results, card boxes, theme) is stored in `localStorage`.

## What is inside

- Dashboard with the exam countdown, review-slide topics, and mastery per module
- Notes for OOP, JUnit, UML, SOLID, creational / structural / behavioural patterns, process and architecture, testing, control flow, JML, and a lower-priority agents module for weeks 9–12
- Quiz arena (180+ questions), a missed-question deck, and a 120-minute mock final
- Compare-these drill in the style of sample question 2
- Flashcards (space to flip, arrows to move, 1 again, 2 known)
- Search on `/` or Cmd/Ctrl+K
- Labs: test prioritization (sample Q3), CFG coverage (sample Q4 plus slide snippets), JML contracts (sample Q5), pattern identifier with the Visitor diagram (sample Q6), and input-space partitions
- Walkthrough of every Winter 2022 sample question, with the posted solution and a fresh variant
- JML cheat sheet matching the exam formula sheet

## GitHub Pages

`.github/workflows/deploy.yml` builds the site and deploys the `dist` folder with GitHub Pages actions. Push `main` to `xassasinsoulx/software-design-study-guide` after enabling Pages from GitHub Actions.

Content is taken from the Fall 2026 syllabus, lectures, labs, the Winter 2022 sample and its solution, and the review slides. Where a posted key and a careful trace disagree (the exponentiation branch fraction is written as 1/6; the node path takes four of the six decision outcomes), both are shown.
