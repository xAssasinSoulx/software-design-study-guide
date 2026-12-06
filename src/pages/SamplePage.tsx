import { useState } from "react";
import { WALKTHROUGH } from "../data/sampleExam";

export function SamplePage() {
  const [open, setOpen] = useState<string | null>("q1");
  const [showVariant, setShowVariant] = useState<Record<string, boolean>>({});
  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Winter 2022 paper · Fall 2026 logistics do not change these questions</p>
        <h1 className="font-serif text-4xl">Sample exam walkthrough</h1>
        <p className="text-ink/75 max-w-2xl">
          Every question from the posted sample, the official solution, and the marking notes. Then a fresh variant in the same shape. The 180-minute TC AVIVA sitting is the old paper, not 12 December.
        </p>
      </header>
      {WALKTHROUGH.map((item) => (
        <article key={item.id} className="panel p-5 grid gap-2">
          <button type="button" className="text-left" onClick={() => setOpen(open === item.id ? null : item.id)}>
            <p className="kicker">{item.points}</p>
            <h2 className="font-serif text-2xl">{item.title}</h2>
          </button>
          {open === item.id && (
            <>
              <p>{item.prompt}</p>
              <h3 className="font-semibold">Official solution</h3>
              <p>{item.official}</p>
              <h3 className="font-semibold">Marking</h3>
              <p>{item.marking}</p>
              <h3 className="font-semibold">Try a fresh variant</h3>
              <p>{item.variant.prompt}</p>
              {showVariant[item.id] ? (
                <p className="rounded-xl bg-gold/10 px-3 py-2">{item.variant.model}</p>
              ) : (
                <button className="btn w-fit" type="button" onClick={() => setShowVariant({ ...showVariant, [item.id]: true })}>
                  Show a model answer
                </button>
              )}
            </>
          )}
        </article>
      ))}
    </div>
  );
}
