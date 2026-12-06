import { useEffect, useState } from "react";
import { cardsFor } from "../data/flashcards";
import { MODULES } from "../data/modules";
import { useProgress } from "../progress-context";

export function CardsPage({ moduleId }: { moduleId: string }) {
  const deck = cardsFor(moduleId === "all" ? "all" : (moduleId as "oop"));
  const [index, setIndex] = useState(0);
  const [face, setFace] = useState<"front" | "back">("front");
  const { progress, recordCard } = useProgress();
  const card = deck[index];

  useEffect(() => {
    setIndex(0);
    setFace("front");
  }, [moduleId]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        setFace((f) => (f === "front" ? "back" : "front"));
      } else if (event.key === "ArrowRight") {
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFace("front");
      } else if (event.key === "ArrowLeft") {
        setIndex((i) => Math.max(0, i - 1));
        setFace("front");
      } else if (event.key === "1" && card) {
        recordCard(card.id, false);
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFace("front");
      } else if (event.key === "2" && card) {
        recordCard(card.id, true);
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFace("front");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, deck.length, recordCard]);

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Space flips · arrows move · 1 again · 2 known</p>
        <h1 className="font-serif text-4xl">Flashcards</h1>
      </header>
      <div className="flex flex-wrap gap-2">
        <a className={`btn ${moduleId === "all" ? "btn-primary" : ""}`} href="#/cards">
          All
        </a>
        {MODULES.map((m) => (
          <a key={m.id} className={`btn ${moduleId === m.id ? "btn-primary" : ""}`} href={`#/cards/${m.id}`}>
            {m.short}
          </a>
        ))}
      </div>
      {card ? (
        <article className="panel p-6 min-h-56 grid content-between">
          <p className="text-sm text-ink/60">
            {index + 1} / {deck.length} · box {progress.cards[card.id]?.box ?? 0}/3
          </p>
          <button type="button" className="text-left text-xl font-serif" onClick={() => setFace((f) => (f === "front" ? "back" : "front"))}>
            {face === "front" ? card.front : card.back}
          </button>
          <div className="flex gap-2">
            <button
              className="btn"
              type="button"
              onClick={() => {
                recordCard(card.id, false);
                setIndex((i) => Math.min(deck.length - 1, i + 1));
                setFace("front");
              }}
            >
              Again
            </button>
            <button
              className="btn btn-primary"
              type="button"
              onClick={() => {
                recordCard(card.id, true);
                setIndex((i) => Math.min(deck.length - 1, i + 1));
                setFace("front");
              }}
            >
              Known
            </button>
          </div>
        </article>
      ) : (
        <p>No cards in this deck.</p>
      )}
    </div>
  );
}
