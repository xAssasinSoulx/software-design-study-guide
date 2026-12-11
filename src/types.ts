export const MODULE_IDS = [
  "oop",
  "junit",
  "uml",
  "solid",
  "creational",
  "structural",
  "behavioral",
  "process",
  "testing",
  "cfg",
  "jml",
  "agents",
] as const;

export type ModuleId = (typeof MODULE_IDS)[number];

export type Question = {
  id: string;
  module: ModuleId;
  kind: "mcq" | "tf";
  prompt: string;
  choices?: string[];
  answer: number | boolean;
  explanation: string;
  source?: string;
};

export type Flashcard = {
  id: string;
  module: ModuleId;
  front: string;
  back: string;
};

export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "analogy"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "code"; language: string; caption?: string; code: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; text: string };

export type NoteSection = {
  id: string;
  heading: string;
  blocks: NoteBlock[];
};

export type ModuleInfo = {
  id: ModuleId;
  title: string;
  short: string;
  examWeight: "core" | "supporting" | "lower";
  blurb: string;
};

export type ComparePair = {
  id: string;
  left: string;
  right: string;
  prompt: string;
  modelAnswer: string;
  keyPoints: string[];
  module: ModuleId;
  source: string;
};

export type StoredProgress = {
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  theme: "light" | "dark";
  quiz: Record<string, { correct: boolean; attempts: number }>;
  missed: string[];
  cards: Record<string, { box: number; dueAt?: number }>;
  notesRead: string[];
  labs: Record<string, number>;
  compares: string[];
};
