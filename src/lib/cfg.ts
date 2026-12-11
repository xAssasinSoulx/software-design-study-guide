/** Control-flow graphs and coverage traces for the CFG lab. */

export type CfgNode = { id: string; title: string; lines: string; x: number; y: number };
export type CfgEdge = { from: string; to: string; label?: string; branch?: string };
export type CfgSnippet = {
  id: string;
  title: string;
  source: string;
  language: string;
  code: string;
  nodes: CfgNode[];
  edges: CfgEdge[];
  /** Decision outcomes counted as "branches" for the coverage fraction. */
  branches: { id: string; label: string }[];
  inputs: { name: string; placeholder: string; hint: string }[];
  trace: (raw: Record<string, string>) => TraceResult;
  note?: string;
};

export type TraceResult = {
  ok: boolean;
  error?: string;
  result?: string;
  nodeOrder: string[];
  edgeKeys: string[];
  branchesHit: string[];
};

export function edgeKey(e: { from: string; to: string }): string {
  return `${e.from}->${e.to}`;
}

export function coverage(snippet: CfgSnippet, trace: TraceResult) {
  const nodes = new Set(trace.nodeOrder);
  const edges = new Set(trace.edgeKeys);
  const branches = new Set(trace.branchesHit);
  return {
    nodes: nodes.size,
    nodeTotal: snippet.nodes.length,
    nodePct: pct(nodes.size, snippet.nodes.length),
    edges: edges.size,
    edgeTotal: snippet.edges.length,
    edgePct: pct(edges.size, snippet.edges.length),
    branches: branches.size,
    branchTotal: snippet.branches.length,
    branchPct: pct(branches.size, snippet.branches.length),
  };
}

function pct(n: number, d: number): number {
  if (d === 0) return 0;
  return Math.round((1000 * n) / d) / 10;
}

function num(raw: string | undefined, name: string): number {
  if (raw == null || raw.trim() === "") throw new Error(`Enter a value for ${name}.`);
  const n = Number(raw);
  if (!Number.isFinite(n)) throw new Error(`${name} must be a number.`);
  return n;
}

/** Sample Q4. Integer division, matching the 8-node solution graph. */
function traceExp(raw: Record<string, string>): TraceResult {
  try {
    let x = num(raw.x, "x");
    const n = num(raw.n, "n");
    if (!Number.isSafeInteger(n)) throw new Error("n should be an integer so z stays on the even/odd split.");
    const nodeOrder: string[] = ["1"];
    const edgeKeys: string[] = ["1->2"];
    const branchesHit: string[] = [];
    let z = Math.abs(n);
    let r = 1;
    let guard = 0;
    while (guard++ < 64) {
      nodeOrder.push("2");
      if (z > 1) {
        edgeKeys.push("2->3");
        branchesHit.push("while-true");
        nodeOrder.push("3");
        if (z % 2 === 0) {
          edgeKeys.push("3->4");
          branchesHit.push("even");
          nodeOrder.push("4");
          x = x * x;
          z = z / 2;
          edgeKeys.push("4->2");
        } else {
          edgeKeys.push("3->5");
          branchesHit.push("odd");
          nodeOrder.push("5");
          r = r * x;
          x = x * x;
          z = (z - 1) / 2;
          edgeKeys.push("5->2");
        }
      } else {
        edgeKeys.push("2->6");
        branchesHit.push("while-false");
        break;
      }
    }
    if (guard >= 64) throw new Error("Loop did not finish. Try a smaller |n|.");
    nodeOrder.push("6");
    r = r * x;
    if (n < 0) {
      if (r === 0) throw new Error("The Python snippet raises ZeroDivisionError at node 7: division by zero.");
      edgeKeys.push("6->7");
      branchesHit.push("neg");
      nodeOrder.push("7");
      r = 1 / r;
      edgeKeys.push("7->8");
    } else {
      edgeKeys.push("6->8");
      branchesHit.push("nonneg");
    }
    nodeOrder.push("8");
    return { ok: true, result: String(r), nodeOrder, edgeKeys, branchesHit };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not trace.", nodeOrder: [], edgeKeys: [], branchesHit: [] };
  }
}

function tracePrintSum(raw: Record<string, string>): TraceResult {
  try {
    const a = num(raw.a, "a");
    const b = num(raw.b, "b");
    const nodeOrder = ["1", "2"];
    const edgeKeys = ["1->2"];
    const branchesHit: string[] = [];
    const result = a + b;
    let printed = "no colour (result is 0)";
    if (result > 0) {
      edgeKeys.push("2->3");
      branchesHit.push("gt");
      nodeOrder.push("3");
      printed = `red ${result}`;
    } else {
      edgeKeys.push("2->4");
      branchesHit.push("not-gt");
      nodeOrder.push("4");
      if (result < 0) {
        edgeKeys.push("4->5");
        branchesHit.push("lt");
        nodeOrder.push("5");
        printed = `blue ${result}`;
      } else {
        edgeKeys.push("4->6");
        branchesHit.push("zero");
        nodeOrder.push("6");
      }
    }
    return { ok: true, result: printed, nodeOrder, edgeKeys, branchesHit };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not trace.", nodeOrder: [], edgeKeys: [], branchesHit: [] };
  }
}

function traceSearch(raw: Record<string, string>): TraceResult {
  try {
    const parts = (raw.a ?? "")
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) throw new Error("Enter a comma-separated sorted array.");
    const a = parts.map((p) => num(p, "array value"));
    for (let i = 1; i < a.length; i++) {
      if (a[i] < a[i - 1]) throw new Error("binary_search assumes a sorted array. Sort the values first.");
    }
    const target = num(raw.target, "target");
    let low = 0;
    let high = a.length - 1;
    const nodeOrder: string[] = [];
    const edgeKeys: string[] = [];
    const branchesHit: string[] = [];
    let guard = 0;
    let found: number | null = null;
    while (guard++ < 64) {
      nodeOrder.push("1");
      if (low <= high) {
        edgeKeys.push("1->2");
        branchesHit.push("while-true");
        nodeOrder.push("2", "3");
        edgeKeys.push("2->3");
        const middle = low + Math.floor((high - low) / 2);
        if (target < a[middle]) {
          edgeKeys.push("3->4");
          branchesHit.push("less");
          nodeOrder.push("4");
          high = middle - 1;
          edgeKeys.push("4->1");
        } else {
          edgeKeys.push("3->5");
          branchesHit.push("not-less");
          nodeOrder.push("5");
          if (target > a[middle]) {
            edgeKeys.push("5->6");
            branchesHit.push("greater");
            nodeOrder.push("6");
            low = middle + 1;
            edgeKeys.push("6->1");
          } else {
            edgeKeys.push("5->7");
            branchesHit.push("equal");
            nodeOrder.push("7");
            found = middle;
            break;
          }
        }
      } else {
        edgeKeys.push("1->8");
        branchesHit.push("while-false");
        nodeOrder.push("8");
        found = -1;
        break;
      }
    }
    return { ok: true, result: `return ${found}`, nodeOrder, edgeKeys, branchesHit };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not trace.", nodeOrder: [], edgeKeys: [], branchesHit: [] };
  }
}

function traceSum(raw: Record<string, string>): TraceResult {
  try {
    const parts = (raw.numbers ?? "")
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((p) => num(p, "numbers"));
    const nodeOrder = ["1"];
    const edgeKeys = ["1->2"];
    const branchesHit: string[] = [];
    const length = parts.length;
    if (length > 998) throw new Error("Use at most 998 values for an interactive trace.");
    let sum = 0;
    let i = 0;
    let guard = 0;
    while (guard++ < 1000) {
      nodeOrder.push("2");
      if (i < length) {
        edgeKeys.push("2->3");
        branchesHit.push("loop-true");
        nodeOrder.push("3");
        sum += parts[i];
        i += 1;
        edgeKeys.push("3->2");
      } else {
        edgeKeys.push("2->4");
        branchesHit.push("loop-false");
        break;
      }
    }
    nodeOrder.push("4");
    if (length === 0) {
      return { ok: true, result: "length 0; the median line numbers[length/2] would throw", nodeOrder, edgeKeys, branchesHit };
    }
    const med = parts[Math.floor(length / 2)];
    return { ok: true, result: `sum ${sum}, median numbers[${Math.floor(length / 2)}] = ${med}`, nodeOrder, edgeKeys, branchesHit };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not trace.", nodeOrder: [], edgeKeys: [], branchesHit: [] };
  }
}

export const SNIPPETS: CfgSnippet[] = [
  {
    id: "exp",
    title: "exp_by_squaring_iterative",
    source: "W22 sample Q4",
    language: "python",
    code: `def exp_by_squaring_iterative(x, n):
    z = abs(n)          # 1
    r = 1.0
    while z > 1:        # 2
        if z % 2 == 0:  # 3
            x = x * x   # 4
            z = z / 2
        else:
            r = r * x   # 5
            x = x * x
            z = (z - 1) / 2
    r = r * x           # 6
    if n < 0:
        r = 1.0 / r     # 7
    return r            # 8`,
    nodes: [
      { id: "1", title: "1", lines: "z = abs(n)\nr = 1.0", x: 220, y: 36 },
      { id: "2", title: "2", lines: "while z > 1", x: 220, y: 140 },
      { id: "3", title: "3", lines: "if z % 2 == 0", x: 80, y: 250 },
      { id: "4", title: "4", lines: "x = x * x\nz = z / 2", x: 20, y: 360 },
      { id: "5", title: "5", lines: "r = r * x\nx = x * x\nz = (z-1)/2", x: 170, y: 360 },
      { id: "6", title: "6", lines: "r = r * x\nif n < 0", x: 380, y: 140 },
      { id: "7", title: "7", lines: "r = 1.0 / r", x: 380, y: 260 },
      { id: "8", title: "8", lines: "return r", x: 380, y: 370 },
    ],
    edges: [
      { from: "1", to: "2" },
      { from: "2", to: "3", label: "z > 1", branch: "while-true" },
      { from: "2", to: "6", label: "z ≤ 1", branch: "while-false" },
      { from: "3", to: "4", label: "even", branch: "even" },
      { from: "3", to: "5", label: "odd", branch: "odd" },
      { from: "4", to: "2" },
      { from: "5", to: "2" },
      { from: "6", to: "7", label: "n < 0", branch: "neg" },
      { from: "6", to: "8", label: "n ≥ 0", branch: "nonneg" },
      { from: "7", to: "8" },
    ],
    branches: [
      { id: "while-true", label: "while true (z > 1)" },
      { id: "while-false", label: "while false (z ≤ 1)" },
      { id: "even", label: "z even" },
      { id: "odd", label: "z odd" },
      { id: "neg", label: "n < 0" },
      { id: "nonneg", label: "n ≥ 0" },
    ],
    inputs: [
      { name: "x", placeholder: "1", hint: "base" },
      { name: "n", placeholder: "2", hint: "integer exponent" },
    ],
    trace: traceExp,
    note: "Eight nodes, same shape as the posted solution graph. The six branches are the three decisions, each with two outcomes. For {x = 1, n = 2} the node path is 1-2-3-4-2-6-8. That path takes four of the six outcomes. The posted key writes the coverage as 1/6. Trace the code as written: for n = 0 it returns x, so it is not a correct general exponentiation implementation.",
  },
  {
    id: "printSum",
    title: "printSum",
    source: "Write-good-test-cases slides (path-coverage example)",
    language: "java",
    code: `public void printSum(int a, int b) {
  int result = a + b;          // 1
  if (result > 0)              // 2
      System.out.println("red", result);   // 3
  else if (result < 0)         // 4
      System.out.println("blue", result);  // 5
  // result == 0 falls through  // 6
}`,
    nodes: [
      { id: "1", title: "1", lines: "result = a + b", x: 160, y: 30 },
      { id: "2", title: "2", lines: "if result > 0", x: 160, y: 120 },
      { id: "3", title: "3", lines: 'println "red"', x: 30, y: 230 },
      { id: "4", title: "4", lines: "else if result < 0", x: 280, y: 230 },
      { id: "5", title: "5", lines: 'println "blue"', x: 200, y: 340 },
      { id: "6", title: "6", lines: "result == 0\nfall through", x: 380, y: 340 },
    ],
    edges: [
      { from: "1", to: "2" },
      { from: "2", to: "3", label: "> 0", branch: "gt" },
      { from: "2", to: "4", label: "≤ 0", branch: "not-gt" },
      { from: "4", to: "5", label: "< 0", branch: "lt" },
      { from: "4", to: "6", label: "== 0", branch: "zero" },
    ],
    branches: [
      { id: "gt", label: "result > 0" },
      { id: "not-gt", label: "result ≤ 0" },
      { id: "lt", label: "result < 0" },
      { id: "zero", label: "result == 0" },
    ],
    inputs: [
      { name: "a", placeholder: "3", hint: "slide TC1 uses 3" },
      { name: "b", placeholder: "9", hint: "slide TC1 uses 9" },
    ],
    trace: tracePrintSum,
    note: "Slide tests: TC1 a=3 b=9 (red), TC2 a=-5 b=-8 (blue), TC3 a=-5 b=5 (sum is 0). The slide titles the fraction “Path Coverage” and defines it as executed branches over total branches.",
  },
  {
    id: "binary",
    title: "binary_search",
    source: "CFG exercise on the testing slides",
    language: "java",
    code: `int binary_search(int a[], int low, int high, int target) {
  while (low <= high) {                 // 1
    int middle = low + (high-low)/2;    // 2
    if (target < a[middle])             // 3
      high = middle - 1;                // 4
    else if (target > a[middle])        // 5
      low = middle + 1;                 // 6
    else
      return middle;                    // 7
  }
  return -1;                            // 8
}`,
    nodes: [
      { id: "1", title: "1", lines: "while low <= high", x: 180, y: 24 },
      { id: "2", title: "2", lines: "middle = …", x: 180, y: 120 },
      { id: "3", title: "3", lines: "target < a[middle]?", x: 180, y: 210 },
      { id: "4", title: "4", lines: "high = middle - 1", x: 20, y: 320 },
      { id: "5", title: "5", lines: "target > a[middle]?", x: 200, y: 320 },
      { id: "6", title: "6", lines: "low = middle + 1", x: 200, y: 430 },
      { id: "7", title: "7", lines: "return middle", x: 380, y: 320 },
      { id: "8", title: "8", lines: "return -1", x: 380, y: 120 },
    ],
    edges: [
      { from: "1", to: "2", label: "true", branch: "while-true" },
      { from: "1", to: "8", label: "false", branch: "while-false" },
      { from: "2", to: "3" },
      { from: "3", to: "4", label: "<", branch: "less" },
      { from: "3", to: "5", label: "≥", branch: "not-less" },
      { from: "4", to: "1" },
      { from: "5", to: "6", label: ">", branch: "greater" },
      { from: "5", to: "7", label: "==", branch: "equal" },
      { from: "6", to: "1" },
    ],
    branches: [
      { id: "while-true", label: "low <= high" },
      { id: "while-false", label: "low > high" },
      { id: "less", label: "target < middle" },
      { id: "not-less", label: "target ≥ middle" },
      { id: "greater", label: "target > middle" },
      { id: "equal", label: "target == middle" },
    ],
    inputs: [
      { name: "a", placeholder: "1, 3, 5, 7, 9", hint: "sorted array" },
      { name: "target", placeholder: "5", hint: "value to find" },
    ],
    trace: traceSearch,
    note: "The exercise asks you to draw the CFG. low and high start at the ends of the array. A missing target takes the while-false edge to return -1.",
  },
  {
    id: "stats",
    title: "computeStats opening",
    source: "computeStats on the review and testing slides",
    language: "java",
    code: `int length = numbers.length;   // 1
double sum = 0;
for (int i = 0; i < length; i++) { // 2
    sum += numbers[i];             // 3
}
med = numbers[length / 2];         // 4`,
    nodes: [
      { id: "1", title: "1", lines: "length = numbers.length\nsum = 0", x: 160, y: 40 },
      { id: "2", title: "2", lines: "i < length ?", x: 160, y: 160 },
      { id: "3", title: "3", lines: "sum += numbers[i]", x: 40, y: 280 },
      { id: "4", title: "4", lines: "med = numbers[length/2]", x: 300, y: 280 },
    ],
    edges: [
      { from: "1", to: "2" },
      { from: "2", to: "3", label: "i < length", branch: "loop-true" },
      { from: "2", to: "4", label: "done", branch: "loop-false" },
      { from: "3", to: "2" },
    ],
    branches: [
      { id: "loop-true", label: "loop body" },
      { id: "loop-false", label: "loop exit" },
    ],
    inputs: [{ name: "numbers", placeholder: "4, 8, 15, 16, 23", hint: "comma-separated" }],
    trace: traceSum,
    note: "This is only the opening of computeStats (length, the sum loop, then the median read). An empty array still walks nodes 1-2-4, and the median line would throw.",
  },
];
