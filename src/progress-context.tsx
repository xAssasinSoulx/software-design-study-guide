import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { award, emptyProgress, loadProgress, saveProgress } from "./lib/progress";
import { scheduleCard } from "./lib/study";
import type { StoredProgress } from "./types";

type API = {
  progress: StoredProgress;
  storageAvailable: boolean;
  setTheme: (theme: "light" | "dark") => void;
  recordQuiz: (id: string, correct: boolean) => void;
  recordCard: (id: string, known: boolean) => void;
  markNote: (sectionId: string) => void;
  markLab: (id: string) => void;
  markCompare: (id: string) => void;
  reset: () => void;
};

const Ctx = createContext<API | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());

  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    setStorageAvailable(saveProgress(progress));
    document.documentElement.classList.toggle("dark", progress.theme === "dark");
  }, [progress]);

  const api = useMemo<API>(
    () => ({
      progress,
      storageAvailable,
      setTheme: (theme) => setProgress((p) => ({ ...p, theme })),
      recordQuiz: (id, correct) =>
        setProgress((p) => {
          const prev = p.quiz[id];
          const quiz = { ...p.quiz, [id]: { correct, attempts: (prev?.attempts ?? 0) + 1 } };
          const missed = correct ? p.missed.filter((m) => m !== id) : p.missed.includes(id) ? p.missed : [...p.missed, id];
          const xp = !prev ? (correct ? 10 : 2) : correct && !prev.correct ? 8 : 0;
          return award({ ...p, quiz, missed }, xp);
        }),
      recordCard: (id, known) =>
        setProgress((p) => {
          const box = p.cards[id]?.box ?? 0;
          const next = scheduleCard(p.cards[id], known);
          const xp = known && box < 3 ? 5 : 0;
          return award({ ...p, cards: { ...p.cards, [id]: next } }, xp);
        }),
      markNote: (sectionId) =>
        setProgress((p) => (p.notesRead.includes(sectionId) ? p : award({ ...p, notesRead: [...p.notesRead, sectionId] }, 15))),
      markLab: (id) =>
        setProgress((p) => award({ ...p, labs: { ...p.labs, [id]: (p.labs[id] ?? 0) + 1 } }, (p.labs[id] ?? 0) === 0 ? 20 : 4)),
      markCompare: (id) =>
        setProgress((p) => (p.compares.includes(id) ? p : award({ ...p, compares: [...p.compares, id] }, 8))),
      reset: () => setProgress((p) => ({ ...emptyProgress(), theme: p.theme })),
    }),
    [progress, storageAvailable],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useProgress(): API {
  const value = useContext(Ctx);
  if (!value) throw new Error("useProgress outside provider");
  return value;
}
