# COMP 7650 Data Mining — Revision App (plain HTML)

A standalone, no-build revision site mirroring the NLPNLLM revision app. Just open any `.html` file in your browser — no `npm install`, no server.

## Files

| File | Purpose |
|---|---|
| `summary.html` | **Concept cards** grouped by 6 clusters (Data, Classification, Association, Clustering, Outliers, Graph) — definition + key formula + worked numeric example for each. |
| `formulas.html` | One-page **formula reference** for the 3-hour closed-book exam. |
| `flashcards.html` + `flashcards.js` | ~70 click-to-flip term → definition cards with cluster filter and shuffle. |
| `quiz.html` + `quiz-questions.js` | 60 MCQs with shuffled options, instant feedback, explanations, lifetime stats in `localStorage`. Pick a block, then "10 questions" or "Take all". |

## Suggested study path

1. Skim **summary.html** end-to-end — get the big picture of each cluster.
2. Drill **flashcards.html** by cluster until terms feel automatic.
3. Sit a **quiz.html** 10-question round per block. Read every explanation.
4. Keep **formulas.html** open as a cheat sheet during the long-question practice in `revision/*.md`.

## How to open

Double-click `summary.html` (or any other html file) in Finder, or:

```bash
open "summary.html"
```

MathJax loads from a CDN, so an internet connection is needed for math rendering. All other content is local.

## Source content

Question / formula / concept content is taken verbatim from the markdown blocks in `../revision/`:

- `01-data.md` … `06-graph-mining.md` (per-block summaries, MCQs, long questions)
- `00-overview-and-formulas.md` (master formula reference)
- `99-answers.md` (MCQ answer key + worked solutions)

Editing any of those files will not auto-update the HTML — re-generate or hand-edit the corresponding HTML file.
