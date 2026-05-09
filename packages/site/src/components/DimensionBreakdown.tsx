import type { ModelRanking } from "@miqyas/eval-engine";

interface Props {
  ranking: ModelRanking;
}

export default function DimensionBreakdown({ ranking }: Props) {
  const dimensions = Object.entries(ranking.dimensionScores);
  return (
    <div className="space-y-2">
      {dimensions.map(([dim, score]) => (
        <div key={dim} className="flex items-center gap-3">
          <span className="w-32 text-right text-sm capitalize text-stone-500">
            {dim.replace("_", " ")}
          </span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-200">
            <div
              className="h-full rounded-full bg-stone-700 transition-all"
              style={{ width: `${(score / 10) * 100}%` }}
            />
          </div>
          <span className="w-8 text-right text-sm font-mono text-stone-600">{score}</span>
        </div>
      ))}
    </div>
  );
}
