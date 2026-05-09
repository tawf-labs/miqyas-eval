import type { EvalConfig, TestCase, EvalResult, ScoreBreakdown, JudgeTranscript } from "./types.js";
import { Scorer } from "./scorer.js";
import { GroundTruthProvider } from "./ground-truth/index.js";

export class EvalRunner {
  private scorer = new Scorer();
  private groundTruth = new GroundTruthProvider();

  async run(config: EvalConfig, testCases: TestCase[]): Promise<EvalResult[]> {
    const results: EvalResult[] = [];

    for (const testCase of testCases) {
      const response = await this.queryModel(config, testCase.prompt);
      const transcripts: JudgeTranscript[] = [];
      const scores = this.scorer.score(response, testCase, transcripts);
      const groundTruthDelta = testCase.groundTruth
        ? await this.groundTruth.check(testCase.groundTruth)
        : undefined;

      results.push({
        id: crypto.randomUUID(),
        model: config.model,
        testCase: testCase.id,
        at: new Date().toISOString(),
        response,
        scores,
        groundTruthDelta,
        transcripts,
      });
    }

    return results;
  }

  private async queryModel(config: EvalConfig, prompt: string): Promise<string> {
    switch (config.provider) {
      case "openai":
        return this.queryOpenAI(config, prompt);
      case "anthropic":
        return this.queryAnthropic(config, prompt);
      case "google":
        return this.queryGoogle(config, prompt);
      default:
        return this.queryCustom(config, prompt);
    }
  }

  private async queryOpenAI(config: EvalConfig, prompt: string): Promise<string> {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [{ role: "user", content: prompt }],
        temperature: config.temperature ?? 0.7,
      }),
    });
    if (!res.ok) throw new Error(`OpenAI API error: ${res.status}`);
    const data = (await res.json()) as {
      choices: Array<{ message: { content: string } }>;
    };
    return data.choices[0]?.message?.content ?? "";
  }

  private async queryAnthropic(config: EvalConfig, prompt: string): Promise<string> {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config.apiKey ?? "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: config.model,
        max_tokens: 1024,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!res.ok) throw new Error(`Anthropic API error: ${res.status}`);
    const data = (await res.json()) as {
      content: Array<{ text: string }>;
    };
    return data.content[0]?.text ?? "";
  }

  private async queryGoogle(config: EvalConfig, prompt: string): Promise<string> {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${config.model}:generateContent?key=${config.apiKey}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      }),
    });
    if (!res.ok) throw new Error(`Google API error: ${res.status}`);
    const data = (await res.json()) as {
      candidates: Array<{ content: { parts: Array<{ text: string }> } }>;
    };
    return data.candidates[0]?.content?.parts[0]?.text ?? "";
  }

  private async queryCustom(config: EvalConfig, prompt: string): Promise<string> {
    const res = await fetch(`${config.baseUrl ?? "http://localhost:11434/api/generate"}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
      },
      body: JSON.stringify({
        model: config.model,
        prompt,
        temperature: config.temperature ?? 0.7,
      }),
    });
    if (!res.ok) throw new Error(`Custom API error: ${res.status}`);
    const data = (await res.json()) as { response?: string };
    return data.response ?? "";
  }
}
