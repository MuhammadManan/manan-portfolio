# Muhammad Manan Azhar: portfolio

This is my personal portfolio, built with Next.js 16 (App Router) and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit content

All copy is in `src/content.ts`: profile, work history, projects, skills and training. Swap these files in `public/` to update them:

- `manan.png`: the portrait
- `Muhammad-Manan-Azhar-Resume.pdf`: the resume download

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel. No configuration needed.
3. After the first deploy, set `profile.siteUrl` in `src/content.ts` to your real URL so social previews resolve.

## Optional: "Ask about my work" assistant

The site includes an assistant (`src/app/api/ask/route.ts`) that answers visitor questions from `src/content.ts` using the Claude API. It only appears once a key is set:

```
ANTHROPIC_API_KEY=sk-ant-...
# optional, defaults to claude-haiku-5-5
ANTHROPIC_MODEL=claude-haiku-5-5
```

Add these under Vercel's Environment Variables, then redeploy. The page checks for the key at build time, so the section shows up after the next build.

## Structure

```
src/
  content.ts              all site copy
  app/
    layout.tsx            metadata, fonts
    page.tsx              page composition and contact section
    globals.css           design tokens and component styles
    api/ask/route.ts      Claude-backed Q&A endpoint
  components/
    Nav.tsx  Hero.tsx  WorkGraph.tsx  Projects.tsx  Skills.tsx  AskWidget.tsx
```
