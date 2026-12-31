import Opener from "@/components/book/Opener";
import Portrait from "@/components/book/Portrait";
import Spread from "@/components/book/Spread";
import ResumeSlip from "@/components/ui/ResumeSlip";
import Terminal from "@/components/ui/Terminal";
import { profile } from "@/lib/cv";

const NAME = "The story behind the engineer";
const Story = ({ lead, text, note, className }: { lead: string; text: string; note?: React.ReactNode; className?: string }) => (
  <div className={className}>
    <h3 className="display text-[1.85rem]">{lead}</h3>
    <p className="measure mt-3">{text}</p>
    {note && <p className="note mt-2">{note}</p>}
  </div>
);

export default function About() {
  return (
    <>
      <Opener id="about" number="2" name={NAME} title="Behind every line of code, there’s a reason." n={4}
        first="I am a .NET engineer who works across the whole stack. From SQL Server and APIs to front ends in Angular, React and Next.js. I live in Islamabad, and I have worked at TEO International since November 2023."
        facing={<div className="lg:pl-16 lg:pt-14"><Portrait /></div>} />
      <div className="gap" />
      <Spread chapter={NAME} n={6} label="Who I am"
        left={
          <>
            <Story lead="I build enterprise applications." text="Insurance and multi-product service platforms, mostly as microservices and serverless systems on Azure." note={<>See <a href="#fdm" className="link">Plate 01</a>.</>} />
            <Story className="mt-14 lg:ml-20" lead="I like parts that can change without breaking each other." text="That means loosely coupled services, a clear architecture, business rules enforced at the data layer where that protects integrity, and automated delivery." />
          </>
        }
        right={
          <>
            <Story lead="I turned that thinking into a template." text="I use Hexagonal / Clean Architecture and CQRS. The reusable Hexagonal Architecture template I created is now used across client projects. It made code more modular, and new developers faster to onboard." />
            <Story className="mt-14" lead="I use AI, and I check its work." text="I add RAG and Azure AI services to .NET applications. I also use Claude Code and GitHub Copilot daily, and I review and test all generated code before it is merged." />
          </>
        } />
      <div className="gap" />
      <Spread chapter={NAME} n={8} label="Ask me something"
        left={
          <>
            <Story lead="I help other engineers grow." text="I mentor junior developers, mainly through code reviews, and run technical interviews for .NET roles covering system design and C#." />
            <Story className="mt-14" lead="I’m still a student." text="I am studying for an MS in Data Science alongside my professional work." />
            <div className="mt-16 lg:ml-20"><ResumeSlip /></div>
          </>
        }
        right={
          <>
            <h3 className="display text-[1.85rem]">Ask me something.</h3>
            <p className="mb-5 mt-3">Type a command or a plain question. The answers are prepared from {profile.shortName}’s CV and project notes, and no AI model is behind them.</p>
            <Terminal />
          </>
        } />
    </>
  );
}
