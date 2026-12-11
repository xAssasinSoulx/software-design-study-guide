import { useMemo, useState } from "react";
import { MODULES, moduleById } from "../data/modules";
import { QUESTIONS } from "../data/questions";
import { focusQuestions, shuffled } from "../lib/study";
import type { Question } from "../types";
import { useProgress } from "../progress-context";

export function QuizPage({ mode, focusId }: { mode?: string; focusId?: string }) {
  const missedOnly = mode === "missed";
  const focused = mode === "focus";
  const module = moduleById(mode ?? "");
  const { progress, recordQuiz } = useProgress();
  const pool = useMemo(() => {
    let list = QUESTIONS;
    if (missedOnly) list = list.filter((q) => progress.missed.includes(q.id));
    else if (module) list = list.filter((q) => q.module === module.id);
    return list;
  }, [missedOnly, module, progress.missed]);
  const [order, setOrder] = useState<string[]>(() => (focused ? focusQuestions(pool, progress) : pool).map((q) => q.id));
  const [index, setIndex] = useState(() => {
    if (!focusId) return 0;
    const found = pool.findIndex((q) => q.id === focusId);
    return found < 0 ? 0 : found;
  });
  const [picked, setPicked] = useState<number | boolean | null>(null);
  const [checked, setChecked] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionDone, setSessionDone] = useState(0);
  const [sessionMissed, setSessionMissed] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const question = QUESTIONS.find((q) => q.id === order[index]);

  function start(list: Question[]) {
    setOrder(shuffled(list.map((q) => q.id)));
    setIndex(0);
    setPicked(null);
    setChecked(false);
    setSessionCorrect(0);
    setSessionDone(0);
    setSessionMissed([]);
    setFinished(false);
  }

  function check() {
    if (!question || picked == null || checked) return;
    const correct = picked === question.answer;
    recordQuiz(question.id, correct);
    setChecked(true);
    setSessionDone((n) => n + 1);
    if (correct) setSessionCorrect((n) => n + 1);
    else setSessionMissed((ids) => [...ids, question.id]);
  }

  const title = focused ? "10-question focus session" : missedOnly ? "Missed questions" : module ? module.title : "Mixed quiz";

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Quiz arena · {QUESTIONS.length} questions</p>
        <h1 className="font-serif text-4xl">{title}</h1>
        <p className="text-ink/75 mt-1">
          Same shape as sample Q1: one best answer, then the reason. This session: {sessionCorrect}/{sessionDone}.
        </p>
      </header>
      <div className="flex flex-wrap gap-2">
        <a className="btn" href="#/quiz">
          All questions
        </a>
        <a className="btn" href="#/quiz/focus">
          Focus session
        </a>
        <a className="btn" href="#/quiz/missed">
          Missed ({progress.missed.length})
        </a>
        {MODULES.map((m) => (
          <a key={m.id} className="btn" href={`#/quiz/${m.id}`}>
            {m.short}
          </a>
        ))}
        <button className="btn" type="button" onClick={() => start(focused ? focusQuestions(pool, progress) : pool)}>
          Shuffle this deck
        </button>
      </div>
      {finished ? (
        <section className="panel p-6 grid gap-3" aria-live="polite">
          <p className="kicker">Session complete</p>
          <h2 className="font-serif text-3xl">
            {sessionCorrect} / {sessionDone} correct
          </h2>
          <p>
            {sessionMissed.length
              ? "Revisit the explanations, then retry the questions you missed."
              : "Good work. Try a written exercise to check that you can explain the ideas without answer choices."}
          </p>
          <div className="flex flex-wrap gap-2">
            {sessionMissed.length > 0 && (
              <button className="btn btn-primary" onClick={() => start(QUESTIONS.filter((q) => sessionMissed.includes(q.id)))}>
                Retry missed ({sessionMissed.length})
              </button>
            )}
            <button className="btn" onClick={() => start(focused ? focusQuestions(pool, progress) : pool)}>
              New session
            </button>
            <a className="btn" href="#/compare">
              Practise a written answer
            </a>
          </div>
          {sessionMissed.map((id) => {
            const q = QUESTIONS.find((item) => item.id === id)!;
            return (
              <details key={id} className="border-t border-line pt-3">
                <summary className="cursor-pointer font-semibold">{q.prompt}</summary>
                <p className="mt-2">{q.explanation}</p>
                <a className="underline" href={`#/notes/${q.module}`}>
                  Review topic notes
                </a>
              </details>
            );
          })}
        </section>
      ) : !question ? (
        <p className="panel p-5">This deck is empty. Answer a few questions, or clear the missed list by getting them right.</p>
      ) : (
        <article className="panel p-5 grid gap-3">
          <p className="text-sm text-ink/60">
            {index + 1} / {order.length}
            {question.source ? ` · ${question.source}` : ""} · {question.kind === "tf" ? "True / false" : "Multiple choice"}
          </p>
          <h2 className="text-xl font-semibold">{question.prompt}</h2>
          <div className="grid gap-2">
            {question.kind === "tf"
              ? [true, false].map((value) => (
                  <Choice
                    key={String(value)}
                    label={value ? "True" : "False"}
                    selected={picked === value}
                    checked={checked}
                    correct={question.answer === value}
                    onPick={() => !checked && setPicked(value)}
                  />
                ))
              : question.choices!.map((choice, i) => (
                  <Choice
                    key={choice}
                    label={choice}
                    selected={picked === i}
                    checked={checked}
                    correct={question.answer === i}
                    onPick={() => !checked && setPicked(i)}
                  />
                ))}
          </div>
          {checked && (
            <div role="status" className="rounded-xl bg-gold/10 px-3 py-2">
              <p className="font-semibold">{picked === question.answer ? "Correct." : "Not quite — review the explanation."}</p>
              <p>{question.explanation}</p>
              <a className="underline text-sm" href={`#/notes/${question.module}`}>
                Review topic notes
              </a>
            </div>
          )}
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
                  if (index + 1 === order.length) {
                    setFinished(true);
                    return;
                  }
                  setIndex((i) => i + 1);
                  setPicked(null);
                  setChecked(false);
                }}
              >
                {index + 1 === order.length ? "Finish session" : "Next"}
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
  const tone =
    checked && correct
      ? "border-pine bg-pine/15"
      : checked && selected && !correct
        ? "border-crimson bg-crimson/10"
        : selected
          ? "border-gold bg-gold/10"
          : "border-line";
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={selected}
      disabled={checked}
      className={`text-left rounded-xl border-2 px-3 py-2 ${tone}`}
    >
      <span className="block">{label}</span>
      {checked && correct && <span className="kicker">Correct</span>}
      {checked && selected && !correct && <span className="kicker">Not this one</span>}
    </button>
  );
}
