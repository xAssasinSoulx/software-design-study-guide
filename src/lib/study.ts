import type { Question, StoredProgress } from "../types";

export function shuffled<T>(items: readonly T[], random = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function focusQuestions(questions: Question[], progress: StoredProgress, size = 10): Question[] {
  const rank = (q: Question) => (progress.quiz[q.id] ? (progress.quiz[q.id].correct ? 2 : 0) : 1);
  return shuffled(questions)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, size);
}

export function cardDue(card: StoredProgress["cards"][string] | undefined, now = Date.now()): boolean {
  return !card?.dueAt || card.dueAt <= now;
}

export function scheduleCard(previous: StoredProgress["cards"][string] | undefined, known: boolean, now = Date.now()) {
  const box = known ? Math.min(3, (previous?.box ?? 0) + 1) : 0;
  const delay = known ? [0, 1, 3, 7][box] * 86400000 : 600000;
  return { box, dueAt: now + delay };
}
