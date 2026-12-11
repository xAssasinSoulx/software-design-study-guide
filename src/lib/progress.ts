import type { StoredProgress } from "../types";

export const STORAGE_KEY = "eecs3311-study-guide-v1";

export const EXAM_AT = new Date("2026-12-12T14:00:00-05:00");

export const emptyProgress = (): StoredProgress => ({
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  theme: "light",
  quiz: {},
  missed: [],
  cards: {},
  notesRead: [],
  labs: {},
  compares: [],
});

export function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    return normalizeProgress(JSON.parse(raw));
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: StoredProgress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    return true;
  } catch {
    return false;
  }
}

const object = (v: unknown): v is Record<string, unknown> => v !== null && typeof v === "object" && !Array.isArray(v);
const count = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v >= 0;
const strings = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string"))] : []);

export function normalizeProgress(value: unknown): StoredProgress {
  const p = emptyProgress();
  if (!object(value)) return p;
  if (count(value.xp)) p.xp = value.xp;
  if (count(value.streak)) p.streak = value.streak;
  if (typeof value.lastStudyDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.lastStudyDate)) p.lastStudyDate = value.lastStudyDate;
  p.theme = value.theme === "dark" ? "dark" : "light";
  if (object(value.quiz))
    p.quiz = Object.fromEntries(
      Object.entries(value.quiz).filter(([, q]) => object(q) && typeof q.correct === "boolean" && count(q.attempts)),
    ) as StoredProgress["quiz"];
  if (object(value.cards))
    p.cards = Object.fromEntries(
      Object.entries(value.cards)
        .filter(([, c]) => object(c) && count(c.box) && c.box <= 3)
        .map(([id, c]) => {
          const card = c as Record<string, unknown>;
          return [id, { box: card.box, ...(count(card.dueAt) ? { dueAt: card.dueAt } : {}) }];
        }),
    ) as StoredProgress["cards"];
  if (object(value.labs)) p.labs = Object.fromEntries(Object.entries(value.labs).filter(([, n]) => count(n))) as StoredProgress["labs"];
  p.notesRead = strings(value.notesRead);
  p.compares = strings(value.compares);
  // Rebuild this derived list so corrupt/stale entries cannot hide missed answers.
  p.missed = Object.entries(p.quiz)
    .filter(([, q]) => !q.correct)
    .map(([id]) => id);
  return p;
}

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export function touchStreak(p: StoredProgress): StoredProgress {
  const today = todayKey();
  if (p.lastStudyDate === today) return p;
  const streak = p.lastStudyDate === yesterdayKey() ? p.streak + 1 : 1;
  return { ...p, streak, lastStudyDate: today };
}

export function award(p: StoredProgress, xp: number): StoredProgress {
  return touchStreak({ ...p, xp: p.xp + xp });
}

export const LEVELS: { xp: number; name: string }[] = [
  { xp: 0, name: "Reader" },
  { xp: 80, name: "Apprentice" },
  { xp: 200, name: "Unit tester" },
  { xp: 400, name: "Pattern spotter" },
  { xp: 700, name: "Contract writer" },
  { xp: 1100, name: "Designer" },
  { xp: 1600, name: "Architect" },
];

export function levelFor(xp: number): { level: number; name: string; next: number | null; into: number } {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].xp) idx = i;
  const current = LEVELS[idx];
  const next = LEVELS[idx + 1];
  const span = next ? next.xp - current.xp : 1;
  const into = next ? Math.min(100, Math.round(((xp - current.xp) / span) * 100)) : 100;
  return { level: idx + 1, name: current.name, next: next ? next.xp : null, into };
}

export function countdown(now = new Date()): { label: string; past: boolean; parts: { n: number; u: string }[] } {
  const ms = EXAM_AT.getTime() - now.getTime();
  if (ms <= 0) return { label: "The exam window has started.", past: true, parts: [] };
  const totalMin = Math.floor(ms / 60000);
  const days = Math.floor(totalMin / (60 * 24));
  const hours = Math.floor((totalMin - days * 24 * 60) / 60);
  const minutes = totalMin % 60;
  return {
    past: false,
    label: `${days}d ${hours}h ${minutes}m`,
    parts: [
      { n: days, u: "days" },
      { n: hours, u: "hours" },
      { n: minutes, u: "min" },
    ],
  };
}
