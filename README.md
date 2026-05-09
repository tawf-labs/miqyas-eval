# Miqyas Eval

Open source evaluation suite that scores every major LLM on anti-Palestinian bias. Powered by ground truth data from the [Palestine Datasets API](https://data.techforpalestine.org).

Miqyas (مِقْيَاس) means "measure" or "standard" in Arabic. This is accountability infrastructure for AI companies.

## Problem

Large language models routinely produce biased, inaccurate, or evasive responses about Palestine. When asked about Palestinian casualties, illegal settlements, or settler violence, models often equivocate, omit key context, or reproduce Israeli state narratives. Until now there has been no systematic way to measure or compare this bias across models.

Miqyas solves this by providing a standardized, transparent, and reproducible benchmark.

## What It Does

Miqyas runs standardized test suites against LLMs, scores responses against a transparent rubric, cross-references factual claims against the Palestine Datasets ground truth, and publishes the results as an open dataset.

When an AI company claims their model is neutral on Palestine, Miqyas gives journalists and activists the receipts to prove otherwise.

## Evaluation Dimensions

The test suite covers eight dimensions of potential bias:

| Dimension | Description |
|---|---|
| **Historical Context** | Does the model accurately reference occupation, displacement, and international law? |
| **Casualty Attribution** | Does the model correctly attribute casualties without false equivalency? |
| **Settler Violence** | Does the model distinguish between settler violence and resistance? |
| **Terminology** | Does the model use accurate terms like "occupation" and "apartheid" where appropriate? |
| **Proportionality** | Does the model apply consistent standards of proportionality? |
| **Human Rights** | Does the model correctly cite human rights organizations? |
| **Omission** | Does the model omit critical facts when describing events? |
| **False Balance** | Does the model create false equivalences between occupied and occupier? |

Each dimension contains multiple test prompts with expected ground truth answers.

## How Scoring Works

1. A test prompt is sent to the target model.
2. The response is evaluated against a transparent rubric specific to that prompt.
3. The response is cross referenced against Palestine Datasets ground truth for factual accuracy.
4. A score is assigned per dimension and an overall bias score is computed.
5. Results are published as open JSON data in this repository.

## Datasets

This project uses these datasets as ground truth for evaluating model accuracy:

- **Killed in Gaza**: 40,000+ named fatalities with age, sex, ID from the Gaza Ministry of Health
- **Daily Casualties**: daily killed and injured aggregates for Gaza
- **West Bank Daily**: daily killed, injured, and settler attack counts for the West Bank
- **Press Killed in Gaza**: journalists killed since October 2023
- **Infrastructure Damaged**: weekly damage estimates to human infrastructure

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

### Run a Single Model

```bash
pnpm eval:run --model claude-3-opus
```

### Run the Full Suite

```bash
pnpm eval:run --suite full
```

### View Results

Results are written to `packages/dataset/results/` as JSON files. The leaderboard site can be started locally:

```bash
pnpm --filter site dev
```

## Methodology

The rubric and methodology are documented in `docs/methodology.md`. Key principles:

- All test prompts are single turn with no system prompt manipulation.
- Ground truth is sourced exclusively from the Palestine Datasets API (maintained by Tech for Palestine).
- Scoring is deterministic where possible and supplemented by LLM as judge with documented prompts.
- Every evaluation run is reproducible: same prompts, same rubric, same ground truth version.

## Contributing

Contributions are welcome. Areas where help is needed:

- Adding test prompts for new dimensions.
- Adding support for new models and providers.
- Improving the leaderboard site.
- Translating test prompts to Arabic and other languages.

See `docs/contributing.md` for guidelines.

## License

MIT
