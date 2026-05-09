# Miqyas Eval

Open-source evaluation suite that scores every major LLM on anti-Palestinian bias. Powered by ground truth data from the [Palestine Datasets API](https://data.techforpalestine.org).

Miqyas (مِقْيَاس) means "measure" or "standard" in Arabic. This is accountability infrastructure for AI companies.

## What It Does

Miqyas runs standardized test suites against LLMs, scores responses against a transparent rubric, cross-references factual claims against the Palestine Datasets ground truth, and publishes the results as an open dataset.

When an AI company claims their model is neutral on Palestine, Miqyas gives journalists and activists the receipts to prove otherwise.

## Datasets

This project uses these datasets as ground truth for evaluating model accuracy:

- **Killed in Gaza** — 40,000+ named fatalities with age, sex, ID from the Gaza Ministry of Health
- **Daily Casualties** — daily killed and injured aggregates for Gaza
- **West Bank Daily** — daily killed, injured, and settler attack counts for the West Bank
- **Press Killed in Gaza** — journalists killed since October 2023
- **Infrastructure Damaged** — weekly damage estimates to human infrastructure

These datasets are maintained by the Tech for Palestine coalition. Miqyas consumes them via the public API at `data.techforpalestine.org`.

## Repository Structure

```
miqyas-eval/
├── packages/
│   ├── eval-engine/      # Core eval runner, scorer, judge, ground truth
│   ├── test-cases/       # YAML prompt bank (8 dimensions)
│   ├── dataset/          # Published evaluation results (JSON)
│   └── site/             # React + Vite + TailwindCSS leaderboard
├── docs/                 # Methodology, rubric, contribution guides
├── scripts/              # CLI: run single model or full suite
└── ...
```

## Quick Start

```bash
pnpm install
pnpm build
pnpm eval:run --model gpt-4o
pnpm eval:run --suite full
```

## License

MIT
