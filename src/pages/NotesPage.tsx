import { useEffect } from "react";
import { moduleById, MODULES } from "../data/modules";
import { NOTES } from "../data/notes";
import type { NoteBlock } from "../types";
import { useProgress } from "../progress-context";

export function NotesPage({ moduleId, sectionId }: { moduleId?: string; sectionId?: string }) {
  const mod = moduleById(moduleId ?? "");
  const { markNote, progress } = useProgress();
  useEffect(() => {
    if (mod) markNote(`open:${mod.id}`);
  }, [mod, markNote]);
  useEffect(() => {
    if (!sectionId) return;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [sectionId, mod]);
  if (!mod) {
    return (
      <div className="grid gap-3">
        <h1 className="font-serif text-4xl">Study notes</h1>
        <p>Pick a module. Each one is short on purpose: one idea, an analogy, then the exam’s wording.</p>
        {MODULES.map((m) => (
          <a key={m.id} href={`#/notes/${m.id}`} className="panel p-4 block">
            <span className="font-semibold">{m.title}</span>
            <span className="block text-sm text-ink/70">{m.blurb}</span>
          </a>
        ))}
      </div>
    );
  }
  const sections = NOTES[mod.id];
  return (
    <article className="grid gap-4">
      <header>
        <p className="kicker">{mod.examWeight === "lower" ? "Lower exam priority" : "Study notes"}</p>
        <h1 className="font-serif text-4xl">{mod.title}</h1>
        <p className="mt-2 text-ink/80">{mod.blurb}</p>
      </header>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="panel p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-serif text-2xl">{section.heading}</h2>
            <button className="btn" type="button" onClick={() => markNote(`${mod.id}:${section.id}`)}>
              {progress.notesRead.includes(`${mod.id}:${section.id}`) ? "Read" : "Mark read"}
            </button>
          </div>
          <div className="prose">
            {section.blocks.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
        </section>
      ))}
      <p>
        <a className="btn" href={`#/quiz/${mod.id}`}>
          Quiz this module
        </a>
      </p>
    </article>
  );
}

function BlockView({ block }: { block: NoteBlock }) {
  if (block.type === "p") return <p>{block.text}</p>;
  if (block.type === "analogy")
    return (
      <p className="rounded-xl bg-gold/10 px-3 py-2">
        <span className="kicker">Analogy</span> {block.text}
      </p>
    );
  if (block.type === "callout") return <p className="rounded-xl border border-crimson/40 px-3 py-2">{block.text}</p>;
  if (block.type === "bullets")
    return (
      <ul className="list-disc pl-5 space-y-1">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  if (block.type === "code")
    return (
      <figure>
        {block.caption && <figcaption className="text-xs text-ink/60 mb-1">{block.caption}</figcaption>}
        <pre className="overflow-auto rounded-xl bg-ink text-paper p-3 text-sm dark:bg-black/40">{block.code}</pre>
      </figure>
    );
  return (
    <div className="overflow-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr>
            {block.headers.map((h) => (
              <th key={h} className="border-b border-line text-left py-1 pr-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell) => (
                <td key={cell} className="border-b border-line/70 py-1 pr-3 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
