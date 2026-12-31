import { chapters } from "@/lib/cv";

const folio: Record<string, number> = { introduction: 3, about: 5, experience: 11, skills: 17, projects: 21, process: 35, education: 47, contact: 55 };
/** The id "introduction" is the closed cover. The chapter itself starts at "opening". */
export const anchorOf = (id: string) => (id === "introduction" ? "opening" : id);

/** The list of chapters, printed on the first page and shown again by the button in the header. */
export default function Contents({ now, onPick }: { now?: number; onPick?: () => void }) {
  return (
    <ol className="mt-4">
      {chapters.map((c, i) => (
        <li key={c.id}>
          <a href={`#${anchorOf(c.id)}`} onClick={onPick} aria-current={i === now ? "true" : undefined} className="group flex min-h-12 items-baseline gap-3 py-2">
            <span className="w-6 text-soft">{i + 1}</span>
            <span className="text-xl decoration-ox underline-offset-4 group-hover:underline group-aria-[current]:underline">{c.label}</span>
            <span className="leader" />
            <span className="text-soft">{folio[c.id]}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
