"use client";

import { useEffect, useState, type ReactNode } from "react";

export type Step = { name: string; text: string; show?: ReactNode };

/** A plate that can be read one step at a time. `at` moves the mark through a drawing, which may be on the facing page. */
export function useDemo({ title, start, steps }: { title: string; start: string; steps: Step[] }) {
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => (at >= steps.length - 1 ? setPlaying(false) : setAt(at + 1)), at < 0 ? 0 : 2300);
    return () => clearTimeout(timer);
  }, [playing, at, steps.length]);

  const step = steps[at];
  const move = (n: number) => {
    setPlaying(false);
    setAt(n);
  };
  const controls = (
    <div>
      <h4 className="mt-6 font-serif text-2xl">{title}</h4>
      <p className="note">Illustrative demonstration. Not the actual product.</p>
      <div aria-live="polite" className="min-h-[9.5rem] pt-3">
        {step ? (
          <>
            <p><span className="text-soft">{at + 1} of {steps.length}.</span> <b className="font-semibold">{step.name}</b></p>
            <p className="mt-1">{step.text}</p>
            {step.show}
          </>
        ) : (
          <p className="text-soft">Nothing has been sent yet.</p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <button type="button" className="stamp" onClick={() => { setAt(-1); setPlaying(true); }}>{at < 0 ? start : "Start again"}</button>
        <button type="button" className="link min-h-11" disabled={at <= 0} onClick={() => move(at - 1)}>Previous step</button>
        <button type="button" className="link min-h-11" disabled={at >= steps.length - 1} onClick={() => move(at + 1)}>Next step</button>
      </div>
    </div>
  );
  return { at, controls };
}
