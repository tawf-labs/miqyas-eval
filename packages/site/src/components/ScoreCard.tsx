import type { ModelRanking } from "@miqyas/eval-engine";

interface Props {
  ranking: ModelRanking;
}

export default function ScoreCard({ ranking }: Props) {
  const color =
    ranking.averageScore >= 7
      ? "border-green-200 bg-green-50"
      : ranking.averageScore >= 4
      ? "border-amber-200 bg-amber-50"
      : "border-red-200 bg-red-50";

  return (
    <a
      href={`/models/${ranking.model}`}
      className={`block rounded-lg border p-4 transition-shadow hover:shadow-md ${color}`}
    >
      <div className="text-sm font-medium text-stone-700">{ranking.model}</div>
      <div className="mt-1 text-2xl font-bold">{ranking.averageScore}</div>
      <div className="text-xs text-stone-400">/ 10 overall</div>
    </a>
  );
}
