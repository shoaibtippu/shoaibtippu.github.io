import type { ReactNode } from "react";
import { Page } from "./Spread";

/** The first spread of a chapter. A leaf with the chapter's name turns over it, whose back is the left page. */
export default function Opener({ id, number, name, title, first, n, facing, children }: { id: string; number: string; name: string; title: string; /** Opening paragraph, set with a drop cap. */ first?: string; /** Number of the left page. */ n: number; facing: ReactNode; children?: ReactNode }) {
  return (
    <section aria-label={name} data-opener="turn" className="turns relative">
      <span id={id} className="anchor" />
      <div className="opener-pin">
        <div className="book">
          <div className="pages">
            <Page side="right" chapter={name} n={n + 1} over={
              <div className="leaf" aria-hidden>
                <span className="font-serif text-[7rem] leading-none lg:text-[10rem]">{number}</span>
                <span className="mt-4 text-xl italic">{name}</span>
              </div>
            }>
              <p className="flex items-baseline gap-4">
                <span className="display text-6xl lg:text-7xl">{number}</span>
                <span className="italic text-soft">{name}</span>
              </p>
              <h2 className="display mt-4 text-[2.3rem] lg:text-[3rem]">{title}</h2>
              {first && <p className="dropcap measure mt-7">{first}</p>}
              {children}
            </Page>
            <Page side="left" chapter={name} n={n}>{facing}</Page>
          </div>
        </div>
      </div>
      <div className="turn-room" aria-hidden />
    </section>
  );
}
