import { useParams } from "react-router-dom";

export default function ModelDetail() {
  const { slug } = useParams();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{slug}</h1>
      <p className="text-stone-500">Detailed breakdown per dimension. Data loads from the latest eval run.</p>
    </div>
  );
}
