"use client";

import { useState } from "react";
import { work, type Commit } from "@/content";

function CommitRow({ c, open, onToggle }: { c: Commit; open: boolean; onToggle: () => void }) {
  const id = `commit-${c.hash}`;
  return (
    <li className="commit" data-open={open}>
      <span className="commit-node" aria-hidden="true" />
      <button className="commit-toggle" aria-expanded={open} aria-controls={id} onClick={onToggle}>
        <span>
          <span className="hash">{c.hash}</span>
          <span className="mt-1 block font-display text-xl font-semibold tracking-tight [font-stretch:88%] sm:text-2xl">
            {c.title}
          </span>
          {c.client && <span className="block text-sm text-muted">for {c.client}</span>}
        </span>
        <span className="chev mt-6 text-2xl leading-none" aria-hidden="true">
          +
        </span>
      </button>
      <div className="commit-body" id={id}>
        <div>
          <div className="pb-6 pt-1">
            <p className="max-w-[62ch]">{c.summary}</p>
            <ul className="points mt-4 grid gap-2 text-muted">
              {c.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ul className="tag-list" aria-label="Stack">
                {c.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {c.link && (
                <a href={c.link.href} target="_blank" rel="noreferrer" className="link text-sm">
                  Visit {c.link.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function WorkGraph() {
  // The flagship client project starts open.
  const [open, setOpen] = useState<Set<string>>(() => new Set([work[0].commits[0].hash]));
  const toggle = (h: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(h)) next.delete(h);
      else next.add(h);
      return next;
    });

  return (
    <div className="graph">
      <span className="graph-rail" aria-hidden="true" />
      <ol>
        {work.map((b) => (
          <li key={b.company} className="employer" data-current={!!b.current}>
            <span className="employer-node" aria-hidden="true" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="font-display text-2xl font-bold tracking-tight [font-stretch:85%] sm:text-3xl">{b.company}</h3>
              <p className="text-sm text-muted">
                {b.period}, {b.place}
              </p>
            </div>
            <p className="text-muted">{b.role}</p>
            <ol className="lane">
              {b.commits.map((c) => (
                <CommitRow key={c.hash} c={c} open={open.has(c.hash)} onToggle={() => toggle(c.hash)} />
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </div>
  );
}
