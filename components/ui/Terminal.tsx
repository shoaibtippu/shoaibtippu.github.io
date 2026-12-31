"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/cv";
import { commands, resolveFromCv, type Reply, type Resolver } from "@/lib/terminal";

type Entry = { input: string; reply: Reply };

/** Text that types itself out. Screen readers get the whole answer from the live region instead. */
function Typed({ text, onStep, onDone }: { text: string; onStep: () => void; onDone: () => void }) {
  const [shown, setShown] = useState(0);
  const calls = useRef({ onStep, onDone });
  useEffect(() => {
    calls.current = { onStep, onDone };
  });
  useEffect(() => {
    const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const speed = Math.max(130, text.length / 1.6);
    let frame = requestAnimationFrame(function step(now) {
      const at = fast ? text.length : Math.min(text.length, Math.max(0, Math.floor(((now - start) / 1000) * speed)));
      setShown(at);
      calls.current.onStep();
      if (at < text.length) frame = requestAnimationFrame(step);
      else calls.current.onDone();
    });
    return () => cancelAnimationFrame(frame);
  }, [text]);
  return <span className={shown < text.length ? "typing" : ""}>{text.slice(0, shown)}</span>;
}

const first: Entry = { input: "whoami", reply: { ...commands.whoami.reply, next: ["help", "Tell me about Shoaib.", "Has he worked with AI integrations?", "projects"] } };

/** Answers questions from the CV. `resolve` decides what it knows, so an AI assistant could be connected here later. */
export default function Terminal({ resolve = resolveFromCv }: { resolve?: Resolver }) {
  const [entries, setEntries] = useState<Entry[]>([first]);
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [said, setSaid] = useState("");
  const recall = useRef(-1);
  const view = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const follow = () => {
    if (view.current) view.current.scrollTop = view.current.scrollHeight;
  };

  async function run(input: string) {
    const typed = input.trim();
    if (!typed) return;
    setValue("");
    recall.current = -1;
    const all = [...past, typed];
    setPast(all);
    const command = typed.toLowerCase();
    if (command === "clear") {
      setEntries([]);
      setSaid("The screen is empty.");
      return;
    }
    let reply: Reply;
    try {
      reply = command === "history" ? { text: all.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`).join("\n") } : await resolve(typed);
    } catch {
      reply = { text: "Something went wrong with that answer. Please try again.", next: ["help"] };
    }
    setEntries((old) => [...old, { input: typed, reply }]);
    setTyping(true);
    setSaid(reply.text);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if ((e.key !== "ArrowUp" && e.key !== "ArrowDown") || !past.length) return;
    e.preventDefault();
    recall.current = Math.min(past.length - 1, Math.max(-1, recall.current + (e.key === "ArrowUp" ? 1 : -1)));
    setValue(recall.current < 0 ? "" : past[past.length - 1 - recall.current]);
  }

  const next = entries.at(-1)?.reply.next ?? ["help", "experience", "projects"];
  return (
    <div className="border border-ink bg-[#fbf8f0] font-mono text-[16px] leading-snug">
      <div ref={view} tabIndex={0} role="log" aria-label="Terminal output" aria-live="off" onClick={() => !getSelection()?.toString() && field.current?.focus({ preventScroll: true })} className="h-[21rem] overflow-y-auto p-5">
        {entries.map((entry, i) => {
          const newest = i === entries.length - 1;
          return (
            <div key={i} className="mb-5">
              <p><span className="text-ox">&gt; </span>{entry.input}</p>
              <p className="mt-1.5 whitespace-pre-wrap [overflow-wrap:anywhere]">
                {newest && past.length > 0 ? <Typed key={i} text={entry.reply.text} onStep={follow} onDone={() => { setTyping(false); requestAnimationFrame(follow); }} /> : entry.reply.text}
              </p>
              {entry.reply.href && !(newest && typing) && <a href={entry.reply.href} download={entry.reply.download} className="link mt-2 inline-block py-1">{entry.reply.hrefLabel}</a>}
            </div>
          );
        })}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(value);
        }}
        className="flex items-center border-t border-hair px-5 focus-within:border-ox"
      >
        <label htmlFor="terminal" className="text-ox"><span aria-hidden>&gt;</span><span className="sr-only">Ask about {profile.shortName}</span></label>
        <input ref={field} id="terminal" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={200} placeholder="Does he work with .NET 10?" className="h-14 min-w-0 flex-1 bg-transparent px-3 text-base caret-ox outline-none placeholder:text-soft" />
        <button type="submit" className="link min-h-11">Run</button>
      </form>
      <div className="flex flex-wrap gap-x-5 border-t border-hair px-5 py-2">
        <span className="py-2.5 text-soft">Try</span>
        {next.map((n) => (
          <button key={n} type="button" onClick={() => void run(n)} className="link min-h-11 text-left">{n}</button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{said}</p>
    </div>
  );
}
