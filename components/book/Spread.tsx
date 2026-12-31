import type { ReactNode } from "react";

const TITLE = "The Engineering Journey";

export function Page({ side, chapter, n, over, children }: { side: "left" | "right"; chapter: string; n: number | string; /** Lies on top of the page. */ over?: ReactNode; children: ReactNode }) {
  return (
    <div className={`page ${side}`}>
      <div className="running" aria-hidden>
        <span>{side === "left" ? TITLE : ""}</span>
        <span>{side === "right" ? chapter : ""}</span>
      </div>
      <div className="page-body">{children}</div>
      <p className="folio" aria-hidden>{n}</p>
      {over}
    </div>
  );
}

/** Two facing pages. On a tablet or phone they become single leaves, one under the other. */
export default function Spread({ chapter, n, left, right, className, label, id }: { chapter: string; /** Number of the left page. */ n: number; left: ReactNode; right: ReactNode; className?: string; label?: string; id?: string }) {
  return (
    <section id={id} aria-label={label} className={`book ${className ?? ""}`}>
      <div className="pages">
        <Page side="left" chapter={chapter} n={n}>{left}</Page>
        <Page side="right" chapter={chapter} n={n + 1}>{right}</Page>
      </div>
    </section>
  );
}
