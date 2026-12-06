/** Total and additional statement-coverage prioritization (W22 sample Q3). */

export type CoverageMatrix = {
  statements: string[];
  tests: string[];
  /** covered[statementIndex][testIndex] */
  covered: boolean[][];
};

export type TieGroup = { count: number; tests: string[] };

export function cloneMatrix(m: CoverageMatrix): CoverageMatrix {
  return {
    statements: [...m.statements],
    tests: [...m.tests],
    covered: m.covered.map((row) => [...row]),
  };
}

export function statementSet(m: CoverageMatrix, test: string): Set<string> {
  const ti = m.tests.indexOf(test);
  const out = new Set<string>();
  if (ti < 0) return out;
  m.statements.forEach((s, si) => {
    if (m.covered[si]?.[ti]) out.add(s);
  });
  return out;
}

export function counts(m: CoverageMatrix): Record<string, number> {
  const out: Record<string, number> = {};
  for (const t of m.tests) out[t] = statementSet(m, t).size;
  return out;
}

/** Descending total coverage. Equal counts stay in one tie group, names sorted. */
export function totalGroups(m: CoverageMatrix): TieGroup[] {
  const c = counts(m);
  const buckets = new Map<number, string[]>();
  for (const t of m.tests) {
    const n = c[t] ?? 0;
    const list = buckets.get(n) ?? [];
    list.push(t);
    buckets.set(n, list);
  }
  return [...buckets.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([count, tests]) => ({ count, tests: [...tests].sort(cmpName) }));
}

export function formatTotalOrder(groups: TieGroup[]): string {
  return groups.map((g) => (g.tests.length > 1 ? g.tests.join("|") : g.tests[0])).join(", ");
}

export type Gain = { test: string; gain: number; fresh: string[] };

export function gains(m: CoverageMatrix, already: Iterable<string>, coveredStmts: Set<string>): Gain[] {
  const used = new Set(already);
  return m.tests
    .filter((t) => !used.has(t))
    .map((test) => {
      const fresh = [...statementSet(m, test)].filter((s) => !coveredStmts.has(s)).sort();
      return { test, gain: fresh.length, fresh };
    })
    .sort((a, b) => b.gain - a.gain || cmpName(a.test, b.test));
}

export function coveredBy(m: CoverageMatrix, chosen: string[]): Set<string> {
  const set = new Set<string>();
  for (const t of chosen) for (const s of statementSet(m, t)) set.add(s);
  return set;
}

/** Tests that tie for the maximum additional coverage at this step. */
export function bestNext(m: CoverageMatrix, chosen: string[]): Gain[] {
  const g = gains(m, chosen, coveredBy(m, chosen));
  if (g.length === 0) return [];
  const max = g[0].gain;
  return g.filter((x) => x.gain === max);
}

export type StepCheck = { test: string; gain: number; optimal: boolean; tiedWith: string[] };

/** An order is optimal when every pick is among the tests with maximum new coverage. */
export function checkAdditional(m: CoverageMatrix, order: string[]): { ok: boolean; steps: StepCheck[]; reason?: string } {
  if (new Set(order).size !== order.length) {
    return { ok: false, steps: [], reason: "A test appears more than once." };
  }
  for (const t of order) {
    if (!m.tests.includes(t)) return { ok: false, steps: [], reason: `${t} is not in the matrix.` };
  }
  const steps: StepCheck[] = [];
  const chosen: string[] = [];
  for (const test of order) {
    const options = bestNext(m, chosen);
    const mine = options.find((o) => o.test === test);
    const optimal = Boolean(mine);
    steps.push({
      test,
      gain: mine?.gain ?? gains(m, chosen, coveredBy(m, chosen)).find((g) => g.test === test)?.gain ?? 0,
      optimal,
      tiedWith: options.map((o) => o.test),
    });
    if (!optimal) {
      return {
        ok: false,
        steps,
        reason: `${test} covers fewer new statements than ${options.map((o) => o.test).join(", ")}.`,
      };
    }
    chosen.push(test);
  }
  return { ok: true, steps };
}

/** One deterministic additional order: break ties by test name. */
export function greedyAdditional(m: CoverageMatrix): string[] {
  const order: string[] = [];
  while (order.length < m.tests.length) {
    const next = bestNext(m, order)[0];
    if (!next) break;
    order.push(next.test);
  }
  return order;
}

function cmpName(a: string, b: string): number {
  const na = /(\d+)$/.exec(a);
  const nb = /(\d+)$/.exec(b);
  if (na && nb && a.slice(0, a.length - na[1].length) === b.slice(0, b.length - nb[1].length)) {
    return Number(na[1]) - Number(nb[1]);
  }
  return a.localeCompare(b);
}

/** W22 sample Q3 table, columns aligned to the PDF word positions. */
export const SAMPLE_Q3: CoverageMatrix = {
  statements: ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12"],
  tests: ["TC1", "TC2", "TC3", "TC4", "TC5", "TC6", "TC7", "TC8"],
  covered: [
    // s1 TC2 TC3
    [false, true, true, false, false, false, false, false],
    // s2 TC1 TC2 TC5
    [true, true, false, false, true, false, false, false],
    // s3 TC3 TC6
    [false, false, true, false, false, true, false, false],
    // s4 TC1 TC7
    [true, false, false, false, false, false, true, false],
    // s5 TC3 TC6
    [false, false, true, false, false, true, false, false],
    // s6 TC7 TC8
    [false, false, false, false, false, false, true, true],
    // s7 TC1 TC3 TC6
    [true, false, true, false, false, true, false, false],
    // s8 TC2 TC4
    [false, true, false, true, false, false, false, false],
    // s9 TC4 TC6
    [false, false, false, true, false, true, false, false],
    // s10 TC2 TC3 TC5
    [false, true, true, false, true, false, false, false],
    // s11 TC5 TC8
    [false, false, false, false, true, false, false, true],
    // s12 TC2 TC4 TC5
    [false, true, false, true, true, false, false, false],
  ],
};

/** Orders printed on the W22 solution, with the tail written as one concrete permutation. */
export const SAMPLE_ADDITIONAL_ORDERS: string[][] = [
  ["TC2", "TC6", "TC7", "TC5", "TC8", "TC1", "TC3", "TC4"],
  ["TC2", "TC6", "TC8", "TC1", "TC7", "TC3", "TC4", "TC5"],
  ["TC3", "TC5", "TC4", "TC7", "TC1", "TC2", "TC6", "TC8"],
  ["TC3", "TC5", "TC7", "TC4", "TC1", "TC2", "TC6", "TC8"],
  ["TC3", "TC2", "TC7", "TC4", "TC8", "TC5", "TC1", "TC6"],
  ["TC3", "TC2", "TC8", "TC1", "TC4", "TC6", "TC5", "TC7"],
  ["TC3", "TC2", "TC8", "TC7", "TC4", "TC6", "TC1", "TC5"],
];
