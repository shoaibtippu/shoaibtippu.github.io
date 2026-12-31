import Drawing, { Ink } from "./Drawing";
import { Pen } from "./pen";
import { T } from "./plates";

type P = [number, number];
/** The red mark that moves through a plate. */
const Mark = ({ at, r = 7 }: { at?: P; r?: number }) => <circle className="mark" r={r} style={{ transform: `translate(${at?.[0] ?? 0}px, ${at?.[1] ?? 0}px)`, opacity: at ? 1 : 0 }} />;
const slip = (p: Pen, x: number, y: number, w = 58, h = 44) => p.box(x, y, w, h).rules(x + 8, y + 12, w - 18, 3, 10);

/* ---------- Plate 01: a map of connected services ---------- */

const f1 = new Pen(211);
slip(f1, 10, 26, 78, 58);
f1.box(176, 26, 74, 58).hatch(178, 28, 70, 12, 5).arrow(96, 55, 168, 55);
// The queue, with messages already waiting in it.
f1.line(120, 142, 400, 142).line(120, 188, 400, 188).line(120, 142, 120, 188).arrow(213, 90, 213, 134);
[306, 336, 366].forEach((x) => f1.box(x, 153, 22, 24).line(x, 153, x + 11, 165).line(x + 11, 165, x + 22, 153));
f1.arrow(150, 194, 150, 236).box(112, 242, 76, 46).curve([139, 280], [146, 264], [150, 250], [158, 250]).line(141, 263, 156, 263);
const towns: P[] = [[34, 342], [98, 384], [170, 346], [236, 390], [300, 340], [362, 384], [394, 316], [262, 296], [334, 262]];
towns.forEach(([x, y]) => f1.box(x - 13, y - 11, 26, 22).line(x - 13, y - 4, x + 13, y - 4));
const roads = new Pen(212, 0.8);
const road = (a: P, b: P) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [((b[0] - a[0]) / l) * 19, ((b[1] - a[1]) / l) * 19];
  roads.line(a[0] + ux, a[1] + uy, b[0] - ux, b[1] - uy);
};
[[0, 1], [0, 2], [1, 2], [2, 3], [2, 7], [3, 4], [3, 5], [4, 5], [4, 6], [4, 7], [5, 6], [7, 8], [8, 6]].forEach(([i, j]) => road(towns[i], towns[j]));
roads.line(166, 293, 169, 330);
const way1: P[][] = [[[49, 55]], [[213, 62]], [[262, 165]], [[126, 254]], [towns[0], towns[4], towns[5]], [[49, 55]]];
export const BookingMap = ({ at }: { at: number }) => (
  <Drawing size={[420, 410]} label="A map of connected services: a booking slip, a service, a queue, a function, and nine more services joined by lines." caption={<><b className="font-semibold text-ink">Plate 01.</b> The route of one sample booking.</>}>
    <Ink pen={roads} /><Ink pen={f1} />
    <T x={49} y={106} mid>Booking</T><T x={262} y={60}>Service</T><T x={136} y={171}>Queue</T><T x={200} y={270}>Function</T>
    {[0, 1, 2].map((i) => <Mark key={i} at={at < 0 ? undefined : way1[at][i] ?? way1[at][0]} />)}
  </Drawing>
);

/* ---------- Plate 02: a switchboard ---------- */

const board = new Pen(221).box(6, 10, 408, 356).box(18, 22, 384, 332).box(104, 44, 212, 84);
[[28, 32], [392, 32], [28, 344], [392, 344]].forEach(([x, y]) => board.oval(x, y, 4).line(x - 3, y - 2, x + 3, y + 2));
const jacks: P[] = [[86, 296], [210, 296], [334, 296]];
jacks.forEach(([x, y]) => board.oval(x, y, 17).oval(x, y, 7));
const outs: P[] = [[160, 108], [210, 108], [260, 108]];
outs.forEach(([x, y]) => board.oval(x, y, 9).oval(x, y, 3.5));
const cables = jacks.map(([x, y], i) => new Pen(222 + i, 0.8).curve([outs[i][0], 108], [outs[i][0] + (i - 1) * 6, 160], [x + (1 - i) * 26, 200], [x + (i - 1) * 16, 250], [x, y]));
const label = new Pen(226, 0.8).box(118, 54, 184, 30);
export const apps = ["Shop app", "Travel app", "Staff app"];
export const Switchboard = ({ registered, plugged, onPlug }: { registered: boolean; plugged: boolean[]; onPlug: (i: number) => void }) => (
  <Drawing size={[420, 376]} label={`A switchboard. ${registered ? "The sample mail service is registered" : "No service is registered yet"}. Connected applications: ${apps.filter((_, i) => plugged[i]).join(", ") || "none"}.`} caption={<><b className="font-semibold text-ink">Plate 02.</b> Registered once, then connected wherever it is needed.</>}>
    <Ink pen={board} />
    {registered ? <><Ink pen={label} /><T x={210} y={74} mid>Sample mail service</T></> : <T x={210} y={74} mid>empty</T>}
    {jacks.map(([x, y], i) => (
      <g key={apps[i]} onClick={() => registered && onPlug(i)} className={registered ? "cursor-pointer" : ""}>
        <circle cx={x} cy={y} r={34} fill="transparent" />
        <T x={x} y={y + 38} mid>{apps[i]}</T>
        {plugged[i] && <><Ink pen={cables[i]} strong /><circle className="mark" cx={x} cy={y} r={7} /><circle className="mark" cx={outs[i][0]} cy={108} r={5} /></>}
      </g>
    ))}
  </Drawing>
);

/* ---------- Plate 03: from devices to a chart, across two pages ---------- */

const d3 = new Pen(231);
// A thermometer, a meter and a tank with a gauge.
d3.box(24, 24, 24, 58).oval(36, 70, 7).line(36, 63, 36, 36);
d3.oval(36, 146, 26).line(36, 146, 50, 132).rules(24, 160, 24, 1);
d3.box(12, 214, 48, 46).curve([12, 236], [24, 230], [36, 238], [48, 231], [60, 236]).line(68, 214, 68, 260);
d3.box(150, 104, 56, 84).line(150, 146, 206, 146).arrow(162, 160, 192, 126).arrow(162, 160, 192, 172);
[30, 124, 218].forEach((y) => d3.box(292, y, 60, 44).hatch(294, y + 2, 56, 9, 5).rules(302, y + 22, 40, 2, 9));
d3.arrow(66, 58, 142, 124).arrow(70, 146, 142, 146).arrow(76, 234, 142, 168).arrow(212, 128, 284, 60).arrow(212, 146, 284, 146).arrow(212, 164, 284, 234);
d3.curve([358, 52], [384, 60], [388, 100], [392, 140]).curve([358, 240], [384, 232], [388, 190], [392, 150]).arrow(358, 146, 416, 146);
const devices: P[] = [[36, 52], [36, 146], [36, 238]];
const services: P[] = [[322, 52], [322, 146], [322, 240]];
/** Every reading is somewhere on its way. `t` counts the steps since the first one left. */
export const DeviceMap = ({ t, total }: { t: number; total: number }) => (
  <Drawing size={[420, 296]} label="Three connected devices send readings to a load balancer, which passes them to three services." caption="Devices, load balancer and services. The line runs on to the chart.">
    <Ink pen={d3} />
    <T x={36} y={104} mid>Sensor</T><T x={36} y={196} mid>Meter</T><T x={36} y={284} mid>Tank</T><T x={178} y={208} mid>Load balancer</T><T x={322} y={284} mid>Services</T>
    {Array.from({ length: total }, (_, i) => {
      const s = t - i;
      const at: P | undefined = s === 0 ? devices[i % 3] : s === 1 ? [178, 146] : s === 2 ? services[(i + 1) % 3] : s === 3 ? [410, 146] : undefined;
      return <Mark key={i} at={at} r={6} />;
    })}
  </Drawing>
);
export const readings = [19, 22, 21, 26, 31, 28, 33, 30];
const axes = new Pen(241, 0.8).line(44, 14, 44, 286).line(44, 286, 414, 286);
for (let v = 0; v < 4; v++) axes.line(38, 286 - v * 80, 44, 286 - v * 80);
const spot = (v: number, i: number): P => [66 + i * 46, 286 - (v - 10) * 10];
const parts = readings.slice(1).map((v, i) => new Pen(243 + i, 1).line(...spot(readings[i], i), ...spot(v, i + 1)));
export const ReadingChart = ({ shown }: { shown: number }) => (
  <Drawing size={[420, 322]} label={`A hand-drawn line chart of ${shown} sample readings${shown ? `: ${readings.slice(0, shown).join(", ")}` : ""}.`} caption={<><b className="font-semibold text-ink">Plate 03.</b> Sample readings, drawn as they arrive.</>}>
    <Ink pen={axes} />
    {[10, 18, 26, 34].map((v, i) => <T key={v} x={32} y={291 - i * 80} end>{v}</T>)}
    <T x={414} y={310} end>readings, in order</T>
    {parts.slice(0, Math.max(0, shown - 1)).map((p, i) => <Ink key={i} pen={p} strong />)}
    {readings.slice(0, shown).map((v, i) => <circle key={i} className="mark" cx={spot(v, i)[0]} cy={spot(v, i)[1]} r={i === shown - 1 ? 6 : 3.5} />)}
  </Drawing>
);

/* ---------- Plate 04: a filing cabinet ---------- */

const cabinet = new Pen(251).box(60, 40, 170, 330).shape([[60, 40], [84, 20], [254, 20], [230, 40]], false).shape([[254, 20], [254, 350], [230, 370]], false).hatch(232, 40, 20, 306, 7);
const drawer = (p: Pen, y: number, out: number) => p.box(70 - out, y + out, 150, 66).box(116 - out, y + 10 + out, 58, 26).oval(145 - out, y + 51 + out, 11, 4);
[52, 212, 290].forEach((y) => drawer(cabinet, y, 0));
const shut = drawer(new Pen(252), 132, 0);
const openDrawer = drawer(new Pen(253), 132, 22).line(70, 132, 48, 154).line(220, 132, 198, 154).line(220, 198, 198, 220);
const bill = new Pen(254).box(0, 0, 84, 60).rules(10, 34, 52, 2, 11);
const tag = new Pen(255).box(292, 146, 104, 82).line(292, 174, 396, 174).line(302, 139, 302, 151).line(386, 139, 386, 151);
const note = new Pen(256).box(272, 252, 140, 86).oval(342, 252, 4);
export const Cabinet = ({ stage, days }: { stage: number; days: string }) => (
  <Drawing size={[420, 384]} label={["A filing cabinet with an open drawer, and a sample bill beside it.", "The sample bill is in the drawer.", `The bill is filed, and a calendar says to remind ${days} before.`, "A notification has arrived: the sample bill is due."][stage]} caption={<><b className="font-semibold text-ink">Plate 04.</b> One sample bill, filed and not forgotten.</>}>
    <Ink pen={cabinet} />
    {stage === 0 ? <><Ink pen={openDrawer} /></> : <Ink pen={shut} />}
    <T x={145} y={80} mid>A</T><T x={145 - (stage ? 0 : 22)} y={160 + (stage ? 0 : 22)} mid>Bills</T><T x={145} y={240} mid>C</T><T x={145} y={318} mid>D</T>
    {stage === 0 && <g transform="translate(296 40)"><Ink pen={bill} /><T x={10} y={22}>Sample bill</T></g>}
    {stage > 0 && <circle className="mark" cx={208} cy={147} r={5} />}
    {stage > 1 && <><Ink pen={tag} /><T x={344} y={166} mid>Reminder</T><T x={344} y={198} mid>{days}</T><T x={344} y={217} mid>before</T></>}
    {stage > 2 && <><Ink pen={note} strong /><T x={342} y={286} mid>Notification</T><T x={342} y={308} mid>The sample bill</T><T x={342} y={326} mid>is due soon.</T></>}
  </Drawing>
);

/* ---------- Plates 05 to 07: ruled sheets ---------- */

/** Hand-ruled lines for a table: a frame, column lines at the given shares of the width, and even rows. */
export function Ruling({ seed, columns, rows }: { seed: number; columns: number[]; rows: number }) {
  const p = new Pen(seed, 0.55).box(1, 1, 398, 298);
  columns.forEach((c) => p.line(c * 400, 1, c * 400, 299));
  for (let i = 1; i < rows; i++) p.line(1, (300 * i) / rows, 399, (300 * i) / rows);
  return (
    <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
      {p.strokes.map((d, i) => <path key={i} d={d} fill="none" stroke="var(--color-ink)" strokeWidth={i < 40 ? 1.2 : 0.9} vectorEffect="non-scaling-stroke" strokeLinecap="round" />)}
    </svg>
  );
}
/** One, two or three pen strokes. */
export function Tally({ n, seed, strong }: { n: number; seed: number; strong?: boolean }) {
  const p = new Pen(seed, 0.9);
  for (let i = 0; i < n; i++) p.line(12 + i * 9, 5, 9 + i * 9, 25);
  return <svg aria-hidden viewBox="0 0 40 30" className="mx-auto h-7 w-10">{p.strokes.map((d) => <path key={d} d={d} fill="none" stroke={strong ? "var(--color-ox)" : "var(--color-ink)"} strokeWidth={strong ? 3 : 1.8} strokeLinecap="round" />)}</svg>;
}
export function Tick({ seed }: { seed: number }) {
  return <svg aria-hidden viewBox="0 0 40 30" className="mx-auto h-7 w-10"><path d={new Pen(seed, 1).curve([11, 15], [17, 23], [20, 20], [30, 6]).strokes[0]} fill="none" stroke="var(--color-ink)" strokeWidth={1.8} strokeLinecap="round" /></svg>;
}
export function Flag({ seed }: { seed: number }) {
  const p = new Pen(seed, 0.8).line(12, 3, 12, 28);
  return <svg aria-hidden viewBox="0 0 40 30" className="mx-auto h-8 w-10"><path d="M12 4L31 9L12 15Z" fill="var(--color-ox)" /><path d={p.strokes[0]} fill="none" stroke="var(--color-ink)" strokeWidth={1.8} strokeLinecap="round" /></svg>;
}
