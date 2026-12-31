"use client";

import { useEffect, useState, type ReactNode } from "react";
import { apps, BookingMap, Cabinet, DeviceMap, Flag, ReadingChart, readings, Ruling, Switchboard, Tally, Tick } from "@/components/ink/projects";
import { useDemo, type Step } from "@/components/ui/Demo";

/* The names, amounts and readings in every plate are invented. */

export const Disclaimer = () => <p className="note">Illustrative demonstration. Not the actual product.</p>;
const Says = ({ children }: { children: ReactNode }) => <p aria-live="polite" className="min-h-14 pt-3">{children}</p>;
const Bar = ({ children }: { children: ReactNode }) => <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">{children}</div>;

/* ---------- 01 ---------- */

const booking: Step[] = [
  { name: "A sample booking is made", text: "Sana Example books a place. The booking becomes a message." },
  { name: "A service takes it in", text: "It accepts the booking and passes the message on." },
  { name: "The message waits in a queue", text: "It keeps its place in line until something is free to handle it." },
  { name: "A function picks it up", text: "The function runs because the message has arrived." },
  { name: "Other services are told", text: "The message travels on to the services that need it." },
  { name: "The booking is looked up", text: "The data is retrieved, and Sana Example sees the booking." },
];
export function useBooking() {
  const { at, controls } = useDemo({ title: "Follow a booking", start: "Make a sample booking", steps: booking });
  return { map: <BookingMap at={at} />, controls };
}

/* ---------- 02 ---------- */

export function SwitchboardPlate() {
  const [registered, setRegistered] = useState(false);
  const [plugged, setPlugged] = useState([false, false, false]);
  const count = plugged.filter(Boolean).length;
  const plug = (i: number) => setPlugged(plugged.map((p, k) => (k === i ? !p : p)));
  return (
    <div>
      <Switchboard registered={registered} plugged={plugged} onPlug={plug} />
      <h4 className="mt-5 font-serif text-2xl">Register once, connect many</h4>
      <Disclaimer />
      <Says>{!registered ? "The board is empty. Register a service to begin." : count === 0 ? "The service is registered. Its settings are kept in one place. Now connect an application." : `Registered once, connected to ${count} ${count === 1 ? "application" : "applications"}. Nothing had to be set up again.`}</Says>
      <Bar>
        {!registered ? (
          <button type="button" className="stamp" onClick={() => setRegistered(true)}>Register the sample service</button>
        ) : (
          <>
            {apps.map((a, i) => <button key={a} type="button" aria-pressed={plugged[i]} onClick={() => plug(i)} className="link min-h-11">{plugged[i] ? "Unplug" : "Connect"} {a}</button>)}
            <button type="button" className="link min-h-11" onClick={() => { setRegistered(false); setPlugged([false, false, false]); }}>Start again</button>
          </>
        )}
      </Bar>
    </div>
  );
}

/* ---------- 03: one state, drawn on two facing pages ---------- */

const last = readings.length + 3;
export function useReadings() {
  const [t, setT] = useState(-1);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => (t >= last ? setPlaying(false) : setT(t + 1)), t < 0 ? 0 : 800);
    return () => clearTimeout(timer);
  }, [playing, t]);
  const shown = Math.min(readings.length, Math.max(0, t - 3));
  return {
    devices: <DeviceMap t={t} total={readings.length} />,
    chart: (
      <div>
        <ReadingChart shown={shown} />
        <h4 className="mt-5 font-serif text-2xl">Send readings to the chart</h4>
        <Disclaimer />
        <Says>{t < 0 ? "The devices are quiet, and the chart is empty." : shown === readings.length ? `All ${shown} sample readings are on the chart.` : `${shown} of ${readings.length} sample readings are on the chart.`}</Says>
        <Bar>
          <button type="button" className="stamp" onClick={() => { setT(-1); setPlaying(true); }}>{t < 0 ? "Send sample readings" : "Send them again"}</button>
          <button type="button" className="link min-h-11" disabled={t >= last} onClick={() => { setPlaying(false); setT(t + 1); }}>One step</button>
        </Bar>
      </div>
    ),
  };
}

/* ---------- 04 ---------- */

const spans = ["1 day", "3 days", "1 week"];
export function CabinetPlate() {
  const [stage, setStage] = useState(0);
  const [days, setDays] = useState(spans[1]);
  return (
    <div>
      <Cabinet stage={stage} days={days} />
      <h4 className="mt-5 font-serif text-2xl">File a bill</h4>
      <Disclaimer />
      <Says>{["A sample bill lies beside the cabinet.", "The bill is filed under Bills. When should the reminder come?", `The reminder is set for ${days} before the bill is due.`, "The day has come, and the notification has arrived."][stage]}</Says>
      <Bar>
        {stage === 0 && <button type="button" className="stamp" onClick={() => setStage(1)}>File the sample bill</button>}
        {stage === 1 && spans.map((d) => <button key={d} type="button" className="link min-h-11" onClick={() => { setDays(d); setStage(2); }}>{d} before</button>)}
        {stage === 2 && <button type="button" className="stamp" onClick={() => setStage(3)}>Let the days pass</button>}
        {stage > 0 && <button type="button" className="link min-h-11" onClick={() => setStage(0)}>Start again</button>}
      </Bar>
    </div>
  );
}

/* ---------- 05 ---------- */

const skills = ["Testing", "Data", "Design", "Cloud"];
const staff = [
  { name: "Sana", has: [3, 1, 0, 2] },
  { name: "Bilal", has: [1, 3, 2, 0] },
  { name: "Hina", has: [0, 2, 3, 1] },
  { name: "Omar", has: [2, 0, 1, 3] },
  { name: "Zoya", has: [2, 3, 0, 1] },
];
const level = ["none", "learning", "confident", "teaches others"];
const share = (n: number) => Array.from({ length: n }, (_, i) => 0.25 + (0.75 * i) / n);
/** A hand-ruled sheet. The first column takes a quarter of the width. */
const Sheet = ({ seed, columns, rows, label, children }: { seed: number; columns: number; rows: number; label: string; children: ReactNode }) => (
  <div className="relative">
    <Ruling seed={seed} columns={share(columns)} rows={rows} />
    <table aria-label={label} className="sheet relative w-full table-fixed text-center text-[15px] sm:text-[16px]"><colgroup><col className="w-1/4" /></colgroup>{children}</table>
  </div>
);
export function MatrixPlate() {
  const [pick, setPick] = useState<{ row?: number; col?: number }>({});
  const on = (r: number, c: number) => (pick.row === r || pick.col === c) && staff[r].has[c] > 0;
  const head = "min-h-12 w-full cursor-pointer italic underline-offset-4 hover:text-ox aria-pressed:text-ox aria-pressed:underline";
  const text = pick.col !== undefined
    ? `${skills[pick.col]}: ${staff.filter((p) => p.has[pick.col!]).map((p) => `${p.name} (${level[p.has[pick.col!]]})`).join(", ")}.`
    : pick.row !== undefined
      ? `${staff[pick.row].name}: ${skills.map((s, c) => [s, staff[pick.row!].has[c]] as const).filter(([, n]) => n).map(([s, n]) => `${s} (${level[n]})`).join(", ")}.`
      : "Choose a skill or a person. One stroke means learning, two confident, three teaches others.";
  return (
    <div>
      <Sheet seed={261} columns={4} rows={6} label="Skill matrix with fictional employees">
        <thead><tr><td />{skills.map((s, c) => <th key={s} scope="col" className="font-normal"><button type="button" aria-pressed={pick.col === c} onClick={() => setPick(pick.col === c ? {} : { col: c })} className={head}>{s}</button></th>)}</tr></thead>
        <tbody>
          {staff.map((p, r) => (
            <tr key={p.name}>
              <th scope="row" className="font-normal"><button type="button" aria-pressed={pick.row === r} onClick={() => setPick(pick.row === r ? {} : { row: r })} className={head}>{p.name}</button></th>
              {p.has.map((n, c) => <td key={c} data-on={on(r, c) || undefined}><span className="sr-only">{level[n]}</span><Tally n={n} seed={270 + r * 7 + c} strong={on(r, c)} /></td>)}
            </tr>
          ))}
        </tbody>
      </Sheet>
      <Says>{text}</Says>
      <Disclaimer />
    </div>
  );
}

/* ---------- 06 ---------- */

const week = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const clerks = ["Hina", "Omar", "Bilal"];
export function LedgerPlate() {
  const [who, setWho] = useState(0);
  const [day, setDay] = useState(3);
  const [leave, setLeave] = useState<string[]>([]);
  const [said, setSaid] = useState("Fill in the slip and hand it in.");
  const field = "writing min-h-11 cursor-pointer !w-auto pr-2";
  return (
    <div>
      <Sheet seed={281} columns={5} rows={4} label="Attendance ledger with fictional employees">
        <thead><tr><td />{week.map((d) => <th key={d} scope="col" className="h-12 font-normal italic">{d}</th>)}</tr></thead>
        <tbody>
          {clerks.map((c, r) => (
            <tr key={c}>
              <th scope="row" className="h-12 font-normal italic">{c}</th>
              {week.map((d, k) => (leave.includes(`${r}${k}`) ? <td key={d} className="italic text-ox" data-on>leave</td> : <td key={d}><span className="sr-only">present</span><Tick seed={290 + r * 5 + k} /></td>))}
            </tr>
          ))}
        </tbody>
      </Sheet>
      <form
        className="mt-5 max-w-[26rem] border border-ink bg-[#fbf8f0] px-5 py-4"
        onSubmit={(e) => {
          e.preventDefault();
          const key = `${who}${day}`;
          setSaid(leave.includes(key) ? `${clerks[who]} already has leave on ${week[day]}.` : `Recorded: ${clerks[who]}, leave on ${week[day]}.`);
          if (!leave.includes(key)) setLeave([...leave, key]);
        }}
      >
        <p className="font-serif text-2xl">Sample leave slip</p>
        <p className="mt-1 leading-[2.6]">
          <label htmlFor="leave-who">I,</label>{" "}
          <select id="leave-who" value={who} onChange={(e) => setWho(Number(e.target.value))} className={field}>{clerks.map((c, i) => <option key={c} value={i}>{c}</option>)}</select>,{" "}
          <label htmlFor="leave-day">ask for leave on</label>{" "}
          <select id="leave-day" value={day} onChange={(e) => setDay(Number(e.target.value))} className={field}>{week.map((d, i) => <option key={d} value={i}>{d}</option>)}</select>.
        </p>
        <button type="submit" className="stamp mt-2">Hand in the slip</button>
      </form>
      <Says>{said}</Says>
      <Disclaimer />
    </div>
  );
}

/* ---------- 07 ---------- */

const people = ["Sana", "Omar", "Zoya"];
const goals = ["Finish the guide", "Write the first test", "Show a demo"];
type Plan = { who: string; goal?: string; due?: number };
export function PlannerPlate() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const now = plans.at(-1);
  const busy = now && now.due === undefined;
  const set = (p: Partial<Plan>) => setPlans([...plans.slice(0, -1), { ...now!, ...p }]);
  const free = people.filter((n) => !plans.some((p) => p.who === n));
  const pick = "link min-h-11";
  return (
    <div>
      <Sheet seed={301} columns={4} rows={4} label="Project planner with fictional team members">
        <thead><tr><td />{[1, 2, 3, 4].map((w) => <th key={w} scope="col" className="h-12 font-normal italic">Week {w}</th>)}</tr></thead>
        <tbody>
          {[0, 1, 2].map((r) => (
            <tr key={r}>
              <th scope="row" className="h-14 font-normal italic">{plans[r]?.who ?? ""}</th>
              {[1, 2, 3, 4].map((w) => <td key={w}>{plans[r]?.due === w && <><span className="sr-only">{plans[r].goal}</span><Flag seed={310 + r * 4 + w} /></>}</td>)}
            </tr>
          ))}
        </tbody>
      </Sheet>
      <Says>{!now ? "The planner is empty. Who joins the team first?" : !now.goal ? `${now.who} has joined. What is the goal?` : now.due === undefined ? `${now.who}: ${now.goal.toLowerCase()}. By which week?` : plans.map((p) => `${p.who}: ${p.goal!.toLowerCase()}, by week ${p.due}.`).join(" ")}</Says>
      <Bar>
        {!busy && free.map((n) => <button key={n} type="button" className={pick} onClick={() => setPlans([...plans, { who: n }])}>Add {n}</button>)}
        {busy && !now.goal && goals.map((g) => <button key={g} type="button" className={pick} onClick={() => set({ goal: g })}>{g}</button>)}
        {busy && now.goal && [1, 2, 3, 4].map((w) => <button key={w} type="button" className={pick} onClick={() => set({ due: w })}>Week {w}</button>)}
        {plans.length > 0 && <button type="button" className={pick} onClick={() => setPlans([])}>Start again</button>}
      </Bar>
      <div className="mt-2"><Disclaimer /></div>
    </div>
  );
}
