import type { ReactNode } from "react";
import { quotes } from "@/lib/quotes";
import { Page } from "./Spread";

/** The first spread of a chapter. A leaf with the chapter's name lies on the right and a quotation on the left. The leaf turns, and its back is the left page. */
export default function Opener({ id, number, name, title, first, n, facing, children }: { id: string; number: string; name: string; title: string; /** Opening paragraph, set with a drop cap. */ first?: string; /** Number of the left page. */ n: number; facing: ReactNode; children?: ReactNode }) {
  const quote = quotes[id];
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
            <Page side="left" chapter={name} n={n} over={quote && (
              <figure className="leaf epigraph" aria-hidden>
                <blockquote className="display text-[1.8rem] leading-snug lg:text-[2.5rem]">“{quote.text}”</blockquote>
                <figcaption className="mt-5 leading-snug"><span className="italic">{quote.by}</span><br /><span className="note">{quote.source}</span></figcaption>
              </figure>
            )}>{facing}</Page>
          </div>
        </div>
      </div>
      <div className="turn-room" aria-hidden />
    </section>
  );
}
