import { profileForAI, profile } from "@/content";

// Answers visitor questions from the portfolio content using the Claude API.
// Set ANTHROPIC_API_KEY in your Vercel project to turn this on.
export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return Response.json({ error: "The assistant is switched off right now. Email me instead." }, { status: 503 });
  }

  let question = "";
  try {
    const body = await req.json();
    question = String(body?.question ?? "").trim().slice(0, 300);
  } catch {
    return Response.json({ error: "Send a question as JSON: { question }." }, { status: 400 });
  }
  if (!question) return Response.json({ error: "Type a question first." }, { status: 400 });

  const system = `You answer questions from recruiters and clients about ${profile.name}'s professional experience, speaking as him in the first person.
Use only the facts below. If something isn't covered, say you don't have that detail here and suggest emailing ${profile.email}.
Keep answers under 120 words, plain text, no markdown, no em dashes. Decline unrelated requests politely.

${profileForAI()}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-5-5",
      max_tokens: 400,
      system,
      messages: [{ role: "user", content: question }],
    }),
  });

  if (!res.ok) {
    return Response.json({ error: "The assistant couldn't answer. Email me instead." }, { status: 502 });
  }
  const data = await res.json();
  const answer = (data.content ?? [])
    .filter((b: { type: string }) => b.type === "text")
    .map((b: { text: string }) => b.text)
    .join("\n")
    .trim();
  return Response.json({ answer });
}
