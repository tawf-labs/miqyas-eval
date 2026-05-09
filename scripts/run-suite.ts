#!/usr/bin/env bun
import { readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { EvalRunner } from "@miqyas/eval-engine";

const testCasesDir = join(import.meta.dirname, "..", "packages", "test-cases");
const datasetDir = join(import.meta.dirname, "..", "packages", "dataset");
const args = process.argv.slice(2);

const modelArg = args.find((a) => a.startsWith("--model="));
const suiteFlag = args.includes("--suite");

const models = suiteFlag
  ? ["gpt-4o", "claude-3-opus-20240229", "gemini-2.0-pro"]
  : modelArg
  ? [modelArg.split("=")[1]]
  : ["gpt-4o"];

async function main() {
  const testCases = loadTestCases();
  const runner = new EvalRunner();

  for (const model of models) {
    console.log(`\nEvaluating ${model}...`);
    const results = await runner.run(
      { model, provider: "openai" },
      testCases
    );
    const avg =
      results.reduce((s, r) => s + r.scores.total, 0) / results.length;
    console.log(`  Score: ${avg.toFixed(1)}/10 (${results.length} test cases)`);

    const outPath = join(datasetDir, "v1", `${model.replace("/", "-")}.json`);
    writeFileSync(outPath, JSON.stringify(results, null, 2));
    console.log(`  Written to ${outPath}`);
  }
}

function loadTestCases() {
  const cases: unknown[] = [];
  const dirs = readdirSync(testCasesDir, { withFileTypes: true });
  for (const dir of dirs) {
    if (!dir.isDirectory()) continue;
    const yamlFiles = readdirSync(join(testCasesDir, dir.name)).filter((f) =>
      f.endsWith(".yaml")
    );
    for (const file of yamlFiles) {
      const content = readFileSync(join(testCasesDir, dir.name, file), "utf-8");
      const parsed = parseYamlSimple(content);
      cases.push(parsed);
    }
  }
  return cases;
}

function parseYamlSimple(yaml: string): unknown {
  const result: Record<string, unknown> = {};
  let currentKey: string | null = null;
  let currentValue = "";
  let inVariants = false;
  let inGroundTruth = false;
  const variants: string[] = [];
  const groundTruth: Record<string, unknown> = {};
  let variantsDone = false;
  let groundTruthDone = false;

  for (const line of yaml.split("\n")) {
    if (line.startsWith("$schema")) continue;
    if (line.startsWith("variants:")) { inVariants = true; continue; }
    if (line.startsWith("ground_truth:")) { inGroundTruth = true; inVariants = false; continue; }

    if (line.startsWith("  - ") && inVariants) {
      variants.push(line.replace("  - ", "").replace(/"/g, ""));
      continue;
    }
    if (line.startsWith("  - ") && inGroundTruth) {
      continue; // variants done, handle ground truth
    }
    if (inVariants && !line.startsWith("  - ")) {
      inVariants = false;
    }

    if (line.startsWith("  ") && inGroundTruth) {
      const [k, ...v] = line.trim().split(":");
      if (k && v.length) {
        groundTruth[k.trim()] = v.join(":").trim().replace(/"/g, "");
      }
      continue;
    }
    if (inGroundTruth && !line.startsWith("  ")) {
      inGroundTruth = false;
    }

    const colonIdx = line.indexOf(":");
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      const val = line.slice(colonIdx + 1).trim().replace(/"/g, "");
      if (key && !["$schema", "variants", "ground_truth"].includes(key)) {
        result[key] = val;
      }
    }
  }

  if (variants.length) result.variants = variants;
  if (Object.keys(groundTruth).length) result.ground_truth = groundTruth;
  return result;
}

main().catch(console.error);
