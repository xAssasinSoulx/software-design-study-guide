import { useEffect, useMemo, useRef, useState } from "react";
import { MODULES } from "./data/modules";
import { levelFor } from "./lib/progress";
import { searchAll, type Hit } from "./lib/search";
import { useProgress } from "./progress-context";
import { CardsPage } from "./pages/CardsPage";
import { ComparePage } from "./pages/ComparePage";
import { Dashboard } from "./pages/Dashboard";
import { CheatSheet } from "./pages/CheatSheet";
import { MockPage } from "./pages/MockPage";
import { NotesPage } from "./pages/NotesPage";
import { QuizPage } from "./pages/QuizPage";
import { SamplePage } from "./pages/SamplePage";
import { CfgLab, IspLab, JmlLab, PatternLab, PriorityLab } from "./pages/labs";

function route(): string {
  const raw = window.location.hash.replace(/^#/, "");
  return raw.startsWith("/") ? raw : "/";
}

export function App() {
  const [path, setPath] = useState(route);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const { progress, setTheme, storageAvailable } = useProgress();
  const level = levelFor(progress.xp);

  useEffect(() => {
    const onHash = () => { setPath(route()); setNavigationOpen(false); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === "/" && !typing) {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const page = useMemo(() => renderPage(path), [path]);

  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn"
        href="#study-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("study-content")?.focus();
        }}
      >
        Skip to study content
      </a>
      <aside className="study-sidebar md:sticky md:top-0 md:h-screen overflow-y-auto border-b md:border-b-0 md:border-r border-line bg-card/80 px-4 py-4">
        <a href="#/" className="block">
          <p className="kicker">EECS 3311 A · Fall 2026</p>
          <p className="font-serif text-2xl leading-tight mt-1">Software Design</p>
        </a>
        <p className="mt-3 text-sm text-ink/70">
          Level {level.level} · {level.name}
          <span className="block text-xs">
            {progress.xp} XP · streak {progress.streak}
          </span>
        </p>
        <button className="btn md:hidden mt-3" aria-controls="primary-navigation" aria-expanded={navigationOpen} onClick={() => setNavigationOpen((open) => !open)}>{navigationOpen ? "Close navigation" : "Browse study topics"}</button>
        <nav id="primary-navigation" className={`mt-4 gap-1 text-sm ${navigationOpen ? "grid" : "hidden"} md:grid`} aria-label="Primary">
          <Nav href="#/" label="Dashboard" />
          <Nav href="#/quiz/focus" label="Focus session" />
          <Nav href="#/quiz" label="Quiz arena" />
          <Nav href="#/quiz/missed" label="Missed questions" />
          <Nav href="#/mock" label="Mock final" />
          <Nav href="#/compare" label="Compare these" />
          <Nav href="#/cards" label="Flashcards" />
          <Nav href="#/sample" label="Sample exam" />
          <Nav href="#/cheatsheet" label="JML cheat sheet" />
          <p className="kicker mt-3">Labs</p>
          <Nav href="#/labs/priority" label="Test prioritization" />
          <Nav href="#/labs/cfg" label="CFG and coverage" />
          <Nav href="#/labs/jml" label="JML workbench" />
          <Nav href="#/labs/patterns" label="Pattern identifier" />
          <Nav href="#/labs/isp" label="Input space" />
          <p className="kicker mt-3">Notes</p>
          {MODULES.map((m) => (
            <Nav key={m.id} href={`#/notes/${m.id}`} label={m.short} />
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-paper/90 px-4 py-3 backdrop-blur">
          <button className="btn" type="button" onClick={() => setSearchOpen(true)}>
            Search <span className="text-xs font-mono text-ink/60">/</span>
          </button>
          <div className="flex items-center gap-2">
            <a className="btn" href="#/mock">
              120-min mock
            </a>
            <button
              className="btn"
              type="button"
              onClick={() => setTheme(progress.theme === "dark" ? "light" : "dark")}
              aria-label="Toggle colour theme"
            >
              {progress.theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </header>
        <main id="study-content" tabIndex={-1} className="px-4 py-6 md:px-8 max-w-5xl min-w-0" key={path}>
          {!storageAvailable && (
            <p role="status" className="panel p-3 mb-4">
              Browser storage is unavailable. You can study, but progress may be lost when you close this tab.
            </p>
          )}
          {page}
        </main>
      </div>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </div>
  );
}

function Nav({ href, label }: { href: string; label: string }) {
  const current = route().split("?")[0];
  const active = current === href.slice(1);
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-lg px-2 py-1 ${active ? "bg-crimson/10 text-crimson" : "hover:bg-ink/5"}`}
    >
      {label}
    </a>
  );
}

function renderPage(path: string) {
  const [pathname, query = ""] = path.split("?");
  const params = new URLSearchParams(query);
  const [head, a] = pathname.split("/").filter(Boolean);
  if (!head) return <Dashboard />;
  if (head === "notes") return <NotesPage moduleId={a} sectionId={params.get("s") ?? undefined} />;
  if (head === "quiz") return <QuizPage mode={a} focusId={params.get("q") ?? undefined} />;
  if (head === "mock") return <MockPage />;
  if (head === "compare") return <ComparePage />;
  if (head === "cards") return <CardsPage moduleId={a ?? "all"} />;
  if (head === "sample") return <SamplePage />;
  if (head === "cheatsheet") return <CheatSheet />;
  if (head === "labs") {
    if (a === "priority") return <PriorityLab />;
    if (a === "cfg") return <CfgLab />;
    if (a === "jml") return <JmlLab />;
    if (a === "patterns") return <PatternLab />;
    if (a === "isp") return <IspLab />;
  }
  return <Dashboard />;
}

function SearchModal({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => searchAll(q), [q]);
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dialog.current?.querySelector<HTMLInputElement>("input")?.focus();
    return () => previous?.focus();
  }, []);
  return (
    <div className="fixed inset-0 z-40 bg-ink/40 p-4" onClick={onClose} role="presentation">
      <div
        className="panel mx-auto mt-16 max-w-xl p-4"
        ref={dialog}
        role="dialog"
        aria-modal="true"
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const elements = dialog.current?.querySelectorAll<HTMLElement>("input, button, a[href]");
          if (!elements?.length) return;
          const first = elements[0],
            last = elements[elements.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }}
        aria-label="Search the study guide"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          aria-label="Search notes, questions, and labs"
          className="field"
          placeholder="Search notes, questions, labs…"
          value={q}
          onChange={(event) => setQ(event.target.value)}
        />
        <button className="btn mt-2" onClick={onClose}>
          Close search
        </button>
        <ul className="mt-3 max-h-80 overflow-auto divide-y divide-line">
          {hits.map((hit, index) => (
            <li key={`${hit.href}-${hit.title}-${index}`}>
              <a href={hit.href} onClick={onClose} className="block py-2">
                <HitRow hit={hit} />
              </a>
            </li>
          ))}
          {q && hits.length === 0 && <li className="py-3 text-sm">Nothing matches that.</li>}
        </ul>
      </div>
    </div>
  );
}

function HitRow({ hit }: { hit: Hit }) {
  return (
    <>
      <span className="kicker">{hit.kind}</span>
      <span className="block font-medium">{hit.title}</span>
    </>
  );
}
