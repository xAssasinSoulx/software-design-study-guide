/** Input-space partitioning criteria from the EECS 3311 deck, plus base-choice. */

export type Block = { id: string; label: string; value: string };
export type Characteristic = { id: string; name: string; blocks: Block[] };
export type TestVector = { blocks: string[]; values: string[] };

export function eachChoice(chars: Characteristic[]): TestVector[] {
  const n = Math.max(0, ...chars.map((c) => c.blocks.length));
  const tests: TestVector[] = [];
  for (let i = 0; i < n; i++) {
    tests.push({
      blocks: chars.map((c) => c.blocks[Math.min(i, c.blocks.length - 1)].id),
      values: chars.map((c) => c.blocks[Math.min(i, c.blocks.length - 1)].value),
    });
  }
  return tests;
}

/** Base block is index 0 of each characteristic unless baseIndexes says otherwise. */
export function baseChoice(chars: Characteristic[], baseIndexes?: number[]): TestVector[] {
  const bases = chars.map((c, i) => {
    const want = baseIndexes?.[i] ?? 0;
    return Math.min(Math.max(0, want), c.blocks.length - 1);
  });
  const tests: TestVector[] = [
    {
      blocks: chars.map((c, i) => c.blocks[bases[i]].id),
      values: chars.map((c, i) => c.blocks[bases[i]].value),
    },
  ];
  chars.forEach((c, ci) => {
    for (let bi = 0; bi < c.blocks.length; bi++) {
      if (bi === bases[ci]) continue;
      const blocks = chars.map((cc, i) => cc.blocks[i === ci ? bi : bases[i]].id);
      const values = chars.map((cc, i) => cc.blocks[i === ci ? bi : bases[i]].value);
      tests.push({ blocks, values });
    }
  });
  return tests;
}

export function allCombinationsCount(chars: Characteristic[]): number {
  return chars.reduce((acc, c) => acc * Math.max(c.blocks.length, 1), chars.length ? 1 : 0);
}

/** Greedy pair-wise: each new test covers as many still-missing pairs as possible. */
export function pairwise(chars: Characteristic[]): TestVector[] {
  if (chars.length === 0) return [];
  const uncovered = new Set<string>();
  for (let i = 0; i < chars.length; i++) {
    for (let j = i + 1; j < chars.length; j++) {
      for (const a of chars[i].blocks) {
        for (const b of chars[j].blocks) uncovered.add(`${i}:${a.id}|${j}:${b.id}`);
      }
    }
  }
  const tests: TestVector[] = [];
  const limit = Math.max(1, allCombinationsCount(chars));
  while (uncovered.size > 0 && tests.length < limit) {
    let best: number[] | null = null;
    let bestScore = -1;
    const indexes = chars.map((c) => c.blocks.map((_, i) => i));
    for (const choice of product(indexes)) {
      let score = 0;
      for (let i = 0; i < chars.length; i++) {
        for (let j = i + 1; j < chars.length; j++) {
          const key = `${i}:${chars[i].blocks[choice[i]].id}|${j}:${chars[j].blocks[choice[j]].id}`;
          if (uncovered.has(key)) score++;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = choice;
      }
    }
    if (!best || bestScore <= 0) break;
    for (let i = 0; i < chars.length; i++) {
      for (let j = i + 1; j < chars.length; j++) {
        uncovered.delete(`${i}:${chars[i].blocks[best[i]].id}|${j}:${chars[j].blocks[best[j]].id}`);
      }
    }
    tests.push({
      blocks: best.map((bi, ci) => chars[ci].blocks[bi].id),
      values: best.map((bi, ci) => chars[ci].blocks[bi].value),
    });
  }
  return tests;
}

export function pairWiseSatisfied(chars: Characteristic[], tests: TestVector[]): boolean {
  for (let i = 0; i < chars.length; i++) {
    for (let j = i + 1; j < chars.length; j++) {
      for (const a of chars[i].blocks) {
        for (const b of chars[j].blocks) {
          const hit = tests.some((t) => t.blocks[i] === a.id && t.blocks[j] === b.id);
          if (!hit) return false;
        }
      }
    }
  }
  return true;
}

export function eachChoiceSatisfied(chars: Characteristic[], tests: TestVector[]): boolean {
  return chars.every((c, ci) => c.blocks.every((b) => tests.some((t) => t.blocks[ci] === b.id)));
}

function product(lists: number[][]): number[][] {
  let acc: number[][] = [[]];
  for (const list of lists) {
    const next: number[][] = [];
    for (const row of acc) for (const v of list) next.push([...row, v]);
    acc = next;
  }
  return acc;
}

export const TRIANGLE: Characteristic[] = [
  {
    id: "A",
    name: "side a",
    blocks: [
      { id: "A1", label: "> 1", value: "2" },
      { id: "A2", label: "= 1", value: "1" },
      { id: "A3", label: "= 0", value: "0" },
      { id: "A4", label: "< 0", value: "-1" },
    ],
  },
  {
    id: "B",
    name: "side b",
    blocks: [
      { id: "B1", label: "> 1", value: "2" },
      { id: "B2", label: "= 1", value: "1" },
      { id: "B3", label: "= 0", value: "0" },
      { id: "B4", label: "< 0", value: "-1" },
    ],
  },
  {
    id: "C",
    name: "side c",
    blocks: [
      { id: "C1", label: "> 1", value: "2" },
      { id: "C2", label: "= 1", value: "1" },
      { id: "C3", label: "= 0", value: "0" },
      { id: "C4", label: "< 0", value: "-1" },
    ],
  },
];

/** The 16 pair-wise tests printed on the input-space slides. */
export const TRIANGLE_PAIRWISE_SLIDE: TestVector[] = [
  ["A1", "B1", "C1"],
  ["A1", "B2", "C2"],
  ["A1", "B3", "C3"],
  ["A1", "B4", "C4"],
  ["A2", "B1", "C2"],
  ["A2", "B2", "C3"],
  ["A2", "B3", "C4"],
  ["A2", "B4", "C1"],
  ["A3", "B1", "C3"],
  ["A3", "B2", "C4"],
  ["A3", "B3", "C1"],
  ["A3", "B4", "C2"],
  ["A4", "B1", "C4"],
  ["A4", "B2", "C1"],
  ["A4", "B3", "C2"],
  ["A4", "B4", "C3"],
].map((blocks) => ({
  blocks,
  values: blocks.map((id) => {
    const ch = TRIANGLE.find((c) => c.blocks.some((b) => b.id === id))!;
    return ch.blocks.find((b) => b.id === id)!.value;
  }),
}));

export const MAX_TWO: Characteristic[] = [
  {
    id: "A",
    name: "a relative to b",
    blocks: [
      { id: "A1", label: "a < b", value: "1" },
      { id: "A2", label: "a = b", value: "2" },
      { id: "A3", label: "a > b", value: "3" },
    ],
  },
  {
    id: "B",
    name: "sign of b",
    blocks: [
      { id: "B1", label: "b < 0", value: "-1" },
      { id: "B2", label: "b = 0", value: "0" },
      { id: "B3", label: "b > 0", value: "4" },
    ],
  },
];
