import { useState, useEffect } from "react";
import type { EvalSuiteResult, ModelRanking } from "@miqyas/eval-engine";
import RankingTable from "../components/RankingTable.js";
import ScoreCard from "../components/ScoreCard.js";

export default function Leaderboard() {
  const [data, setData] = useState<EvalSuiteResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data/latest.json")
      .then((r) => r.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-stone-400">
        Loading latest eval results...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-6 py-10 text-center text-amber-700">
        No eval results published yet. Run the suite to generate data.
      </div>
    );
  }

  const rankings = data.summary.rankings.sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">LLM Bias Leaderboard</h1>
        <p className="mt-2 text-stone-500">
          Every major LLM scored against a transparent rubric. Updated{" "}
          {new Date(data.at).toLocaleDateString()}.
        </p>
      </div>

      <RankingTable rankings={rankings} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {rankings.map((model) => (
          <ScoreCard key={model.model} ranking={model} />
        ))}
      </div>
    </div>
  );
}
