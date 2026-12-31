import type { ReactNode } from "react";
import type { Pen } from "./pen";

/** One group of strokes. `strong` presses harder on the pen, to point something out. */
export function Ink({ pen, strong, className }: { pen: Pen; strong?: boolean; className?: string }) {
  return (
    <g className={`${strong ? "strong " : ""}${className ?? ""}`}>
      {pen.hatching && <path className="fine" d={pen.hatching} />}
      {pen.strokes.map((d, i) => <path key={i} className="pen" pathLength={1} d={d} style={{ "--i": Math.min(i, 60) } as React.CSSProperties} />)}
    </g>
  );
}

/** A flat pen drawing with a printed caption. */
export default function Drawing({ size, label, caption, children, className }: { size: [number, number]; label: string; caption?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <figure className={`drawing ${className ?? ""}`} data-draw>
      <svg viewBox={`0 0 ${size[0]} ${size[1]}`} role="img" aria-label={label}>{children}</svg>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
