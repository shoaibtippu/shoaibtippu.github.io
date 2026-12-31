import Spread from "@/components/book/Spread";

const principles = [
  { rule: "Keep the core independent.", proof: "I use Hexagonal / Clean Architecture, and created a template now used across client projects." },
  { rule: "Let services know little about each other.", proof: "At Codemaze I used RabbitMQ, so services could exchange messages asynchronously." },
  { rule: "Protect the data.", proof: "I use SQL Server triggers to enforce business rules and data integrity." },
  { rule: "Control the front door.", proof: "I put 30+ microservices behind Azure API Management." },
  { rule: "Automate delivery.", proof: "My CI/CD pipelines cut deployment time by 30%." },
  { rule: "Use AI, then verify it.", proof: "I use Claude Code and GitHub Copilot daily, and review and test all generated code before it is merged." },
  { rule: "Raise the standard together.", proof: "I mentor junior developers through code reviews, and run technical interviews." },
  { rule: "Keep learning.", proof: "I am studying for an MS in Data Science while working." },
];

/** Between two chapters: how I think. */
export default function Interlude() {
  return (
    <>
      <div className="gap" />
      <Spread id="philosophy" className="scroll-mt-20" chapter="Interlude, how I think" n={52} label="How I think"
        left={<h2 className="display text-[2.3rem] lg:pt-24 lg:text-[3rem]">Good engineering is not about writing more code. It’s about solving the right problem.</h2>}
        right={
          <ol>
            {principles.map((p) => (
              <li key={p.rule} className="mb-4">
                <h3 className="font-serif text-[1.45rem] leading-tight">{p.rule}</h3>
                <p className="mt-0.5 leading-snug text-soft">{p.proof}</p>
              </li>
            ))}
          </ol>
        } />
    </>
  );
}
