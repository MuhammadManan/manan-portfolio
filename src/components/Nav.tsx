import { profile } from "@/content";

const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="font-display text-lg font-bold tracking-tight [font-stretch:80%]">
          {profile.shortName}
          <span className="text-signal">.</span>
        </a>
        <ul className="hidden items-center gap-8 text-[0.95rem] text-muted sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resume} className="btn btn-ghost !py-2 text-sm" download>
          Download resume
        </a>
      </nav>
    </header>
  );
}
