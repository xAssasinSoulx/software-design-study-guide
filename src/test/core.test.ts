import { describe, expect, it } from "vitest";
import { FLASHCARDS } from "../data/flashcards";
import { QUESTIONS } from "../data/questions";
import { MODULES } from "../data/modules";
import { SNIPPETS, coverage } from "../lib/cfg";
import {
  TRIANGLE,
  TRIANGLE_PAIRWISE_SLIDE,
  allCombinationsCount,
  baseChoice,
  eachChoice,
  eachChoiceSatisfied,
  pairWiseSatisfied,
  pairwise,
} from "../lib/isp";
import { levelFor } from "../lib/progress";
import {
  SAMPLE_ADDITIONAL_ORDERS,
  SAMPLE_Q3,
  checkAdditional,
  counts,
  formatTotalOrder,
  totalGroups,
} from "../lib/prioritization";
import { searchAll } from "../lib/search";

describe("question bank", () => {
  it("has at least 180 questions with unique ids and valid answers", () => {
    expect(QUESTIONS.length).toBeGreaterThanOrEqual(180);
    const ids = new Set(QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(QUESTIONS.length);
    for (const q of QUESTIONS) {
      expect(q.explanation.length).toBeGreaterThan(10);
      expect(MODULES.some((m) => m.id === q.module)).toBe(true);
      if (q.kind === "mcq") {
        expect(q.choices && q.choices.length >= 2).toBe(true);
        expect(typeof q.answer).toBe("number");
        expect(q.answer as number).toBeGreaterThanOrEqual(0);
        expect(q.answer as number).toBeLessThan(q.choices!.length);
      } else {
        expect(typeof q.answer).toBe("boolean");
      }
    }
  });

  it("covers every module", () => {
    for (const m of MODULES) {
      expect(QUESTIONS.filter((q) => q.module === m.id).length).toBeGreaterThanOrEqual(8);
      expect(FLASHCARDS.filter((c) => c.module === m.id).length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("sample Q3 prioritization", () => {
  it("reproduces the posted total-coverage tie groups", () => {
    const c = counts(SAMPLE_Q3);
    expect(c.TC2).toBe(5);
    expect(c.TC3).toBe(5);
    expect(c.TC5).toBe(4);
    expect(c.TC6).toBe(4);
    expect(c.TC1).toBe(3);
    expect(c.TC4).toBe(3);
    expect(c.TC7).toBe(2);
    expect(c.TC8).toBe(2);
    expect(formatTotalOrder(totalGroups(SAMPLE_Q3))).toBe("TC2|TC3, TC5|TC6, TC1|TC4, TC7|TC8");
  });

  it("accepts every posted additional order", () => {
    for (const order of SAMPLE_ADDITIONAL_ORDERS) {
      const result = checkAdditional(SAMPLE_Q3, order);
      expect(result.ok, result.reason).toBe(true);
    }
  });

  it("rejects a total-only order that is not additional", () => {
    const bad = checkAdditional(SAMPLE_Q3, ["TC2", "TC3", "TC5", "TC6", "TC1", "TC4", "TC7", "TC8"]);
    expect(bad.ok).toBe(false);
  });
});

describe("CFG traces", () => {
  it("walks the sample path for n = 2", () => {
    const exp = SNIPPETS[0];
    const trace = exp.trace({ x: "1", n: "2" });
    expect(trace.ok).toBe(true);
    expect(trace.nodeOrder.join("-")).toBe("1-2-3-4-2-6-8");
    const cov = coverage(exp, trace);
    expect(cov.branches).toBe(4);
    expect(cov.branchTotal).toBe(6);
  });

  it("sends a negative odd exponent through node 7", () => {
    const exp = SNIPPETS[0];
    const trace = exp.trace({ x: "2", n: "-3" });
    expect(trace.nodeOrder).toContain("5");
    expect(trace.nodeOrder).toContain("7");
    expect(trace.branchesHit).toContain("odd");
    expect(trace.branchesHit).toContain("neg");
  });
});

describe("input space", () => {
  it("matches the triangle each-choice row and the 16 pair-wise tests", () => {
    const ecc = eachChoice(TRIANGLE);
    expect(ecc.map((t) => t.values.join(","))).toEqual(["2,2,2", "1,1,1", "0,0,0", "-1,-1,-1"]);
    expect(TRIANGLE_PAIRWISE_SLIDE).toHaveLength(16);
    expect(pairWiseSatisfied(TRIANGLE, TRIANGLE_PAIRWISE_SLIDE)).toBe(true);
    expect(eachChoiceSatisfied(TRIANGLE, ecc)).toBe(true);
    expect(allCombinationsCount(TRIANGLE)).toBe(64);
    expect(baseChoice(TRIANGLE)).toHaveLength(10);
    expect(pairWiseSatisfied(TRIANGLE, pairwise(TRIANGLE))).toBe(true);
  });
});

describe("progress and search", () => {
  it("levels up with xp", () => {
    expect(levelFor(0).name).toBe("Reader");
    expect(levelFor(80).name).toBe("Apprentice");
    expect(levelFor(2000).name).toBe("Architect");
  });

  it("finds visitor and the sample prioritization lab", () => {
    const hits = searchAll("visitor computer");
    expect(hits.length).toBeGreaterThan(0);
    expect(searchAll("prioritization").some((h) => h.href.includes("priority"))).toBe(true);
    const question = searchAll("accept is responsible").find((hit) => hit.href.includes("be-accept"));
    if (!question) throw new Error("visitor question missing from search");
    expect(question.href).toContain("q=be-accept");
    expect(question.href.startsWith("#/quiz/behavioral")).toBe(true);
    expect(question.href.includes("#", 1)).toBe(false);
  });
});
