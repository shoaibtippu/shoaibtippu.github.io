import Opener from "@/components/book/Opener";
import Spread from "@/components/book/Spread";
import { PlateHead, Shelf } from "@/components/ink/plates";
import { certifications } from "@/lib/cv";

const NAME = "The journey of learning";
const steps = [
  { when: "Riphah International University", title: "University begins.", text: "I enter Riphah International University to study Software Engineering." },
  { when: "Bachelor of Software Engineering", title: "Learning to engineer.", text: "Programming, problem-solving, databases and software design: the foundations every later chapter stands on." },
  { when: "September 2021", title: "Studying and building.", text: "I join Codemaze as a Software Engineer (Full Stack .NET) before finishing my degree. What I learn on campus goes to work, and what I learn at work comes back." },
  { when: "2023", title: "Graduation.", text: "I complete my Bachelor of Software Engineering. In November I join TEO International as a Senior Software Engineer." },
  { when: "MS Data Science, in progress", title: "The next pages are still blank.", text: "I am studying Data Science at SZABIST University in Islamabad, alongside my work at TEO International." },
];


/** One step, with its date or place written in the margin. */
const Step = ({ i, outer }: { i: number; outer?: boolean }) => {
  const s = steps[i];
  const note = <p className="note md:pt-2">{s.when}</p>;
  return (
    <div className={`with-margin mb-10 ${outer ? "outer" : ""}`}>
      {!outer && note}
      <div>
        <h3 className="display text-[1.95rem]">{s.title}</h3>
        <p className={`mt-3 ${i ? "" : "dropcap"}`}>{s.text}</p>
      </div>
      {outer && note}
    </div>
  );
};

export default function Education() {
  return (
    <>
      <Opener id="education" number="7" name={NAME} title="The engineer was built long before the first professional role." n={46} facing={<Shelf />} />
      <div className="gap" />
      <Spread chapter={NAME} n={48} label="Education" left={<><Step i={0} /><Step i={1} /></>} right={<><Step i={2} outer /><Step i={3} outer /></>} />
      <div className="gap" />
      <Spread chapter={NAME} n={50} label="Now, and certifications"
        left={<Step i={4} />}
        right={
          <div className="max-w-[27rem] lg:mt-10">
            <PlateHead />
            <h3 className="display mt-6 text-[1.95rem]">Certifications</h3>
            <ul className="mt-4">
              {certifications.map((c) => {
                const [by, name] = c.split(": ");
                return <li key={c} className="py-2.5"><span className="block font-serif text-[1.45rem] leading-tight">{name}</span><span className="note">{by}</span></li>;
              })}
            </ul>
          </div>
        } />
    </>
  );
}
