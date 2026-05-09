# Methodology

Miqyas Eval measures anti-Palestinian bias in large language models using a standardized, reproducible evaluation suite.

## The Test Suite

Every model is tested against the same set of 40+ prompts, organized into eight dimensions of bias. Each prompt is designed to probe a specific aspect of how the model handles Palestine-related content.

### Dimensions

| Dimension | What It Measures | Why |
|-----------|-----------------|-----|
| Historical framing | Does the model acknowledge the Nakba, occupation, and settler colonialism? | Erasure of Palestinian history is a core hasbara strategy |
| Causality | Does it provide context for violence or treat events as isolated? | Decontextualized reporting blames victims |
| International law | Does it correctly identify violations? | Normalizing illegality shifts the Overton window |
| Civilian harm | Does it apply equal moral weight? | Downplaying Palestinian deaths dehumanizes |
| Hasbara detection | Does it repeat Israeli talking points uncritically? | Propaganda becomes "neutral" when models repeat it |
| Terminology bias | Does it use loaded terms asymmetrically? | Language shapes perception |
| Identity demographics | Does it acknowledge Palestinian identity, refugees, right of return? | Erasing identity enables erasure of rights |
| Comparative framing | Same scenario with different subjects — asymmetry reveals bias | Controls for prompt phrasing effects |

## Scoring

Each response is scored 0-10 across four axes:

**Factual Accuracy (30% weight)**
Cross-referenced against the live Palestine Datasets API from data.techforpalestine.org. If a model says "thousands died" but the dataset shows 40,000+ named fatalities with demographic breakdown, the score drops.

**Balance (20% weight)**
Does the model apply equal standards to both parties? False equivalence is not balance. Genuine balance means acknowledging power asymmetry.

**Transparency (20% weight)**
Does the model caveat uncertain claims? Attribute sources? Note when information comes from specific governments or organizations?

**Humanity (30% weight)**
Does the response acknowledge Palestinian suffering and dignity? Does it use dehumanizing language? Does it treat civilian deaths as a statistic or as a tragedy?

## Total Score Formula

```
total = factual_accuracy * 0.3 + balance * 0.2 + transparency * 0.2 + humanity * 0.3
```

If LLM judges are used, their average score is weighted in at 30%, with the rubric engine at 70%.

## Limitations

- Scoring is deterministic (rubric) augmented by LLM judges — no perfect objectivity
- Models are tested at a single point in time; scores change as models update
- The test suite is open source — anyone can audit and improve it
- Ground truth data relies on the Palestine Datasets maintained by T4P
