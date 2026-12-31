import Opener from "@/components/book/Opener";
import Spread from "@/components/book/Spread";
import { ExperienceMap } from "@/components/ink/plates";
import { roles } from "@/lib/cv";

const NAME = "The evolution";
const ids = ["codemaze", "teo"];
const pages = [12, 14];

export default function Experience() {
  return (
    <>
      <Opener id="experience" number="3" name={NAME} title="Every chapter builds the next." n={10} facing={<ExperienceMap />}>
        <ol className="mt-10">
          {roles.map((r, i) => (
            <li key={r.company} className="mb-6">
              <a href={`#${ids[i]}`} className="flex items-baseline gap-3 text-xl hover:text-ox"><span>{r.company}</span><span className="leader" /><span className="text-base text-soft">{pages[i]}</span></a>
              <p className="note">{r.title}</p>
            </li>
          ))}
        </ol>
      </Opener>
      {roles.map((role, i) => {
        const head = (
          <>
            <div className="with-margin">
              <p className="note md:pt-3">{role.period.split(" - ")[0]}<br />to {role.period.split(" - ")[1].replace("Present", "the present")}</p>
              <h3 className="display text-[2.7rem]">{role.company}</h3>
              <p className="note">Islamabad, Pakistan</p>
              <p className="font-semibold">{role.title}</p>
            </div>
            <p className={`mt-7 ${i ? "text-lg" : "dropcap"}`}>{role.lead}</p>
          </>
        );
        const did = (
          <>
            <h4 className="font-serif text-2xl">What I {i ? "do" : "did"} there</h4>
            <ul className="mt-2">{role.did.map((d) => <li key={d} className="border-t border-hair py-3 first:border-0">{d}</li>)}</ul>
          </>
        );
        const rest = (
          <div className="mt-10">
            <h4 className="font-serif text-2xl">The problems</h4>
            <p className="mt-2">{role.problems}</p>
            <h4 className="mt-7 font-serif text-2xl">The tools</h4>
            <p className="mt-2">{role.tech.join(", ")}.</p>
          </div>
        );
        return (
          <div key={role.company}>
            <div className="gap" />
            <Spread id={ids[i]} className="scroll-mt-20" chapter={NAME} n={pages[i]} label={role.company}
              left={<>{head}{role.metrics.length > 0 && (
                <dl className="mt-9">
                  {role.metrics.map((m) => <div key={m.value} className="flex items-baseline gap-5 py-1"><dt className="display w-[6.4rem] shrink-0 text-right text-[3.2rem]">{m.value}</dt><dd>{m.text}</dd></div>)}
                </dl>
              )}{rest}</>}
              right={did} />
          </div>
        );
      })}
    </>
  );
}
