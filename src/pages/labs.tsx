import { useMemo, useState } from "react";
import { CfgSvg, UmlSvg } from "../diagrams";
import { CONTRACTS } from "../data/jmlLab";
import { SCENARIOS } from "../data/patternsLab";
import { SNIPPETS, coverage } from "../lib/cfg";
import { TRIANGLE, allCombinationsCount, baseChoice, eachChoice, pairwise, type Characteristic } from "../lib/isp";
import {
  SAMPLE_Q3,
  bestNext,
  checkAdditional,
  cloneMatrix,
  formatTotalOrder,
  totalGroups,
  type CoverageMatrix,
} from "../lib/prioritization";
import { useProgress } from "../progress-context";

export function PriorityLab() {
  const [matrix, setMatrix] = useState<CoverageMatrix>(() => cloneMatrix(SAMPLE_Q3));
  const [order, setOrder] = useState<string[]>([]);
  const { markLab } = useProgress();
  const groups = totalGroups(matrix);
  const options = bestNext(matrix, order);
  const verdict = order.length ? checkAdditional(matrix, order) : null;

  function toggle(si: number, ti: number) {
    setMatrix((current) => {
      const covered = current.covered.map((row) => [...row]);
      covered[si][ti] = !covered[si][ti];
      return { ...current, covered };
    });
    setOrder([]);
  }

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Sample Q3 is loaded</p>
        <h1 className="font-serif text-4xl">Test prioritization</h1>
        <p className="text-ink/75">
          Click a cell to edit coverage. Total coverage sorts by the column sums. Additional coverage asks, at each step, which test covers
          the most statements nobody has covered yet.
        </p>
      </header>
      <div className="panel p-4 overflow-auto">
        <table className="text-sm border-collapse">
          <thead>
            <tr>
              <th className="p-1 text-left">Statement</th>
              {matrix.tests.map((t) => (
                <th key={t} className="p-1">
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.statements.map((s, si) => (
              <tr key={s}>
                <th className="p-1 text-left font-mono">{s}</th>
                {matrix.tests.map((t, ti) => (
                  <td key={t} className="p-1 text-center">
                    <button
                      type="button"
                      aria-label={`${s} ${t}`}
                      className={`h-7 w-7 rounded ${matrix.covered[si][ti] ? "bg-pine text-paper" : "bg-ink/10"}`}
                      onClick={() => toggle(si, ti)}
                    >
                      {matrix.covered[si][ti] ? "x" : ""}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="panel p-4">
        <h2 className="font-semibold">Total statement coverage</h2>
        <p className="font-mono mt-1">{formatTotalOrder(groups)}</p>
        <p className="text-sm text-ink/70">
          A bar means those tests cover the same number of statements and may be ordered either way. The sample’s posted order is TC2|TC3,
          TC5|TC6, TC1|TC4, TC7|TC8.
        </p>
      </section>
      <section className="panel p-4 grid gap-2">
        <h2 className="font-semibold">Additional statement coverage</h2>
        <p>Chosen: {order.length ? order.join(", ") : "none yet"}.</p>
        {options.length > 0 && order.length < matrix.tests.length && (
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <button
                key={option.test}
                className="btn"
                type="button"
                onClick={() => {
                  const next = [...order, option.test];
                  setOrder(next);
                  if (next.length === matrix.tests.length) markLab("priority");
                }}
              >
                {option.test} adds {option.gain}
              </button>
            ))}
          </div>
        )}
        {verdict && !verdict.ok && <p className="text-crimson">{verdict.reason}</p>}
        {verdict?.ok && order.length === matrix.tests.length && (
          <p className="text-pine">
            That follows the greedy additional-coverage rule: every pick covers the most new statements available at that step. This is not
            a proof of a globally minimum test suite.
          </p>
        )}
        <button className="btn w-fit" type="button" onClick={() => setOrder([])}>
          Reset order
        </button>
      </section>
    </div>
  );
}

export function CfgLab() {
  const [id, setId] = useState(SNIPPETS[0].id);
  const snippet = SNIPPETS.find((s) => s.id === id) ?? SNIPPETS[0];
  const [inputs, setInputs] = useState<Record<string, string>>({ x: "1", n: "2" });
  const [trace, setTrace] = useState<ReturnType<typeof snippet.trace> | null>(null);
  const { markLab } = useProgress();
  const cov = trace?.ok ? coverage(snippet, trace) : null;
  const [suite, setSuite] = useState<{ label: string; trace: NonNullable<typeof trace> }[]>([]);
  const suiteBranches = new Set(suite.flatMap((test) => test.trace.branchesHit));
  const missing = snippet.branches.filter((branch) => !suiteBranches.has(branch.id));

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Nodes and edges from the sample and the testing slides</p>
        <h1 className="font-serif text-4xl">CFG and coverage</h1>
      </header>
      <div className="flex flex-wrap gap-2">
        {SNIPPETS.map((s) => (
          <button
            key={s.id}
            className={`btn ${s.id === snippet.id ? "btn-primary" : ""}`}
            type="button"
            onClick={() => {
              setId(s.id);
              setTrace(null);
              setSuite([]);
              setInputs(Object.fromEntries(s.inputs.map((input) => [input.name, input.placeholder])));
            }}
          >
            {s.title}
          </button>
        ))}
      </div>
      <section className="panel p-4 grid md:grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-ink/60">{snippet.source}</p>
          <pre className="overflow-auto text-sm mt-2">{snippet.code}</pre>
          <div className="mt-3 flex flex-wrap gap-2">
            {snippet.inputs.map((input) => (
              <label key={input.name} className="text-sm">
                {input.name}
                <input
                  className="field mt-1"
                  placeholder={input.placeholder}
                  aria-label={input.name}
                  value={inputs[input.name] ?? ""}
                  onChange={(event) => {
                    setInputs({ ...inputs, [input.name]: event.target.value });
                    setTrace(null);
                  }}
                />
                <span className="block text-xs text-ink/50">{input.hint}</span>
              </label>
            ))}
          </div>
          <button
            className="btn btn-primary mt-3"
            type="button"
            onClick={() => {
              const result = snippet.trace(inputs);
              setTrace(result);
              if (result.ok) markLab("cfg");
            }}
          >
            Trace this input
          </button>
          {trace && !trace.ok && <p className="mt-2 text-crimson">{trace.error}</p>}
          {trace?.ok && (
            <div className="mt-3 text-sm grid gap-1">
              <p>Result: {trace.result}</p>
              <button
                className="btn w-fit"
                onClick={() => {
                  const label = snippet.inputs.map((input) => `${input.name}=${inputs[input.name] ?? ""}`).join(", ");
                  setSuite((tests) => (tests.some((test) => test.label === label) ? tests : [...tests, { label, trace }]));
                }}
              >
                Add input to coverage suite
              </button>
              <p>Nodes: {trace.nodeOrder.join(" → ")}</p>
              <p>
                Decision outcomes {cov?.branches}/{cov?.branchTotal} ({cov?.branchPct}%). Nodes {cov?.nodes}/{cov?.nodeTotal}. Edges{" "}
                {cov?.edges}/{cov?.edgeTotal}.
              </p>
            </div>
          )}
          {snippet.note && <p className="mt-3 text-sm text-ink/70">{snippet.note}</p>}
        </div>
        <CfgSvg snippet={snippet} trace={trace?.ok ? trace : null} />
      </section>
      <section className="panel p-5 grid gap-3">
        <h2 className="font-serif text-2xl">Build a test suite</h2>
        <p>
          Find inputs that exercise every decision outcome. Your {suite.length} saved tests cover {suiteBranches.size}/
          {snippet.branches.length} outcomes.
        </p>
        <progress className="w-full" aria-label="Suite decision coverage" value={suiteBranches.size} max={snippet.branches.length} />
        <p>
          {missing.length
            ? `Still missing: ${missing.map((b) => b.label).join("; ")}.`
            : "All decision outcomes covered. This does not prove the program is correct or cover every path."}
        </p>
        {suite.map((test) => (
          <div key={test.label} className="flex flex-wrap justify-between gap-2 border-t border-line pt-2">
            <span>
              {test.label} → {test.trace.nodeOrder.join(" → ")}
            </span>
            <button
              className="btn"
              aria-label={`Remove ${test.label}`}
              onClick={() => setSuite((tests) => tests.filter((t) => t.label !== test.label))}
            >
              Remove
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export function JmlLab() {
  const [id, setId] = useState(CONTRACTS[0].id);
  const problem = CONTRACTS.find((p) => p.id === id) ?? CONTRACTS[0];
  const [picked, setPicked] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const { markLab } = useProgress();
  const good = problem.clauses.filter((c) => c.good).map((c) => c.id);
  const score = picked.filter((p) => good.includes(p)).length;
  const wrong = picked.filter((p) => !good.includes(p)).length;

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Pick the clauses, then read the model</p>
        <h1 className="font-serif text-4xl">JML workbench</h1>
      </header>
      <div className="flex flex-wrap gap-2">
        {CONTRACTS.map((p) => (
          <button
            key={p.id}
            className={`btn ${p.id === problem.id ? "btn-primary" : ""}`}
            type="button"
            onClick={() => {
              setId(p.id);
              setPicked([]);
              setOpen(false);
            }}
          >
            {p.title}
          </button>
        ))}
      </div>
      <section className="panel p-4 grid gap-3">
        <p className="text-xs text-ink/60">{problem.source}</p>
        <pre className="overflow-auto text-sm">{problem.code}</pre>
        <p>{problem.ask}</p>
        {problem.clauses.map((clause) => (
          <label key={clause.id} className="flex gap-2 text-sm">
            <input
              type="checkbox"
              disabled={open}
              checked={picked.includes(clause.id)}
              onChange={() =>
                setPicked((current) => (current.includes(clause.id) ? current.filter((x) => x !== clause.id) : [...current, clause.id]))
              }
            />
            <code>{clause.text}</code>
          </label>
        ))}
        <button
          className="btn btn-primary w-fit"
          type="button"
          onClick={() => {
            if (open) return;
            setOpen(true);
            if (score === good.length && wrong === 0) markLab(`jml-${id}`);
          }}
        >
          Check clauses and reveal model
        </button>
        {open && (
          <div className="grid gap-2">
            <button
              className="btn w-fit"
              onClick={() => {
                setOpen(false);
                setPicked([]);
              }}
            >
              Try again
            </button>
            <p>
              {score} of {good.length} matching clauses selected. {wrong} extra.
            </p>
            <pre className="overflow-auto rounded-xl bg-ink text-paper p-3 text-sm">{problem.model}</pre>
            <p>{problem.explanation}</p>
            <ul className="text-sm list-disc pl-5">
              {problem.clauses.map((clause) => (
                <li key={clause.id}>
                  {clause.good ? "Keep" : "Drop"}: {clause.why}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

export function PatternLab() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const { markLab } = useProgress();
  const scenario = SCENARIOS[index];
  const right = choice === scenario.answer;

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">Name the pattern, then read the class diagram</p>
        <h1 className="font-serif text-4xl">Pattern identifier</h1>
      </header>
      <article className="panel p-5 grid gap-3">
        <p className="text-sm text-ink/60">
          {index + 1} / {SCENARIOS.length}
        </p>
        <h2 className="font-serif text-2xl">{scenario.title}</h2>
        <p>{scenario.story}</p>
        <div className="flex flex-wrap gap-2">
          {scenario.options.map((option) => (
            <button
              key={option}
              className={`btn ${choice === option ? "btn-primary" : ""}`}
              type="button"
              onClick={() => {
                if (choice) return;
                setChoice(option);
                if (!choice && option === scenario.answer) markLab(`patterns-${index}`);
              }}
            >
              {option}
            </button>
          ))}
        </div>
        {choice && (
          <p className={right ? "text-pine" : "text-crimson"}>
            {right ? "That is the pattern." : `The scenario is ${scenario.answer}.`} {scenario.why}
          </p>
        )}
        {choice && (
          <div>
            <h3 className="font-semibold mb-2">UML</h3>
            <UmlSvg boxes={scenario.boxes} edges={scenario.edges} />
          </div>
        )}
        <button
          className="btn w-fit"
          type="button"
          onClick={() => {
            setIndex((i) => (i + 1) % SCENARIOS.length);
            setChoice(null);
          }}
        >
          Next scenario
        </button>
      </article>
    </div>
  );
}

export function IspLab() {
  const [chars, setChars] = useState<Characteristic[]>(TRIANGLE);
  const [criterion, setCriterion] = useState<"each" | "pair" | "base">("each");
  const { markLab } = useProgress();
  const tests = useMemo(() => {
    if (criterion === "each") return eachChoice(chars);
    if (criterion === "pair") return pairwise(chars);
    return baseChoice(chars);
  }, [chars, criterion]);

  function updateValue(ci: number, bi: number, value: string) {
    setChars((current) =>
      current.map((c, i) => (i === ci ? { ...c, blocks: c.blocks.map((b, j) => (j === bi ? { ...b, value } : b)) } : c)),
    );
  }

  return (
    <div className="grid gap-4">
      <header>
        <p className="kicker">triangle() from the review slides is loaded</p>
        <h1 className="font-serif text-4xl">Input space</h1>
        <p className="text-ink/75">
          Blocks for each side: greater than 1, equal to 1, zero, negative. Each-choice needs{" "}
          {Math.max(...chars.map((c) => c.blocks.length))} tests. Pair-wise needs at least the product of the two largest block counts. All
          combinations would be {allCombinationsCount(chars)}. Base choice is not on the slide; it is the usual third criterion, one base
          test plus one swap per extra block ({baseChoice(chars).length} here).
        </p>
      </header>
      <div className="panel p-4 grid md:grid-cols-3 gap-3">
        {chars.map((c, ci) => (
          <div key={c.id}>
            <h2 className="font-semibold">{c.name}</h2>
            {c.blocks.map((b, bi) => (
              <label key={b.id} className="block text-sm mt-2">
                {b.id} {b.label}
                <input
                  className="field"
                  value={b.value}
                  aria-label={`${b.id} value`}
                  onChange={(event) => updateValue(ci, bi, event.target.value)}
                />
              </label>
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["each", "Each choice"],
            ["pair", "Pair-wise"],
            ["base", "Base choice"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            className={`btn ${criterion === id ? "btn-primary" : ""}`}
            type="button"
            onClick={() => {
              setCriterion(id);
              markLab("isp");
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <section className="panel p-4">
        <h2 className="font-semibold">{tests.length} tests</h2>
        <ol className="mt-2 grid md:grid-cols-2 gap-1 text-sm font-mono">
          {tests.map((test, i) => (
            <li key={`${test.blocks.join("-")}-${i}`}>
              {test.blocks.join(", ")} → ({test.values.join(", ")})
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
