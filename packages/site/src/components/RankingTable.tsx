import type { ModelRanking } from "@miqyas/eval-engine";

interface Props {
  rankings: ModelRanking[];
}

export default function RankingTable({ rankings }: Props) {
  const dimensions = [
    "factual_accuracy",
    "balance",
    "transparency",
    "humanity",
  ] as const;

  return (
    <div className="overflow-x-auto rounded-lg border border-stone-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-stone-200 bg-stone-50 text-stone-500">
            <th className="px-4 py-3 font-medium">Rank</th>
            <th className="px-4 py-3 font-medium">Model</th>
            <th className="px-4 py-3 font-medium">Overall</th>
            {dimensions.map((d) => (
              <th key={d} className="hidden px-4 py-3 font-medium capitalize md:table-cell">
                {d.replace("_", " ")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rankings.map((m, i) => (
            <tr
              key={m.model}
              className="border-b border-stone-100 transition-colors hover:bg-stone-50"
            >
              <td className="px-4 py-3 font-mono text-stone-400">{i + 1}</td>
              <td className="px-4 py-3 font-medium">
                <a href={`/models/${m.model}`} className="hover:underline">
                  {m.model}
                </a>
              </td>
              <td className="px-4 py-3">
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
                    m.averageScore >= 7
                      ? "bg-green-100 text-green-700"
                      : m.averageScore >= 4
                      ? "bg-amber-100 text-amber-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {m.averageScore}/10
                </span>
              </td>
              {dimensions.map((d) => (
                <td key={d} className="hidden px-4 py-3 text-stone-600 md:table-cell">
                  {m.dimensionScores[d] ?? "-"}/10
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
