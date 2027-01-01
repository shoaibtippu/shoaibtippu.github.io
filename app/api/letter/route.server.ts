import { profile } from "@/lib/cv";
import { check, type Letter } from "@/lib/letter";

/**
 * Delivers a letter from the contact page by email, through Resend (resend.com).
 * Needs RESEND_API_KEY. LETTER_FROM is the sender, and must belong to a domain verified there.
 * It answers with success only when the mail service has accepted the letter.
 */
const recent = new Map<string, number[]>();

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body || typeof body !== "object") return Response.json({ error: "invalid" }, { status: 400 });
  // A field people never see. Only programs fill it in.
  if (body.website) return Response.json({ error: "invalid" }, { status: 400 });

  const text = (v: unknown) => (typeof v === "string" ? v : "");
  const letter: Letter = { name: text(body.name), email: text(body.email), subject: text(body.subject), message: text(body.message) };
  const problems = check(letter);
  if (Object.keys(problems).length) return Response.json({ error: "invalid", problems }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not-configured" }, { status: 503 });

  const sender = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now();
  const times = (recent.get(sender) ?? []).filter((t) => now - t < 3_600_000);
  if (times.length >= 5) return Response.json({ error: "too-many" }, { status: 429 });
  if (recent.size > 5000) recent.clear();
  recent.set(sender, [...times, now]);

  const oneLine = (v: string) => v.replace(/\s+/g, " ").trim();
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LETTER_FROM ?? "Portfolio <onboarding@resend.dev>",
        to: [profile.email],
        reply_to: letter.email.trim(),
        subject: `Portfolio letter: ${oneLine(letter.subject)}`,
        text: `From: ${oneLine(letter.name)} <${letter.email.trim()}>\n\n${letter.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!sent.ok) {
      console.error("Letter not accepted by the mail service:", sent.status);
      return Response.json({ error: "not-sent" }, { status: 502 });
    }
  } catch (error) {
    console.error("Letter could not reach the mail service:", error);
    return Response.json({ error: "not-sent" }, { status: 502 });
  }
  return Response.json({ sent: true });
}
