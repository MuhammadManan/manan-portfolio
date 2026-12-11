"use client";

import { useState } from "react";

const suggestions = [
  "What did you own on the Sylvan project?",
  "Have you worked with Stripe Connect?",
  "What AI work have you done?",
];

export default function AskWidget() {
  const [q, setQ] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || loading) return;
    setQ(text);
    setLoading(true);
    setAnswer("");
    setError("");
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "The assistant couldn't answer. Email me instead.");
      setAnswer(data.answer);
    } catch (e) {
      setError(e instanceof Error ? e.message : "The assistant couldn't answer. Email me instead.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ask" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">Ask about my work</h2>
          <p className="lede">
            A small assistant I built on the Claude API. It answers from my resume and project notes, so for anything
            else, email me.
          </p>
        </div>

        <form
          className="flex max-w-3xl flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            ask(q);
          }}
        >
          <label htmlFor="ask-input" className="sr-only">
            Your question
          </label>
          <input
            id="ask-input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            maxLength={300}
            placeholder="Ask a question about my experience"
            className="min-w-0 flex-1 rounded-full border border-line bg-panel px-5 py-3 placeholder:text-muted/70 focus:border-signal focus:outline-none"
          />
          <button className="btn btn-primary justify-center" disabled={loading}>
            {loading ? "Thinking" : "Ask"}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              className="rounded-full border border-line px-3.5 py-1.5 text-sm text-muted hover:border-muted hover:text-text"
            >
              {s}
            </button>
          ))}
        </div>

        <div aria-live="polite" className="mt-8 max-w-3xl">
          {answer && <p className="whitespace-pre-line rounded-2xl border border-line bg-panel p-5">{answer}</p>}
          {error && <p className="text-signal">{error}</p>}
        </div>
      </div>
    </section>
  );
}
