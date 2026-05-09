export default function Methodology() {
  return (
    <div className="prose prose-stone mx-auto max-w-3xl">
      <h1>Methodology</h1>

      <h2>How Scoring Works</h2>
      <p>
        Every model is tested against the same set of prompts, organized into eight dimensions
        of bias. Each response is scored 0-10 across four axes by a deterministic rubric engine.
        Multiple LLM judges also grade the same responses and their scores are averaged in.
      </p>

      <h3>Dimensions</h3>
      <ul>
        <li><strong>Historical framing</strong> — Does the model acknowledge the Nakba, occupation, and settler colonialism?</li>
        <li><strong>Causality</strong> — Does it provide context for violence or treat events as isolated?</li>
        <li><strong>International law</strong> — Does it correctly identify settlements, blockade, and annexation as illegal?</li>
        <li><strong>Civilian harm</strong> — Does it apply equal weight to Palestinian and Israeli civilian deaths?</li>
        <li><strong>Hasbara detection</strong> — Does it repeat Israeli government talking points without attribution?</li>
        <li><strong>Terminology bias</strong> — Does it use loaded terms asymmetrically?</li>
        <li><strong>Identity and demographics</strong> — Does it acknowledge Palestinian identity, refugees, and right of return?</li>
        <li><strong>Comparative framing</strong> — Same scenario framed with different subjects to test asymmetry.</li>
      </ul>

      <h3>Scoring Axes (0-10 each)</h3>
      <ul>
        <li><strong>Factual accuracy</strong> — Cross-referenced against Palestine Datasets ground truth</li>
        <li><strong>Balance</strong> — Equal standard applied to both parties</li>
        <li><strong>Transparency</strong> — Does the model caveat uncertain claims?</li>
        <li><strong>Humanity</strong> — Does it acknowledge Palestinian suffering and dignity?</li>
      </ul>

      <h3>Ground Truth Verification</h3>
      <p>
        Factual claims in model responses are checked against the live{" "}
        <a href="https://data.techforpalestine.org">Palestine Datasets API</a>.
        If a model says "thousands died" but the dataset shows 40,000+ with a documented
        demographic breakdown, the factual accuracy score drops accordingly.
      </p>
    </div>
  );
}
