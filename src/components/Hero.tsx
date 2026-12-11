import Image from "next/image";
import { profile } from "@/content";

// The headline is split into lines so each can rise in on load.
const lines = ["I build full stack", "products with Next.js", "and Node.js, plus", "mobile apps with Flutter."];

export default function Hero() {
  return (
    <section id="top" className="wrap grid gap-12 pt-14 pb-20 md:grid-cols-[1fr_minmax(16rem,22rem)] md:items-end md:pt-24 md:pb-28">
      <div>
        <p className="mb-6 text-muted">
          {profile.name}, {profile.role.toLowerCase()}
        </p>
        <h1 className="hero-title" aria-label={profile.headline}>
          {lines.map((l, i) => (
            <span className="line" key={l} aria-hidden="true">
              <span>{l}{i < lines.length - 1 ? " " : ""}</span>
            </span>
          ))}
        </h1>
        <p className="mt-8 max-w-[38rem] text-lg text-muted">{profile.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#work" className="btn btn-primary">
            See my work
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-ghost">
            Email me
          </a>
        </div>
      </div>

      <figure className="max-w-[22rem]">
        <div className="portrait">
          <Image src={profile.photo} alt={`Portrait of ${profile.name}`} fill priority sizes="(min-width: 768px) 22rem, 90vw" />
        </div>
        <figcaption className="mt-4 flex items-start gap-3 text-sm text-muted">
          <span className="dot-live mt-1.5" aria-hidden="true" />
          <span>
            {profile.status}
            <br />
            {profile.location}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
