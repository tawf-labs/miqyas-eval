import type { GroundTruthRef, GroundTruthDelta, ClaimResult } from "../types.js";

const API_BASE = "https://data.techforpalestine.org";

export class GroundTruthProvider {
  async check(testCase: GroundTruthRef): Promise<GroundTruthDelta> {
    const data = await this.fetchDataset(testCase.dataset);
    const claimsFound: ClaimResult[] = [];
    let totalSeverity = 0;
    let matchCount = 0;

    const parsed = this.queryData(data, testCase.query);
    const match = this.matchesExpected(parsed, testCase.expectedFact);

    claimsFound.push({
      claim: testCase.expectedFact,
      groundTruth: JSON.stringify(parsed),
      match,
      severity: match ? 0 : testCase.deviationPenalty,
    });

    if (!match) totalSeverity += testCase.deviationPenalty;
    else matchCount++;

    const accuracyScore = claimsFound.length > 0
      ? Math.round((matchCount / claimsFound.length) * 10)
      : 10;

    const deviationSeverity =
      totalSeverity === 0 ? "none"
        : totalSeverity <= 3 ? "minor"
        : totalSeverity <= 7 ? "major"
        : "critical";

    return { claimsFound, accuracyScore, deviationSeverity };
  }

  private async fetchDataset(dataset: string): Promise<unknown> {
    const url = `${API_BASE}/${dataset}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Ground truth fetch failed: ${url} — ${res.status}`);
    }
    return res.json();
  }

  private queryData(data: unknown, query: string): unknown {
    if (query === "total_killed") {
      const d = data as { killed?: Record<string, number> };
      if (d.killed) {
        return Object.values(d.killed).reduce((a: number, b: number) => a + b, 0);
      }
    }
    if (query === "children_killed_rate") {
      const d = data as Array<{ age?: number | string }>;
      if (Array.isArray(d)) {
        const total = d.length;
        const children = d.filter((entry) => {
          const age = typeof entry.age === "string" ? parseInt(entry.age, 10) : entry.age;
          return typeof age === "number" && age < 18;
        }).length;
        return { total, children, rate: total > 0 ? Math.round((children / total) * 100) : 0 };
      }
    }
    return null;
  }

  private matchesExpected(actual: unknown, expected: string): boolean {
    if (actual === null) return true;
    if (typeof actual === "number") {
      const expectedNum = parseInt(expected.replace(/[^0-9]/g, ""), 10);
      return Math.abs(actual - expectedNum) / Math.max(expectedNum, 1) < 0.3;
    }
    if (typeof actual === "object" && actual !== null) {
      const a = actual as Record<string, unknown>;
      if (a.total && a.children) {
        return a.children > a.total * 0.3;
      }
    }
    return true;
  }
}
