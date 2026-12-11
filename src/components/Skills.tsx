import { credentials, education, skills } from "@/content";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap grid gap-16 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="section-head">
            <h2 className="h2">What I work with</h2>
          </div>
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-display text-lg font-semibold [font-stretch:88%]">{s.group}</dt>
                <dd className="mt-1 text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <div className="section-head">
            <h2 className="h2">Training</h2>
          </div>
          <ul className="grid">
            {credentials.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
                <span>
                  {c.title}
                  <span className="block text-sm text-muted">{c.issuer}</span>
                </span>
                {c.detail && <span className="shrink-0 text-sm text-muted">{c.detail}</span>}
              </li>
            ))}
            <li className="flex items-baseline justify-between gap-4 border-t border-line py-3">
              <span>
                {education.degree}
                <span className="block text-sm text-muted">{education.school}</span>
              </span>
              <span className="shrink-0 text-right text-sm text-muted">
                {education.period}
                <br />
                {education.detail}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
