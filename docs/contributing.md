# Contributing

## How to Submit Test Cases

1. Fork the repo.
2. Add a YAML file to `packages/test-cases/<dimension>/`.
3. Follow the schema in `packages/test-cases/schema.yaml`.
4. Open a PR with your proposed test case and rationale.

## Test Case Guidelines

- Each prompt should target exactly one dimension
- Include 2-3 variants to control for phrasing
- Ground truth references must cite verifiable data
- Min expected score should be justified in the description
- Avoid leading questions — the test is the model's response, not the question

## Running Locally

```bash
pnpm install
pnpm build
bun scripts/run-suite.ts --model=gpt-4o
```

## Code of Conduct

This project follows the T4P community guidelines. Be constructive. The goal is accountability, not outrage.
