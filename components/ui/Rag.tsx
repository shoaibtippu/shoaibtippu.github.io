"use client";

import { useState } from "react";
import { RagPlate } from "@/components/ink/plates";
import { rag } from "@/lib/process";

/** Retrieval-augmented generation, one station at a time. */
export default function Rag() {
  const [at, setAt] = useState(0);
  return (
    <div>
      <h3 className="display text-[2.1rem]">How retrieval works</h3>
      <div className="mt-6"><RagPlate at={at} /></div>
      <ol className="mt-5 flex flex-wrap gap-x-5">
        {rag.map((r, i) => (
          <li key={r.name}>
            <button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="min-h-11 cursor-pointer text-soft underline-offset-4 hover:text-ox aria-pressed:text-ox aria-pressed:underline">{r.name}</button>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="mt-3 min-h-14 text-lg">{rag[at].text}</p>
    </div>
  );
}
