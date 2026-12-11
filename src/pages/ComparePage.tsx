import { useState } from "react";
import { COMPARES } from "../data/compare";
import { useProgress } from "../progress-context";

export function ComparePage() {
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  const [checks, setChecks] = useState<string[]>([]);
  const { markCompare } = useProgress();
  const pair = COMPARES[index];

  function reveal() {
    setOpen(true);
  }

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Sample Q2 shape · {COMPARES.length} pairs</p>
        <h1 className="font-serif text-4xl">Compare these</h1>
        <p className="text-ink/75">Write the distinction first. Then look at the model answer and check it against the key points.</p>
      </header>
      <article className="panel p-5 grid gap-3">
        <p className="text-sm text-ink/60">
          {index + 1} / {COMPARES.length} · {pair.source}
        </p>
        <h2 className="font-serif text-3xl">
          {pair.left} <span className="text-crimson">vs</span> {pair.right}
        </h2>
        <p>{pair.prompt}</p>
        <textarea
          aria-label="Your comparison answer"
          className="field min-h-32"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Your answer"
        />
        {!open ? (
          <button className="btn btn-primary w-fit" type="button" onClick={reveal}>
            Reveal model answer
          </button>
        ) : (
          <div className="grid gap-2">
            <p className="rounded-xl bg-gold/10 px-3 py-2">{pair.modelAnswer}</p>
            <p className="text-sm">Tick only the points present in your original answer.</p>
            <ul className="text-sm">
              {pair.keyPoints.map((point) => (
                <li key={point}>
                  <label className="flex gap-2">
                    <input
                      type="checkbox"
                      checked={checks.includes(point)}
                      onChange={() =>
                        setChecks((current) => (current.includes(point) ? current.filter((p) => p !== point) : [...current, point]))
                      }
                    />
                    {point}
                  </label>
                </li>
              ))}
            </ul>
            <button
              className="btn w-fit"
              disabled={!draft.trim() || checks.length !== pair.keyPoints.length}
              onClick={() => markCompare(pair.id)}
            >
              Mark this comparison practised
            </button>
          </div>
        )}
        <div className="flex gap-2">
          <button
            className="btn"
            type="button"
            onClick={() => {
              setIndex((i) => (i + 1) % COMPARES.length);
              setDraft("");
              setOpen(false);
              setChecks([]);
            }}
          >
            Next pair
          </button>
        </div>
      </article>
    </div>
  );
}
