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
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return { ...emptyProgress(), ...parsed, theme: parsed.theme === "dark" ? "dark" : "light" };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: StoredProgress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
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
