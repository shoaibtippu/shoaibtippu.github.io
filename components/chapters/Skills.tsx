"use client";

import { useRef, useState } from "react";
import Opener from "@/components/book/Opener";
import Spread from "@/components/book/Spread";
import { SkillsDiagram } from "@/components/ink/plates";
import { domains } from "@/lib/cv";

const NAME = "The engineering ecosystem";

export default function Skills() {
  const [open, setOpen] = useState(0);
  const entry = useRef<HTMLHeadingElement>(null);
  const select = (i: number, far = false) => {
    setOpen(i);
    // On a small screen, or from the diagram, the entry is out of sight.
    if (far || innerWidth < 1100) requestAnimationFrame(() => entry.current?.scrollIntoView({ block: far ? "center" : "start" }));
  };
  const domain = domains[open];
  const known = domain.skills.filter((s) => s.used);
  const toolkit = domain.skills.filter((s) => !s.used);
  return (
    <>
      <Opener id="skills" number="4" name={NAME} title="Every technology is a piece of a larger system." n={16}
        first="Ten areas around one core. A line joins two of them when the same job or project used both. The index on the next page lists the technologies in each area, and where I have used them."
        facing={<SkillsDiagram open={open} onOpen={(i) => select(i, true)} />} />
      <div className="gap" />
      <Spread chapter={NAME} n={18} label="Skills"
        left={
          <>
            <h3 className="display text-[2.1rem]">Choose a part of the system.</h3>
            <ul className="mt-4">
              {domains.map((d, i) => (
                <li key={d.name}>
                  <button type="button" aria-pressed={i === open} onClick={() => select(i)} className="group w-full cursor-pointer border-t border-hair py-2.5 text-left">
                    <span className="font-semibold decoration-ox decoration-2 underline-offset-4 group-hover:text-ox group-aria-pressed:text-ox group-aria-pressed:underline">{d.name}</span>
                    <span className="block text-[16px] leading-snug text-soft">{d.skills.map((s) => s.name.replace(/ \(.*/, "")).join(", ")}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        }
        right={
          <div aria-live="polite">
            <h3 ref={entry} className="display scroll-mt-24 text-[2.7rem]">{domain.name}</h3>
            <p className="mt-2 italic text-soft">{domain.text}</p>
            <dl className="mt-8">
              {known.map((s) => (
                <div key={s.name} className="uses">
                  <dt className="text-lg leading-snug">{s.name}</dt>
                  <dd className="note">{s.used!.join(", ")}</dd>
                </div>
              ))}
            </dl>
            {domain.project && <p className="note mb-4">Also in {domain.project.name}: {domain.project.how}.</p>}
            {toolkit.length > 0 && <p className="footnotes"><span className="italic">{known.length ? "Also in my toolkit:" : "In my toolkit:"}</span> {toolkit.map((s) => s.name).join(", ")}.</p>}
          </div>
        } />
    </>
  );
}
