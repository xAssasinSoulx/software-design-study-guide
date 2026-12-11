# Software Design Study Guide

Interactive study guide for York University **LE/EECS 3311 A Software Design (Fall 2026, Prof. Song Wang)**.

The final exam is **Saturday 12 December 2026, 14:00–16:00 America/Toronto**, LAS C, closed book, 120 minutes, worth 40%. About 10% is multiple choice (5–10 questions) and about 90% is written (3–5 questions). Those logistics come from the Fall 2026 review slides. The Winter 2022 sample (3 hours, TC AVIVA) is the question bank, not the sitting.

## Run it

Use Node.js 22 or newer.

```bash
npm ci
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
- Flashcards (space to flip, 1 again, 2 known after reveal, due review and retry decks)
- Search on `/` or Cmd/Ctrl+K
- Labs: test prioritization (sample Q3), CFG coverage (sample Q4 plus slide snippets), JML contracts (sample Q5), pattern identifier with the Visitor diagram (sample Q6), and input-space partitions
- Walkthrough of every Winter 2022 sample question, with the posted solution and a fresh variant
- JML cheat sheet matching the exam formula sheet

## GitHub Pages

`.github/workflows/deploy.yml` builds the site and deploys the `dist` folder with GitHub Pages actions. Push `main` to `xassasinsoulx/software-design-study-guide` after enabling Pages from GitHub Actions.

Content is taken from the Fall 2026 syllabus, lectures, labs, the Winter 2022 sample and its solution, and the review slides. Where a posted key and a careful trace disagree (the exponentiation branch fraction is written as 1/6; the node path takes four of the six decision outcomes), both are shown.

## Study workflow and review notes

Start with a **10-question focus session**: mistakes first, then unseen questions. Finish the session to see explanations and retry only missed questions. Follow this with a written comparison, then a lab; quiz progress is not a predicted exam grade.

- Flashcards require a reveal before rating and finish with a retry deck. Due reviews use 1/3/7-day intervals; “Again” schedules a 10-minute review. Old saved cards remain compatible and start due.
- The CFG lab can collect several inputs into a test suite and show the decision outcomes still missing. Counts use only edges present in the graph. The exponentiation snippet is traced as printed, including its incorrect result for exponent zero.
- The mock contains its own matrix and numbered CFG. Answers persist across reloads, lock on submission/expiry, and written scores are explicitly self-assessed. Discarding asks for confirmation.
- Search supports keyboard focus containment, Escape, and focus restoration. Progress survives malformed storage; blocked storage produces a visible warning instead of breaking the app.

### Content confidence

The course slides, syllabus, and original sample PDFs are **not included in this repository**. Course-specific logistics and historical-key quotations remain transcriptions, not independently authenticated source documents; confirm the sitting and scope in the course portal.

Technical corrections distinguish **branch coverage (4/6 for the sample trace)** from the conflicting transcribed 1/6. The heap JML exercise is explicitly a historical-key comparison: its array bounds, heap indices/direction, and `contains` formula are not endorsed as a sound contract. The search contract now constrains result bounds and sortedness. The cheat sheet explains pre-state array expressions and duplicate preservation.

Primary references used for the JML corrections: [OpenJML pre-state expressions](https://www.openjml.org/tutorial/OldAndOrdering), [loop specifications](https://www.openjml.org/tutorial/Loops), and [frame conditions](https://www.openjml.org/tutorial/FrameConditions). Examples are instructional and have not been proved with OpenJML.

Pull requests run unit tests, a TypeScript/production build, and Playwright browser regressions. Deployment also runs unit tests before publishing.

Run browser checks locally with `npx playwright install chromium` followed by `npm run test:e2e`. To use an installed Chrome instead, run `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`. The suite covers quiz completion, flashcard scheduling and keyboard use, mock persistence/expiry, blocked storage, coverage suites, search focus, and mobile widths.

The review also corrected Abstract Factory consistently across notes, quizzes, comparisons, and flashcards, and clarified Java file-name and overload rules. References: [Abstract Factory](https://refactoring.guru/design-patterns/abstract-factory), [JLS top-level declarations](https://docs.oracle.com/javase/specs/jls/se25/html/jls-7.html#jls-7.6), [JLS overloading](https://docs.oracle.com/javase/specs/jls/se25/html/jls-8.html#jls-8.4.9).
