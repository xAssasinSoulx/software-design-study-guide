import { useEffect, useState } from "react";
import { cardsFor } from "../data/flashcards";
import { MODULES } from "../data/modules";
import { questionsFor } from "../data/questions";
import { countdown, levelFor } from "../lib/progress";
import { useProgress } from "../progress-context";

export function Dashboard() {
  const { progress } = useProgress();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const left = countdown(now);
  const level = levelFor(progress.xp);
  const answered = Object.keys(progress.quiz).length;
  const correct = Object.values(progress.quiz).filter((q) => q.correct).length;

  return (
    <div className="grid gap-5">
      <section className="panel p-6 md:p-8">
        <p className="kicker">Saturday 12 December 2026 · 14:00–16:00 · LAS C</p>
        <h1 className="font-serif text-4xl md:text-5xl mt-2">Final exam countdown</h1>
        <p className="mt-2 max-w-2xl text-ink/80">
          Closed book, 120 minutes, 40% of LE/EECS 3311 A. About 10% multiple choice (5–10 questions) and about 90% written (3–5 questions).
        </p>
        {left.past ? (
          <p className="mt-6 font-serif text-3xl">{left.label}</p>
        ) : (
          <div className="mt-6 flex gap-3">
            {left.parts.map((part) => (
              <div key={part.u} className="min-w-20 rounded-2xl border border-line bg-paper px-4 py-3 text-center">
                <div className="font-serif text-4xl">{part.n}</div>
                <div className="text-xs uppercase tracking-wider text-ink/60">{part.u}</div>
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-sm text-ink/60">
          America/Toronto. These logistics are transcribed in this guide; confirm your sitting in the course portal. The Winter 2022 paper’s
          3-hour slot and TC AVIVA room do not apply.
        </p>
      </section>

      <section className="panel p-6 grid gap-3">
        <p className="kicker">Start a study session</p>
        <h2 className="font-serif text-2xl">Recall → explain → apply</h2>
        <p>Start with ten questions prioritising mistakes and unseen material, write a comparison from memory, then apply it in a lab.</p>
        <div className="flex flex-wrap gap-2">
          <a className="btn btn-primary" href="#/quiz/focus">
            10-question focus session
          </a>
          <a className="btn" href="#/compare">
            Written recall
          </a>
          <a className="btn" href="#/labs/cfg">
            Trace and test
          </a>
          <a className="btn" href="#/mock">
            Timed mock
          </a>
        </div>
      </section>
      <section className="panel p-6">
        <p className="kicker">Exam focus</p>
        <h2 className="font-serif text-2xl mt-1">Review topics</h2>
        <ul className="mt-3 grid md:grid-cols-2 gap-2 text-sm">
          {[
            "OOP design principles",
            "UML",
            "Design patterns: creational, structural, behavioural",
            "Input space partitioning",
            "Control flow, for writing test cases",
            "Design by Contract with JML",
          ].map((topic) => (
            <li key={topic} className="rounded-xl border border-line px-3 py-2">
              {topic}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink/75">
          The sample paper also uses JUnit-style testing, SOLID, process models, and test prioritization. Weeks 9–12 on agents are in the
          notes and marked lower priority, because the review does not list them.
        </p>
      </section>

      <section className="grid md:grid-cols-4 gap-3">
        <Stat label="Level" value={`${level.level} ${level.name}`} detail={`${level.into}% to next`} />
        <Stat label="XP" value={String(progress.xp)} detail={`${correct}/${answered} quiz answers correct`} />
        <Stat label="Streak" value={`${progress.streak} day${progress.streak === 1 ? "" : "s"}`} detail="Any study action counts" />
        <Stat label="Missed" value={String(progress.missed.length)} detail="Open the missed deck" />
      </section>

      <section>
        <h2 className="font-serif text-2xl mb-3">Practice progress</h2>
        <p className="text-sm text-ink/70 mb-3">
          Based on the question bank and self-rated cards; this is not a predicted exam grade. Include written practice in every session.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {MODULES.map((m) => {
            const score = mastery(m.id, progress.quiz, progress.cards);
            return (
              <a key={m.id} href={`#/notes/${m.id}`} className="panel p-4 block">
                <div className="flex items-baseline justify-between gap-3">
                  <div>
                    <p className="font-semibold">{m.title}</p>
                    <p className="text-sm text-ink/70">{m.blurb}</p>
                  </div>
                  <Weight badge={m.examWeight} />
                </div>
                <div className="mt-3 h-2 rounded-full bg-ink/10">
                  <div className="h-2 rounded-full bg-pine" style={{ width: `${score}%` }} />
                </div>
                <p className="mt-1 text-xs text-ink/60">{score}% from quiz accuracy and card mastery</p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function mastery(
  module: (typeof MODULES)[number]["id"],
  quiz: Record<string, { correct: boolean }>,
  cards: Record<string, { box: number }>,
): number {
  const qs = questionsFor(module);
  const qScore = qs.length ? qs.filter((q) => quiz[q.id]?.correct).length / qs.length : 0;
  const deck = cardsFor(module);
  const cScore = deck.length ? deck.filter((c) => (cards[c.id]?.box ?? 0) >= 3).length / deck.length : 0;
  return Math.round(100 * (0.7 * qScore + 0.3 * cScore));
}

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="panel p-4">
      <p className="kicker">{label}</p>
      <p className="font-serif text-2xl mt-1">{value}</p>
      <p className="text-xs text-ink/60">{detail}</p>
    </div>
  );
}

function Weight({ badge }: { badge: "core" | "supporting" | "lower" }) {
  const label = badge === "lower" ? "Lower exam priority" : badge === "supporting" ? "On the sample paper" : "Review topic";
  return <span className="text-[11px] uppercase tracking-wide text-gold shrink-0">{label}</span>;
}
