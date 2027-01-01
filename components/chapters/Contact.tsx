"use client";

import { useRef, useState } from "react";
import Opener from "@/components/book/Opener";
import Spread from "@/components/book/Spread";
import { Post } from "@/components/ink/plates";
import { profile } from "@/lib/cv";
import { check, limits, type Letter, type Problems } from "@/lib/letter";

const blank: Letter = { name: "", email: "", subject: "", message: "" };
const fields = [
  { key: "name", label: "Your name", type: "text", auto: "name" },
  { key: "email", label: "Your email", type: "email", auto: "email" },
  { key: "subject", label: "Subject", type: "text", auto: "off" },
] as const;

/** True on hosts that only serve files. Letters then go through the visitor's own email app. */
const noServer = process.env.NEXT_PUBLIC_STATIC === "1";

type State = "writing" | "handed-over" | "sending" | "sent" | "failed" | "too-many" | "not-configured";
const failures: Partial<Record<State, string>> = {
  failed: "The letter could not be sent. Nothing was delivered, and your text is still here.",
  "too-many": "Several letters have arrived from you already. This one was not sent. Please try again later.",
  "not-configured": "Letters can’t be delivered from this page yet, so this one was not sent. Your text is still here.",
};
const details = [
  ["Email", profile.email, `mailto:${profile.email}`],
  ["LinkedIn", "linkedin.com/in/shoaibtippu", profile.linkedin],
  ["GitHub", "github.com/shoaibtippu", profile.github],
];

export default function Contact() {
  const [letter, setLetter] = useState(blank);
  const [problems, setProblems] = useState<Problems>({});
  const [state, setState] = useState<State>("writing");
  const form = useRef<HTMLFormElement>(null);

  const write = (key: keyof Letter) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setLetter({ ...letter, [key]: e.target.value });
    if (problems[key]) setProblems({ ...problems, [key]: undefined });
    if (state !== "sending") setState("writing");
  };

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const found = check(letter);
    setProblems(found);
    const first = (Object.keys(blank) as (keyof Letter)[]).find((k) => found[k]);
    if (first) return void form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
    if (noServer) {
      location.href = mail;
      return setState("handed-over");
    }
    const website = new FormData(e.currentTarget).get("website");
    setState("sending");
    try {
      const reply = await fetch("/api/letter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...letter, website }) });
      const answer = (await reply.json().catch(() => ({}))) as { sent?: boolean; error?: string };
      if (reply.ok && answer.sent) {
        setState("sent");
        setLetter(blank);
      } else setState(answer.error === "not-configured" || answer.error === "too-many" ? answer.error : "failed");
    } catch {
      setState("failed");
    }
  }

  const mail = `mailto:${profile.email}?subject=${encodeURIComponent(letter.subject)}&body=${encodeURIComponent(letter.message)}`;

  return (
    <>
      <Opener id="contact" number="8" name="The final letter" title="Every story leads to a new possibility." n={54} facing={<div className="lg:pt-10"><Post /></div>}>
        <dl className="mt-9">
          {details.map(([name, text, href]) => (
            <div key={name} className="flex items-baseline gap-x-3 sm:gap-x-5">
              <dt className="w-[4.6rem] shrink-0 italic text-soft">{name}</dt>
              <dd><a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="link inline-block py-2 [overflow-wrap:anywhere]">{text}</a></dd>
            </div>
          ))}
          <div className="flex gap-x-3 py-2 sm:gap-x-5"><dt className="w-[4.6rem] shrink-0 italic text-soft">Location</dt><dd>{profile.location}</dd></div>
          <div className="flex items-baseline gap-x-3 sm:gap-x-5"><dt className="w-[4.6rem] shrink-0 italic text-soft">Resume</dt><dd><a href={profile.cv} download={profile.cvName} className="link inline-block py-2">Download the PDF</a></dd></div>
        </dl>
      </Opener>
      <div className="gap" />
      <Spread chapter="The final letter" n={56} label="Letter"
        left={
          <div data-letter className="letter space-y-4 lg:mt-4">
            <p>Hello,</p>
            <p>If you’ve made it this far, you’ve explored a little of my journey, the things I’ve built, and the way I approach engineering.</p>
            <p>But the most interesting projects often begin with a conversation.</p>
            <p>Whether you have an idea, a technical challenge, a software product to build, or simply want to discuss engineering, I’d be happy to hear from you.</p>
            <p>Perhaps this is where our next story begins.</p>
            <p>Best regards,</p>
            <p className="font-serif text-3xl leading-tight">{profile.name}</p>
          </div>
        }
        right={
          <>
            <h3 className="display text-[2.7rem]">Write back</h3>
            <form ref={form} onSubmit={send} noValidate className="mt-5 space-y-5">
            {fields.map((f) => (
              <div key={f.key}>
                <label htmlFor={f.key} className="italic">{f.label}</label>
                <input id={f.key} name={f.key} type={f.type} autoComplete={f.auto} maxLength={limits[f.key]} value={letter[f.key]} onChange={write(f.key)} aria-invalid={!!problems[f.key]} aria-describedby={problems[f.key] ? `${f.key}-problem` : undefined} className="writing" />
                {problems[f.key] && <p id={`${f.key}-problem`} className="mt-1.5 text-ox">{problems[f.key]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="italic">Your message</label>
              <textarea id="message" name="message" rows={6} maxLength={limits.message} value={letter.message} onChange={write("message")} aria-invalid={!!problems.message} aria-describedby={problems.message ? "message-problem" : undefined} className={"writing resize-y"} />
              {problems.message && <p id="message-problem" className="mt-1.5 text-ox">{problems.message}</p>}
            </div>
            <div aria-hidden className="absolute -left-[9999px]">
              <label htmlFor="website">Leave this empty</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" disabled={state === "sending"} className="stamp">{state === "sending" ? "Sending" : noServer ? "Open in your email app" : "Send the letter"}</button>
            <div role="status">
              {state === "sent" && <p className="font-semibold">Your letter is on its way. Thank you for writing.</p>}
              {state === "handed-over" && <p>Your email app should open with this letter in it. It is not sent until you send it there. If nothing opens, write to <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>. Your text is still here.</p>}
              {failures[state] && <p>{failures[state]} <a href={mail} className="link">Send it with your own email app</a></p>}
            </div>
          </form>
            <p className="mt-8"><a href="#introduction" className="link inline-block py-2">Close the book and start again</a></p>
          </>
        } />
      <div className="gap" />
    </>
  );
}
