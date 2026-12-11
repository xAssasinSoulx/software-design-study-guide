import { useEffect, useMemo, useState } from "react";
import { SAMPLE_Q3 } from "../lib/prioritization";
import { SNIPPETS } from "../lib/cfg";
import { CfgSvg } from "../diagrams";
import { QUESTIONS } from "../data/questions";

const MCQ_IDS = ["q1-1", "q1-2", "q1-4", "uml-agg", "cr-b-vs-af", "te-re", "cf-path", "jm-heap-e"];
const DURATION = 120 * 60 * 1000;
const KEY = "eecs3311-mock-v1";

type MockState = {
  startedAt: number;
  answers: Record<string, number | boolean>;
  essays: Record<string, string>;
  checks: Record<string, boolean>;
  submitted: boolean;
  submittedAt?: number;
};

const RUBRICS: { id: string; title: string; prompt: string; model: string; items: { id: string; text: string }[] }[] = [
  {
    id: "w1",
    title: "Written 1 — two distinctions",
    prompt: "Distinguish aggregation from composition, then Adapter from Bridge. Two or three sentences each.",
    model:
      "Aggregation: the part can outlive the whole. Composition: the part is destroyed with the whole. Adapter makes incompatible interfaces work together. Bridge separates abstraction from implementation so each can change.",
    items: [
      { id: "w1a", text: "Aggregation allows an independent child; composition does not." },
      { id: "w1b", text: "Adapter’s goal is compatibility of interfaces." },
      { id: "w1c", text: "Bridge’s goal is varying the implementation without changing the client." },
    ],
  },
  {
    id: "w2",
    title: "Written 2 — prioritization",
    prompt:
      "Using the matrix below, give the total-coverage tie groups, explain why additional coverage can reach full coverage sooner on this example, and identify a risk of reusing coverage data after a code change.",
    model:
      "TC2|TC3, TC5|TC6, TC1|TC4, TC7|TC8. Additional reaches full statement coverage with fewer tests. Old coverage can be stale after a revision.",
    items: [
      { id: "w2a", text: "Total groups are the four pairs above, counts 5, 4, 3, 2." },
      { id: "w2b", text: "Additional is better because it covers every statement with fewer tests." },
      { id: "w2c", text: "Last run’s coverage can be wrong because the code changed." },
    ],
  },
  {
    id: "w3",
    title: "Written 3 — CFG",
    prompt:
      "For exp_by_squaring_iterative with x = 1 and n = 2, list the node path and name the six decision outcomes. Calculate decision-outcome coverage and explain any difference from the sample key.",
    model:
      "Path 1-2-3-4-2-6-8. Outcomes: while true/false, even/odd, n < 0 / n ≥ 0. The key writes 1/6. The trace takes four of the six outcomes.",
    items: [
      { id: "w3a", text: "Path is 1-2-3-4-2-6-8." },
      { id: "w3b", text: "The six outcomes are the three decisions, each both ways." },
      { id: "w3c", text: "Coverage is 4/6 (66.7%); the transcribed key’s 1/6 conflicts with the trace." },
    ],
  },
  {
    id: "w4",
    title: "Written 4 — JML",
    prompt:
      "Write a postcondition that says sort leaves the array non-increasing, explain \\old, and distinguish the caller’s precondition obligation from the method’s postcondition guarantee.",
    model:
      "ensures \\forall int k, j; 0 <= k < j < arr.length; arr[k] >= arr[j]; \\old(E) is E’s value in the pre-state. requires is the caller’s obligation; ensures is the guarantee on normal return when the precondition held.",
    items: [
      { id: "w4a", text: "The quantifier compares earlier indexes with later ones using >=." },
      { id: "w4b", text: "\\old means the pre-state." },
      { id: "w4c", text: "requires is the caller’s obligation; a failed precondition means this specification provides no guarantee." },
    ],
  },
];

function load(): MockState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const value = JSON.parse(raw);
    const record = (v: unknown) => v && typeof v === "object" && !Array.isArray(v);
    if (
      !value ||
      !Number.isFinite(value.startedAt) ||
      value.startedAt <= 0 ||
      value.startedAt > Date.now() ||
      typeof value.submitted !== "boolean" ||
      !record(value.answers) ||
      !record(value.essays) ||
      !record(value.checks)
    )
      return null;
    if (!Object.values(value.answers).every((v) => typeof v === "boolean" || (typeof v === "number" && Number.isInteger(v)))) return null;
    if (
      !Object.values(value.essays).every((v) => typeof v === "string") ||
      !Object.values(value.checks).every((v) => typeof v === "boolean")
    )
      return null;
    if (!Number.isFinite(value.submittedAt) || value.submittedAt < value.startedAt) delete value.submittedAt;
    return value as MockState;
  } catch {
    return null;
  }
}

export function MockPage() {
  const [state, setState] = useState<MockState | null>(() => load());
  const [now, setNow] = useState(Date.now());
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => {
    try {
      if (state) localStorage.setItem(KEY, JSON.stringify(state));
      else localStorage.removeItem(KEY);
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [state]);

  const mcqs = useMemo(() => MCQ_IDS.map((id) => QUESTIONS.find((q) => q.id === id)!), []);
  const remaining = state ? Math.max(0, state.startedAt + DURATION - (state.submittedAt ?? now)) : DURATION;
  const expired = Boolean(state && !state.submitted && remaining === 0);

  useEffect(() => {
    if (expired) setState((current) => (current ? { ...current, submitted: true, submittedAt: current.startedAt + DURATION } : current));
  }, [expired]);

  function patch(partial: Partial<MockState>) {
    setState((current) => (current ? { ...current, ...partial } : current));
  }

  const mcqCorrect = state ? mcqs.filter((q) => state.answers[q.id] === q.answer).length : 0;
  const checks = RUBRICS.flatMap((r) => r.items);
  const checksOn = state ? checks.filter((item) => state.checks[item.id]).length : 0;
  const score =
    state?.submitted || expired ? Math.round(0.1 * (mcqCorrect / mcqs.length) * 100 + 0.9 * (checksOn / checks.length) * 100) : null;

  return (
    <div className="grid gap-4">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker">Closed book · LAS C shape · 40% weight in the course, not in this score</p>
          <h1 className="font-serif text-4xl">Mock final</h1>
          <p className="text-ink/75 max-w-2xl">
            120 minutes. Section A is about 10% (eight short questions). Section B is about 90% (four written prompts). Grade the written
            section yourself against the model and the rubric.
          </p>
        </div>
        <p className="font-mono text-2xl rounded-full border border-line bg-card px-4 py-1 shadow-card" aria-label="Time remaining">
          {format(remaining)}
        </p>
      </header>
      {!saved && (
        <p role="status" className="panel p-3">
          Your browser could not save this attempt. Keep this tab open to retain your answers.
        </p>
      )}
      {state?.submitted && (
        <p role="status" className="panel p-3">
          Attempt locked. Review the models and self-assess the written answers below.
        </p>
      )}
      {!state && (
        <button
          className="btn btn-primary w-fit"
          type="button"
          onClick={() => {
            const start = Date.now();
            setNow(start);
            setState({ startedAt: start, answers: {}, essays: {}, checks: {}, submitted: false });
          }}
        >
          Start the clock
        </button>
      )}
      {state && (
        <>
          <section className="panel p-5 grid gap-4">
            <h2 className="font-serif text-2xl">Section A · multiple choice</h2>
            {mcqs.map((q, i) => (
              <fieldset key={q.id} className="grid gap-2" disabled={state.submitted || expired}>
                <legend className="font-medium">
                  {i + 1}. {q.prompt}
                </legend>
                {(q.kind === "tf" ? ["True", "False"] : q.choices!).map((label, choice) => {
                  const value = q.kind === "tf" ? choice === 0 : choice;
                  return (
                    <label key={label} className="flex gap-2 text-sm">
                      <input
                        type="radio"
                        name={q.id}
                        checked={state.answers[q.id] === value}
                        onChange={() => patch({ answers: { ...state.answers, [q.id]: value } })}
                      />
                      {label}
                    </label>
                  );
                })}
                {(state.submitted || expired) && <p className="text-sm text-ink/75">{q.explanation}</p>}
              </fieldset>
            ))}
          </section>
          {RUBRICS.map((rubric) => (
            <section key={rubric.id} className="panel p-5 grid gap-2">
              <h2 className="font-serif text-2xl">{rubric.title}</h2>
              <p>{rubric.prompt}</p>
              {rubric.id === "w2" && (
                <div className="overflow-auto">
                  <table className="text-sm border-collapse">
                    <caption className="text-left">Coverage matrix: x means the test executes the statement.</caption>
                    <thead>
                      <tr>
                        <th className="p-2">Statement</th>
                        {SAMPLE_Q3.tests.map((t) => (
                          <th className="p-2" key={t}>
                            {t}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {SAMPLE_Q3.statements.map((s, si) => (
                        <tr key={s}>
                          <th className="p-2">{s}</th>
                          {SAMPLE_Q3.tests.map((t, ti) => (
                            <td className="p-2 text-center border border-line" key={t}>
                              {SAMPLE_Q3.covered[si][ti] ? "x" : "—"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {rubric.id === "w3" && (
                <details>
                  <summary className="cursor-pointer">Question reference: code and numbered graph</summary>
                  <pre className="overflow-auto text-sm py-3">{SNIPPETS[0].code}</pre>
                  <CfgSvg snippet={SNIPPETS[0]} trace={null} />
                </details>
              )}
              <textarea
                aria-label={`${rubric.title} answer`}
                className="field min-h-28"
                disabled={state.submitted || expired}
                value={state.essays[rubric.id] ?? ""}
                onChange={(event) => patch({ essays: { ...state.essays, [rubric.id]: event.target.value } })}
                placeholder="Write the answer you would hand in."
              />
              {(state.submitted || expired) && (
                <>
                  <p className="rounded-xl bg-gold/10 px-3 py-2 text-sm">{rubric.model}</p>
                  {rubric.items.map((item) => (
                    <label key={item.id} className="flex gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={Boolean(state.checks[item.id])}
                        onChange={(event) => patch({ checks: { ...state.checks, [item.id]: event.target.checked } })}
                      />
                      I included this: {item.text}
                    </label>
                  ))}
                </>
              )}
            </section>
          ))}
          <div className="flex flex-wrap gap-2">
            {!state.submitted && !expired && (
              <button
                className="btn btn-primary"
                type="button"
                onClick={() => {
                  if (window.confirm("Submit this attempt? Your answers will be locked for self-assessment."))
                    patch({ submitted: true, submittedAt: Math.min(Date.now(), state.startedAt + DURATION) });
                }}
              >
                Submit and reveal models
              </button>
            )}
            <button
              className="btn"
              type="button"
              onClick={() => {
                if (window.confirm("Discard this attempt and all its answers?")) setState(null);
              }}
            >
              Discard attempt
            </button>
          </div>
          {score != null && (
            <p className="panel p-4">
              Weighted score {score}/100. Section A is {mcqCorrect}/{mcqs.length}. Section B is {checksOn}/{checks.length} rubric marks. The
              real paper is marked by the instructor; this score is only your own reading of the key.
            </p>
          )}
        </>
      )}
    </div>
  );
}

function format(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
