import { useMemo, useState } from "react";
import { MODULES, moduleById } from "../data/modules";
import { QUESTIONS } from "../data/questions";
import type { Question } from "../types";
import { useProgress } from "../progress-context";

export function QuizPage({ mode, focusId }: { mode?: string; focusId?: string }) {
  const missedOnly = mode === "missed";
  const module = moduleById(mode ?? "");
  const { progress, recordQuiz } = useProgress();
  const pool = useMemo(() => {
    let list = QUESTIONS;
    if (missedOnly) list = list.filter((q) => progress.missed.includes(q.id));
    else if (module) list = list.filter((q) => q.module === module.id);
    return list;
  }, [missedOnly, module, progress.missed]);
  const [order, setOrder] = useState<string[]>(() => pool.map((q) => q.id));
  const [index, setIndex] = useState(() => {
    if (!focusId) return 0;
    const found = pool.findIndex((q) => q.id === focusId);
    return found < 0 ? 0 : found;
  });
  const [picked, setPicked] = useState<number | boolean | null>(null);
  const [checked, setChecked] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionDone, setSessionDone] = useState(0);

  const question = QUESTIONS.find((q) => q.id === order[index]);

  function start(list: Question[]) {
    const ids = [...list.map((q) => q.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setOrder(ids);
    setIndex(0);
    setPicked(null);
    setChecked(false);
    setSessionCorrect(0);
    setSessionDone(0);
  }

  function check() {
    if (!question || picked == null || checked) return;
    const correct = picked === question.answer;
    recordQuiz(question.id, correct);
    setChecked(true);
    setSessionDone((n) => n + 1);
    if (correct) setSessionCorrect((n) => n + 1);
  }

  const title = missedOnly ? "Missed questions" : module ? module.title : "Mixed quiz";

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Quiz arena · {QUESTIONS.length} questions</p>
        <h1 className="font-serif text-4xl">{title}</h1>
        <p className="text-ink/75 mt-1">Same shape as sample Q1: one best answer, then the reason. This session: {sessionCorrect}/{sessionDone}.</p>
      </header>
      <div className="flex flex-wrap gap-2">
        <button className="btn" type="button" onClick={() => start(QUESTIONS)}>
          Mix all
        </button>
        <a className="btn" href="#/quiz/missed">
          Missed ({progress.missed.length})
        </a>
        {MODULES.map((m) => (
          <a key={m.id} className="btn" href={`#/quiz/${m.id}`}>
            {m.short}
          </a>
        ))}
        <button className="btn" type="button" onClick={() => start(pool)}>
          Shuffle this deck
        </button>
      </div>
      {!question ? (
        <p className="panel p-5">This deck is empty. Answer a few questions, or clear the missed list by getting them right.</p>
      ) : (
        <article className="panel p-5 grid gap-3">
          <p className="text-sm text-ink/60">
            {index + 1} / {order.length}
            {question.source ? ` · ${question.source}` : ""} · {question.kind === "tf" ? "True / false" : "Multiple choice"}
          </p>
          <h2 className="text-xl font-semibold">{question.prompt}</h2>
          <div className="grid gap-2">
            {question.kind === "tf" ? (
              [true, false].map((value) => (
                <Choice
                  key={String(value)}
                  label={value ? "True" : "False"}
                  selected={picked === value}
                  checked={checked}
                  correct={question.answer === value}
                  onPick={() => !checked && setPicked(value)}
                />
              ))
            ) : (
              question.choices!.map((choice, i) => (
                <Choice
                  key={choice}
                  label={choice}
                  selected={picked === i}
                  checked={checked}
                  correct={question.answer === i}
                  onPick={() => !checked && setPicked(i)}
                />
              ))
            )}
          </div>
          {checked && <p className="rounded-xl bg-gold/10 px-3 py-2">{question.explanation}</p>}
          <div className="flex gap-2">
            {!checked ? (
              <button className="btn btn-primary" type="button" disabled={picked == null} onClick={check}>
                Check
              </button>
            ) : (
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => {
                  setIndex((i) => Math.min(order.length - 1, i + 1));
                  setPicked(null);
                  setChecked(false);
                }}
              >
                {index + 1 === order.length ? "Stay on last" : "Next"}
              </button>
            )}
          </div>
        </article>
      )}
    </div>
  );
}

function Choice({
  label,
  selected,
  checked,
  correct,
  onPick,
}: {
  label: string;
  selected: boolean;
  checked: boolean;
  correct: boolean;
  onPick: () => void;
}) {
  const tone = checked && correct ? "border-pine bg-pine/15" : checked && selected && !correct ? "border-crimson bg-crimson/10" : selected ? "border-gold bg-gold/10" : "border-line";
  return (
    <button type="button" onClick={onPick} className={`text-left rounded-xl border-2 px-3 py-2 ${tone}`}>
      <span className="block">{label}</span>
      {checked && correct && <span className="kicker">Correct</span>}
      {checked && selected && !correct && <span className="kicker">Not this one</span>}
    </button>
  );
}
