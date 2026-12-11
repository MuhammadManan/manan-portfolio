import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WorkGraph from "@/components/WorkGraph";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import AskWidget from "@/components/AskWidget";
import { profile } from "@/content";

// The assistant section only renders when an API key is configured.
const askEnabled = Boolean(process.env.ANTHROPIC_API_KEY);

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <section id="work" className="section">
          <div className="wrap">
            <div className="section-head">
              <h2 className="h2">Where I&apos;ve shipped</h2>
              <p className="lede">
                Three companies, one main branch. Open any project to see what I owned on it.
              </p>
            </div>
            <WorkGraph />
          </div>
        </section>

        <Projects />
        <Skills />
        {askEnabled && <AskWidget />}

        <section id="contact" className="section">
          <div className="wrap">
            <h2 className="h2 max-w-[18ch]">Hiring for a full stack or AI role? Let&apos;s talk.</h2>
            <a href={`mailto:${profile.email}`} className="mail link mt-8 block !no-underline hover:!text-signal">
              {profile.email}
            </a>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="link">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.resume} download className="link">
                  Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <footer className="border-t border-line py-8 text-sm text-muted">
        <div className="wrap flex flex-wrap justify-between gap-4">
          <p>{profile.name}, {profile.location}</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </footer>
    </>
  );
}
