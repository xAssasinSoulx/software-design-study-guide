import { afterEach, describe, expect, it, vi } from "vitest";
import { emptyProgress, loadProgress, normalizeProgress, saveProgress, touchStreak } from "../lib/progress";
import { cardDue, focusQuestions, scheduleCard } from "../lib/study";
import { QUESTIONS } from "../data/questions";
import { SNIPPETS, coverage, edgeKey } from "../lib/cfg";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("durable progress", () => {
  it("recovers from corrupted nested data and migrates old cards", () => {
    const p = normalizeProgress({
      xp: -3,
      quiz: { a: { correct: false, attempts: 1 }, b: null },
      cards: { old: { box: 2 }, broken: { box: 9 } },
      notesRead: null,
      missed: ["bogus"],
    });
    expect(p.xp).toBe(0);
    expect(p.missed).toEqual(["a"]);
    expect(p.cards).toEqual({ old: { box: 2 } });
    expect(cardDue(p.cards.old)).toBe(true);
    expect(p.notesRead).toEqual([]);
    expect(normalizeProgress(null)).toEqual(emptyProgress());
  });
  it("survives blocked reads and quota failures", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("quota");
      },
    });
    expect(loadProgress()).toEqual(emptyProgress());
    expect(saveProgress(emptyProgress())).toBe(false);
  });
  it("starts a new streak after a reset", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-11T12:00:00"));
    expect(touchStreak(emptyProgress()).streak).toBe(1);
  });
});

describe("recall sessions", () => {
  it("prioritizes mistakes before unseen and previously correct questions", () => {
    const p = emptyProgress();
    const pool = QUESTIONS.slice(0, 3);
    p.quiz[pool[0].id] = { correct: true, attempts: 1 };
    p.quiz[pool[2].id] = { correct: false, attempts: 1 };
    expect(focusQuestions(pool, p, 2).map((q) => q.id)).toEqual([pool[2].id, pool[1].id]);
  });
  it("schedules known cards for 1, 3 and 7 days and resets a lapse", () => {
    let c = scheduleCard(undefined, true, 1000);
    expect(c).toEqual({ box: 1, dueAt: 1000 + 86400000 });
    c = scheduleCard(c, true, 1000);
    expect(c.dueAt).toBe(1000 + 3 * 86400000);
    c = scheduleCard(c, true, 1000);
    expect(c.dueAt).toBe(1000 + 7 * 86400000);
    expect(cardDue(c, c.dueAt - 1)).toBe(false);
    expect(cardDue(c, c.dueAt)).toBe(true);
    expect(scheduleCard(c, false, 1000)).toEqual({ box: 0, dueAt: 601000 });
  });
});

describe("CFG graph/trace consistency", () => {
  it.each([
    ["exp", { x: "1", n: "2" }],
    ["exp", { x: "2", n: "-3" }],
    ["printSum", { a: "3", b: "9" }],
    ["printSum", { a: "-5", b: "5" }],
    ["stats", { numbers: "4,8,15" }],
    ["stats", { numbers: "" }],
    ["binary", { a: "1,3,5", target: "4" }],
  ])("only counts real graph edges for %s", (id, raw) => {
    const snippet = SNIPPETS.find((s) => s.id === id)!;
    const trace = snippet.trace(raw as Record<string, string>);
    expect(trace.ok).toBe(true);
    const pathEdges = trace.nodeOrder.slice(1).map((to, i) => `${trace.nodeOrder[i]}->${to}`);
    expect(trace.edgeKeys).toEqual(pathEdges);
    const edges = snippet.edges.map(edgeKey);
    for (const e of trace.edgeKeys) expect(edges).toContain(e);
    expect(coverage(snippet, trace).edgePct).toBeLessThanOrEqual(100);
  });
  it("reports division by zero and does not silently truncate long traces", () => {
    expect(SNIPPETS[0].trace({ x: "0", n: "-1" }).ok).toBe(false);
    expect(SNIPPETS.find((s) => s.id === "stats")!.trace({ numbers: Array(1000).fill("1").join(",") }).ok).toBe(false);
  });
});
