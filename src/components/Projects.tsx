import { featuredProject as f, projects } from "@/content";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Things I built on my own time</h2>
          <p className="lede">Personal projects where I pick the stack and own every decision.</p>
        </div>

        <article className="feature">
          <div>
            <p className="text-sm text-signal">{f.kind}</p>
            <h3 className="mt-2 font-display text-4xl font-bold tracking-tight [font-stretch:80%] sm:text-5xl">{f.name}</h3>
            <p className="mt-5 max-w-[34rem] text-lg">{f.description}</p>
            <ul className="points mt-5 grid gap-2 text-muted">
              {f.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {f.live && (
                <a href={f.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Try BuyBot live
                </a>
              )}
              <ul className="tag-list" aria-label="Stack">
                {f.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Illustrative exchange, not a real transcript */}
          <div className="chat-mock" aria-label="Example BuyBot conversation">
            <p className="bubble bubble-user">I need noise-cancelling headphones for long flights, under $200.</p>
            <p className="bubble bubble-bot">
              Here are three picks with strong ANC and 30+ hour battery. The second folds flat, which helps in a carry-on.
            </p>
            <div className="grid grid-cols-3 gap-2" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border border-line p-2">
                  <div className="aspect-square rounded-md bg-panel" />
                  <div className="mt-2 h-1.5 w-4/5 rounded bg-line" />
                  <div className="mt-1.5 h-1.5 w-2/5 rounded bg-signal/70" />
                </div>
              ))}
            </div>
          </div>
        </article>

        <ul className="mt-14">
          {projects.map((p) => (
            <li key={p.name} className="project-row">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight [font-stretch:88%]">{p.name}</h3>
                <p className="text-sm text-muted">{p.kind}</p>
              </div>
              <div>
                <p className="max-w-[56ch]">{p.description}</p>
                <ul className="tag-list mt-2" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-5 text-sm">
                {p.live && (
                  <a href={p.live} className="link" target="_blank" rel="noreferrer">
                    Live site
                  </a>
                )}
                {p.code && (
                  <a href={p.code} className="link" target="_blank" rel="noreferrer">
                    Source on GitHub
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
