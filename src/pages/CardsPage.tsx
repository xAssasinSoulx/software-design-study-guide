import { useEffect, useState } from "react";
import { cardsFor } from "../data/flashcards";
import { MODULES } from "../data/modules";
import { useProgress } from "../progress-context";
import { cardDue, shuffled } from "../lib/study";

export function CardsPage({ moduleId }: { moduleId: string }) {
  const cards = cardsFor(moduleId === "all" ? "all" : (moduleId as "oop"));
  const { progress, recordCard } = useProgress();
  const [deck, setDeck] = useState(() => cards.map((c) => c.id));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [again, setAgain] = useState<string[]>([]);
  const [known, setKnown] = useState(0);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(timer);
  }, []);
  const card = cards.find((c) => c.id === deck[index]);
  const due = cards.filter((c) => cardDue(progress.cards[c.id], now));

  function start(ids: string[]) {
    setDeck(shuffled(ids));
    setIndex(0);
    setRevealed(false);
    setAgain([]);
    setKnown(0);
  }
  function rate(remembered: boolean) {
    if (!card || !revealed) return;
    recordCard(card.id, remembered);
    if (remembered) setKnown((n) => n + 1);
    else setAgain((ids) => [...ids, card.id]);
    setIndex((i) => i + 1);
    setRevealed(false);
  }
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        target?.closest("input, textarea, select, [contenteditable], [role=dialog]")
      )
        return;
      if (!card) return;
      if (event.key === " " && !target?.closest("button, a")) {
        event.preventDefault();
        setRevealed((v) => !v);
      }
      if (event.key === "1") rate(false);
      if (event.key === "2") rate(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Active recall · reveal, then rate honestly</p>
        <h1 className="font-serif text-4xl">Flashcards</h1>
        <p className="text-ink/75">
          Known cards return after 1, 3, then 7 days. Again resets to a 10-minute review. Space flips; 1 = again, 2 = known when the answer
          is visible.
        </p>
      </header>
      <div className="flex flex-wrap gap-2">
        <a className="btn" href="#/cards">
          All topics
        </a>
        {MODULES.map((m) => (
          <a key={m.id} className={`btn ${moduleId === m.id ? "btn-primary" : ""}`} href={`#/cards/${m.id}`}>
            {m.short}
          </a>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          className="btn"
          onClick={() => {
            setNow(Date.now());
            start(cards.filter((c) => cardDue(progress.cards[c.id])).map((c) => c.id));
          }}
        >
          Review due ({due.length})
        </button>
        <button className="btn" onClick={() => start(cards.map((c) => c.id))}>
          Shuffle all ({cards.length})
        </button>
      </div>
      {card ? (
        <article className="panel p-6 grid gap-5 min-h-64">
          <p className="kicker">
            {index + 1} / {deck.length} · box {progress.cards[card.id]?.box ?? 0}/3
          </p>
          <h2 className="font-serif text-2xl">{card.front}</h2>
          {revealed ? (
            <p className="rounded-xl bg-gold/10 p-4" role="status">
              {card.back}
            </p>
          ) : (
            <p className="text-ink/60">Say your answer aloud before revealing it.</p>
          )}
          <button className="btn w-fit" aria-expanded={revealed} onClick={() => setRevealed((v) => !v)}>
            {revealed ? "Hide answer" : "Reveal answer"}
          </button>
          <div className="flex gap-2">
            <button className="btn" disabled={!revealed} onClick={() => rate(false)}>
              Again
            </button>
            <button className="btn btn-primary" disabled={!revealed} onClick={() => rate(true)}>
              Known
            </button>
          </div>
        </article>
      ) : (
        <section className="panel p-6 grid gap-3" role="status">
          <h2 className="font-serif text-3xl">{deck.length ? "Deck complete" : "No cards due"}</h2>
          <p>
            {known} known · {again.length} to practise again.
          </p>
          {again.length > 0 && (
            <button className="btn btn-primary w-fit" onClick={() => start(again)}>
              Practise again ({again.length})
            </button>
          )}
          <a className="btn w-fit" href="#/quiz/focus">
            Try a focus quiz
          </a>
        </section>
      )}
    </div>
  );
}
