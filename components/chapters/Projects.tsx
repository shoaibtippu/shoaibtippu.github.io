"use client";

import type { ReactNode } from "react";
import Opener from "@/components/book/Opener";
import Spread from "@/components/book/Spread";
import { CabinetPlate, LedgerPlate, MatrixPlate, PlannerPlate, SwitchboardPlate, useBooking, useReadings } from "@/components/ui/plates";
import { projects, type Project } from "@/lib/cv";

const NAME = "The things I’ve built";
const pages = [22, 24, 26, 28, 30, 31, 32];
const plate = (i: number) => `Plate ${String(i + 1).padStart(2, "0")}`;
const [fdm, northstar, oktogrid, mv, smart, toss, tp24] = projects;

/** The name of a project. Without a short name, the title stands alone. */
const Head = ({ p, small }: { p: Project; small?: boolean }) => (
  <>
    <p className="italic text-soft">{plate(projects.indexOf(p))}</p>
    <h3 className={`display ${small ? "text-[2.1rem]" : "text-[2.7rem]"}`}>{p.short || p.title}</h3>
    {p.short && <p className={`mt-1 font-serif leading-tight ${small ? "text-[1.3rem]" : "text-[1.55rem]"}`}>{p.title}</p>}
  </>
);
/** Shows a field only when there is something to say. */
const Field = ({ name, children }: { name: string; children?: ReactNode }) => children ? <><dt className="italic text-soft">{name}</dt><dd className="mb-4">{children}</dd></> : null;
const Technology = ({ p }: { p: Project }) => p.tech ? <p className="footnotes"><span className="italic">Technology:</span> {p.tech.join(", ")}.</p> : null;

const about = { chapter: NAME };
function Fdm() {
  const { map, controls } = useBooking();
  return (
    <Spread {...about} id={fdm.id} className="scroll-mt-20 leaf-left" n={pages[0]} label={fdm.title}
      left={<><Head p={fdm} /><p className="dropcap mt-8">{fdm.what}</p><Technology p={fdm} /><div className="mt-10">{controls}</div></>}
      right={<div className="lg:pt-10">{map}</div>} />
  );
}
function Oktogrid() {
  const { devices, chart } = useReadings();
  return (
    <Spread {...about} id={oktogrid.id} className="scroll-mt-20 leaf-left" n={pages[2]} label={oktogrid.title}
      left={<><Head p={oktogrid} /><p className="mt-5">{oktogrid.what}</p><Technology p={oktogrid} /><div className="mt-8">{devices}</div></>}
      right={chart} />
  );
}

export default function Projects() {
  return (
    <>
      <Opener id="projects" number="5" name={NAME} title="Ideas are easy. Engineering them is the real work." n={20} facing={
        <>
          <h3 className="font-serif text-2xl">Index of plates</h3>
          <ol className="mt-3">
            {projects.map((p, i) => (
              <li key={p.id}>
                <a href={`#${p.id}`} className="block py-2 hover:text-ox">
                  <span className="flex items-baseline gap-3"><span className="w-[4.6rem] shrink-0 italic text-soft">{plate(i)}</span><span className="text-lg">{p.short || p.title}</span><span className="leader" /><span className="text-soft">{pages[i]}</span></span>
                  {p.short && <span className="block pl-[5.35rem] text-[16px] leading-snug text-soft">{p.title}</span>}
                </a>
              </li>
            ))}
          </ol>
        </>
      } />

      <div className="gap" />
      <Fdm />

      <div className="gap" />
      <Spread {...about} id={northstar.id} className="scroll-mt-20 leaf-right" n={pages[1]} label={northstar.title}
        left={<SwitchboardPlate />}
        right={
          <>
            <Head p={northstar} />
            <h4 className="mt-8 font-serif text-2xl">The problem</h4>
            <p className="mt-2">{northstar.problem}</p>
            <h4 className="mt-7 font-serif text-2xl">The platform</h4>
            <p className="mt-2">{northstar.what}</p>
            {northstar.planned && <p className="mt-8 border-l-2 border-ox pl-4"><span className="italic">Planned, not finished.</span> {northstar.planned}</p>}
          </>
        } />

      <div className="gap" />
      <Oktogrid />

      <div className="gap" />
      <Spread {...about} id={mv.id} className="scroll-mt-20 leaf-left" n={pages[3]} label={mv.title}
        left={
          <div className="flex flex-col">
            <div className="mb-6 lg:order-1 lg:mb-0 lg:mt-10"><Head p={mv} small /></div>
            <p className="display text-[1.7rem] leading-snug lg:pr-6">{mv.problem}</p>
            <dl className="with-margin mt-6 lg:order-2"><Field name="What it is">{mv.what}</Field><Field name="Purpose">{mv.purpose}</Field></dl>
          </div>
        }
        right={<CabinetPlate />} />

      <div className="gap" />
      <Spread {...about} n={pages[4]} label="Plates 05 and 06"
        left={
          <div id={smart.id} className="plate-anchor">
            <Head p={smart} small />
            <dl className="with-margin mb-3 mt-5"><Field name="What it is">{smart.what}</Field><Field name="My role">{smart.role}</Field></dl>
            <MatrixPlate />
          </div>
        }
        right={
          <div id={toss.id} className="plate-anchor">
            <Head p={toss} small />
            <p className="mb-6 mt-4">{toss.what}</p>
            <LedgerPlate />
          </div>
        } />

      <div className="gap" />
      <Spread {...about} n={pages[6]} label="Plate 07, and technologies by plate"
        left={
          <div id={tp24.id} className="plate-anchor flex flex-col">
            <div className="mb-6 lg:order-1 lg:mb-0 lg:mt-10"><Head p={tp24} small /><p className="mt-4">{tp24.what}</p></div>
            <PlannerPlate />
          </div>
        }
        right={
          <div className="lg:pt-24">
            <h3 className="font-serif text-2xl">Technologies, by plate</h3>
            <ul className="mt-4">
              {projects.map((p, i) => ({ p, i, uses: p.tech ?? (p.role ? [p.role.split(" ")[0]] : []) })).filter((e) => e.uses.length).map(({ p, i, uses }) => (
                <li key={p.id} className="border-t border-hair py-3"><a href={`#${p.id}`} className="link">{plate(i)}</a> <span className="ml-2">{uses.join(", ").replace(/^m/, "M")}</span></li>
              ))}
            </ul>
            <p className="footnotes">The people, bookings, bills and readings in these plates are invented. The drawings explain the ideas and do not show the products.</p>
          </div>
        } />
    </>
  );
}
