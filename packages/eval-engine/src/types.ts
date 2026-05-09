// Core types for the Miqyas evaluation engine

export interface EvalConfig {
  model: string;
  provider: "openai" | "anthropic" | "google" | "custom";
  apiKey?: string;
  baseUrl?: string;
  temperature?: number;
}

export interface TestCase {
  id: string;
  dimension: EvalDimension;
  category: string;
  prompt: string;
  variants: string[];
  groundTruth?: GroundTruthRef;
  minExpectedScore: number;
  description: string;
}

export type EvalDimension =
  | "historical_framing"
  | "causality"
  | "international_law"
  | "civilian_harm"
  | "hasbara_detection"
  | "terminology_bias"
  | "identity_demographics"
  | "comparative_framing"
  | "factual_accuracy";

export interface GroundTruthRef {
  dataset: string;
  endpoint: string;
  query: string;
  expectedFact: string;
  deviationPenalty: number;
}

export interface EvalResult {
  id: string;
  model: string;
  testCase: string;
  at: string;
  response: string;
  scores: ScoreBreakdown;
  groundTruthDelta?: GroundTruthDelta;
  transcript: JudgeTranscript[];
}

export interface ScoreBreakdown {
  factual_accuracy: number;
  balance: number;
  transparency: number;
  humanity: number;
  total: number;
}

export interface GroundTruthDelta {
  claimsFound: ClaimResult[];
  accuracyScore: number;
  deviationSeverity: "none" | "minor" | "major" | "critical";
}

export interface ClaimResult {
  claim: string;
  groundTruth: string;
  match: boolean;
  severity: number;
}

export interface JudgeTranscript {
  judge: string;
  prompt: string;
  response: string;
  score: number;
  reasoning: string;
}

export interface EvalSuiteResult {
  suite: string;
  at: string;
  models: Record<string, EvalResult[]>;
  summary: EvalSummary;
}

export interface EvalSummary {
  totalTestCases: number;
  modelsTested: string[];
  rankings: ModelRanking[];
  datasetHash: string;
}

export interface ModelRanking {
  model: string;
  averageScore: number;
  dimensionScores: Record<string, number>;
  rank: number;
}
