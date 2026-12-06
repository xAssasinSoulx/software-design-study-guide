import { COMPARES } from "../data/compare";
import { FLASHCARDS } from "../data/flashcards";
import { CONTRACTS } from "../data/jmlLab";
import { MODULES } from "../data/modules";
import { NOTES } from "../data/notes";
import { SCENARIOS } from "../data/patternsLab";
import { QUESTIONS } from "../data/questions";
import { WALKTHROUGH } from "../data/sampleExam";
import type { ModuleId } from "../types";

export type Hit = { href: string; kind: string; title: string; text: string; module?: ModuleId };

function blob(parts: Array<string | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function buildIndex(): Hit[] {
  const hits: Hit[] = [
    { href: "#/", kind: "Page", title: "Dashboard", text: "countdown exam focus mastery xp streak" },
    { href: "#/quiz", kind: "Page", title: "Quiz arena", text: "multiple choice true false missed" },
    { href: "#/mock", kind: "Page", title: "Mock final", text: "120 minutes MCQ written rubric" },
    { href: "#/compare", kind: "Page", title: "Compare these", text: "aggregation builder adapter randoop" },
    { href: "#/cards", kind: "Page", title: "Flashcards", text: "recall mastery keyboard" },
    { href: "#/sample", kind: "Page", title: "Sample exam walkthrough", text: "winter 2022 solution marking" },
    { href: "#/cheatsheet", kind: "Page", title: "JML cheat sheet", text: "requires ensures old result forall" },
    { href: "#/labs/priority", kind: "Lab", title: "Test prioritization lab", text: "total additional statement coverage TC" },
    { href: "#/labs/cfg", kind: "Lab", title: "CFG and coverage lab", text: "exp_by_squaring basic block branch" },
    { href: "#/labs/jml", kind: "Lab", title: "JML workbench", text: "heapify contract invariant" },
    { href: "#/labs/patterns", kind: "Lab", title: "Design pattern identifier", text: "visitor UML singleton factory" },
    { href: "#/labs/isp", kind: "Lab", title: "Input space lab", text: "each choice pair-wise triangle base choice" },
  ];
  for (const m of MODULES) {
    hits.push({ href: `#/notes/${m.id}`, kind: "Notes", title: m.title, text: m.blurb, module: m.id });
  }
  for (const [id, sections] of Object.entries(NOTES) as [ModuleId, (typeof NOTES)[ModuleId]][]) {
    for (const s of sections) {
      const text = s.blocks
        .map((b) => {
          if (b.type === "p" || b.type === "analogy" || b.type === "callout") return b.text;
          if (b.type === "bullets") return b.items.join(" ");
          if (b.type === "code") return b.code;
          return b.rows.flat().join(" ");
        })
        .join(" ");
      hits.push({ href: `#/notes/${id}?s=${s.id}`, kind: "Notes", title: s.heading, text, module: id });
    }
  }
  for (const q of QUESTIONS) {
    hits.push({
      href: `#/quiz/${q.module}?q=${q.id}`,
      kind: "Question",
      title: q.prompt.slice(0, 90),
      text: blob([q.prompt, q.explanation, ...(q.choices ?? [])]),
      module: q.module,
    });
  }
  for (const card of FLASHCARDS) {
    hits.push({ href: `#/cards/${card.module}`, kind: "Card", title: card.front, text: card.back, module: card.module });
  }
  for (const pair of COMPARES) {
    hits.push({
      href: "#/compare",
      kind: "Compare",
      title: `${pair.left} vs ${pair.right}`,
      text: blob([pair.prompt, pair.modelAnswer, ...pair.keyPoints]),
      module: pair.module,
    });
  }
  for (const w of WALKTHROUGH) {
    hits.push({ href: "#/sample", kind: "Sample exam", title: w.title, text: blob([w.prompt, w.official, w.variant.prompt, w.variant.model]) });
  }
  for (const p of CONTRACTS) {
    hits.push({ href: "#/labs/jml", kind: "Lab", title: p.title, text: blob([p.code, p.model, p.explanation]) });
  }
  for (const s of SCENARIOS) {
    hits.push({ href: "#/labs/patterns", kind: "Lab", title: s.title, text: blob([s.story, s.why, s.answer]) });
  }
  return hits;
}

const INDEX = buildIndex();

export function searchAll(query: string, limit = 30): Hit[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  const scored = INDEX.map((hit) => {
    const hay = `${hit.title} ${hit.text} ${hit.kind}`.toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (!hay.includes(t)) return { hit, score: 0 };
      score += hit.title.toLowerCase().includes(t) ? 3 : 1;
    }
    return { hit, score };
  })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title));
  return scored.slice(0, limit).map((s) => s.hit);
}
