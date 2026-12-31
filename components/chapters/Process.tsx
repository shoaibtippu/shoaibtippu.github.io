import type { ReactNode } from "react";
import Opener from "@/components/book/Opener";
import Spread from "@/components/book/Spread";
import { SketchToScreen, StageDrawing } from "@/components/ink/plates";
import Rag from "@/components/ui/Rag";
import { directions, stages } from "@/lib/process";

const NAME = "From idea to real product";
const list = (items: string[]) => items.map((item, k) => (k && /^[A-Z][a-z ]/.test(item) ? item[0].toLowerCase() + item.slice(1) : item)).join(", ");

function Stage({ i }: { i: number }) {
  const s = stages[i];
  // Entries alternate, as they do when a notebook is filled: drawing first, or words first.
  const drawing = <div className={i % 2 ? "mt-8" : "mb-7"}><StageDrawing i={i} /></div>;
  return (
    <>
      {i % 2 === 0 && drawing}
      <h3 className="display text-[2.1rem]">{s.title}</h3>
      <p className="note mt-1">{s.name}</p>
      <p className={`mt-4 ${i ? "" : "dropcap"}`}>{s.text}</p>
      {s.groups.map((g, j) => (
        <div key={j} className={g.name ? "with-margin mt-4" : "mt-4"}>
          {g.name && <p className="italic text-soft">{g.name}</p>}
          <p>{list(g.items)}.</p>
        </div>
      ))}
      {s.proof && <p className="mt-5 border-l-2 border-ox pl-4"><span className="italic">From my own work.</span> {s.proof}</p>}
      {s.note && <p className="footnotes">{s.note}</p>}
      {i % 2 === 1 && drawing}
    </>
  );
}

// The page after "AI integration" shows how retrieval works.
const entries: ReactNode[] = stages.map((s, i) => <Stage key={s.name} i={i} />);
entries.splice(6, 0, <Rag key="rag" />);

export default function Process() {
  return (
    <>
      <Opener id="process" number="6" name={NAME} title="An idea is just the beginning. Engineering makes it real." n={34} facing={<div className="lg:pt-28"><SketchToScreen /></div>}>
        <dl className="mt-9">
          {directions.map((d) => (
            <div key={d.name} className="mb-5">
              <dt className="font-semibold">{d.name}</dt>
              <dd className="text-soft">{d.text}</dd>
            </div>
          ))}
        </dl>
      </Opener>
      {[0, 1, 2, 3, 4].map((k) => (
        <div key={k}>
          <div className="gap" />
          <Spread className="notebook" chapter={NAME} n={36 + k * 2} label={k ? undefined : "How a product is made"} left={entries[k * 2]} right={entries[k * 2 + 1]} />
        </div>
      ))}
    </>
  );
}
