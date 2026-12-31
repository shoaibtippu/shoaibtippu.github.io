import type { ReactNode } from "react";
import { domains } from "@/lib/cv";
import Drawing, { Ink } from "./Drawing";
import { Pen } from "./pen";

type P = [number, number];
export const T = ({ x, y, children, mid, end }: { x: number; y: number; children: ReactNode; mid?: boolean; end?: boolean }) => <text x={x} y={y} textAnchor={mid ? "middle" : end ? "end" : "start"}>{children}</text>;

/* ---------- Chapter 3: the map ---------- */

const house = (p: Pen, x: number, y: number, w: number, h: number) => p.box(x, y, w, h).shape([[x - 5, y], [x + w / 2, y - h * 0.5], [x + w + 5, y]], false).box(x + w * 0.4, y + h * 0.5, w * 0.22, h * 0.5);
const hill = (p: Pen, x: number, y: number, w: number) => p.curve([x, y], [x + w * 0.25, y - w * 0.22], [x + w * 0.5, y - w * 0.32], [x + w * 0.75, y - w * 0.2], [x + w, y]);
const road = new Pen(3, 1).curve([20, 452], [70, 430], [130, 425], [160, 392], [120, 350], [96, 318]).curve([96, 318], [150, 296], [190, 302], [250, 318], [310, 290], [300, 240], [240, 218], [232, 190], [264, 160]);
const codemaze = house(house(new Pen(4), 58, 258, 58, 40), 122, 270, 34, 28).hatch(60, 260, 20, 36).hatch(124, 272, 10, 25);
const teo = new Pen(5);
teo.box(222, 84, 14, 72).box(300, 84, 14, 72).box(214, 68, 108, 16).hatch(216, 70, 104, 12, 5);
[[330, 104, 26, 50], [360, 78, 30, 76], [394, 112, 22, 42], [336, 62, 20, 38]].forEach(([x, y, w, h]) => teo.box(x, y, w, h).rules(x + 5, y + 8, w - 12, Math.floor(h / 13), 11));
[[246, 112], [270, 112], [246, 134], [270, 134]].forEach(([x, y]) => teo.box(x, y, 17, 16));
const land = hill(hill(hill(new Pen(6, 1.4), 10, 120, 120), 70, 134, 90), 300, 410, 110);
land.rules(36, 146, 60, 3, 9).rules(322, 424, 70, 3, 9);

export const ExperienceMap = () => (
  <Drawing size={[420, 470]} label="A hand-drawn map. A road leads from the first stop, Codemaze, to the second stop, TEO International, where a gate stands in front of many services." caption="The road so far, not to scale.">
    <Ink pen={land} /><Ink pen={road} strong /><Ink pen={codemaze} /><Ink pen={teo} />
    <circle className="mark" cx={96} cy={318} r={5} /><circle className="mark" cx={264} cy={162} r={5} />
    <T x={170} y={266}>Codemaze</T><T x={170} y={286}>2021 to 2023</T>
    <T x={214} y={28}>TEO International</T><T x={214} y={49}>since November 2023</T>
  </Drawing>
);

/* ---------- Chapter 4: ten areas around one core ---------- */

const spots: P[] = domains.map((_, i) => {
  const a = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
  return [210 + Math.cos(a) * 158, 214 + Math.sin(a) * 178];
});
const works = domains.map((d) => new Set([...d.skills.flatMap((s) => s.used ?? []), ...(d.project ? [d.project.name] : [])]));
const pairs = domains.flatMap((_, i) => domains.flatMap((_, j) => (j > i && [...works[i]].some((w) => works[j].has(w)) ? [[i, j]] : [])));
const between = ([i, j]: number[]) => {
  const [a, b] = [spots[i], spots[j]];
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [((b[0] - a[0]) / l) * 22, ((b[1] - a[1]) / l) * 22];
  return new Pen(40 + i * 11 + j, 0.7).line(a[0] + ux, a[1] + uy, b[0] - ux, b[1] - uy);
};
const links = pairs.map((p) => ({ p, pen: between(p) }));
const nodes = spots.map(([x, y], i) => {
  const p = new Pen(70 + i).oval(x, y, 19);
  // A small sign for what the area holds.
  if (i === 0) p.box(x - 8, y - 9, 16, 7).box(x - 8, y + 1, 16, 7);
  if (i === 1) p.box(x - 10, y - 8, 20, 15).line(x - 10, y - 4, x + 10, y - 4);
  if (i === 2) p.store(x - 8, y - 7, 16, 14, 2);
  if (i === 3 || i === 4) p.curve([x - 11, y + 6], [x - 13, y - 1], [x - 5, y - 3], [x, y - 11], [x + 7, y - 4], [x + 13, y], [x + 11, y + 6]).line(x - 11, y + 6, x + 11, y + 6);
  if (i === 5) p.box(x - 7, y - 7, 14, 14).line(x - 3, y - 13, x - 3, y - 7).line(x + 3, y - 13, x + 3, y - 7).line(x - 3, y + 7, x - 3, y + 13).line(x + 3, y + 7, x + 3, y + 13);
  if (i === 6) p.shape([[x - 10, y], [x - 5, y - 9], [x + 5, y - 9], [x + 10, y], [x + 5, y + 9], [x - 5, y + 9]]);
  if (i === 7) p.oval(x - 5, y, 5).line(x, y, x + 12, y).line(x + 8, y, x + 8, y + 5).line(x + 12, y, x + 12, y + 5);
  if (i === 8) p.oval(x, y, 9, 9, 0.05, 0.85).shape([[x + 3, y - 10], [x + 7, y - 5], [x + 11, y - 9]], false);
  if (i === 9) p.line(x - 8, y + 8, x + 4, y - 4).oval(x + 6, y - 6, 4, 4, 0, 0.8);
  return p;
});
const heart = new Pen(90).oval(210, 214, 34).oval(210, 214, 28);

export const SkillsDiagram = ({ open, onOpen }: { open: number; onOpen: (i: number) => void }) => (
  <Drawing size={[420, 456]} label={`Ten areas drawn around one core: ${domains.map((d) => d.name).join(", ")}.`} caption="A line joins two areas when the same job or project used both. The heavy lines belong to the area chosen on the next page.">
    <g opacity={0.55}>{links.map(({ p, pen }) => <path key={p.join()} className="fine" d={pen.strokes.join("")} />)}</g>
    {links.filter(({ p }) => p.includes(open)).map(({ p, pen }) => <g key={p.join()}>{pen.strokes.map((d) => <path key={d} className="pen" d={d} style={{ strokeDasharray: "none" }} />)}</g>)}
    <circle cx={210} cy={214} r={34} fill="var(--color-paper)" /><Ink pen={heart} /><T x={210} y={219} mid>core</T>
    {domains.map((d, i) => {
      const [x, y] = spots[i];
      const words = d.name.length > 12 ? d.name.replace(" & ", " &|").replace(/^(\w+) (\w+)$/, "$1|$2").split("|") : [d.name];
      return (
        <g key={d.name} onClick={() => onOpen(i)} className="cursor-pointer">
          <circle cx={x} cy={y} r={20} fill="var(--color-paper)" /><Ink pen={nodes[i]} strong={i === open} />
          {words.map((w, k) => <text key={w} x={x} y={i ? y + 37 + k * 17 : y - 29} textAnchor="middle" stroke="var(--color-paper)" strokeWidth={5} paintOrder="stroke">{w}</text>)}
        </g>
      );
    })}
  </Drawing>
);

const service = (p: Pen, x: number, y: number) => p.box(x, y, 60, 50).shape([[x, y], [x + 12, y - 11], [x + 72, y - 11], [x + 60, y]], false).shape([[x + 72, y - 11], [x + 72, y + 39], [x + 60, y + 50]], false).hatch(x + 61, y, 10, 40, 5);

/* ---------- Chapter 6: one product, from sketch to finished drawing ---------- */

const shakes = [3.4, 2.7, 2.2, 1.8, 1.4, 1.1, 0.8, 0.5, 0.4];
const stagePens: ((p: Pen) => void)[] = [
  (p) => { p.oval(92, 92, 62, 44).curve([78, 78], [92, 62], [108, 76], [94, 92], [93, 102]).oval(93, 114, 1.5); [[210, 40], [300, 62], [226, 118], [326, 136]].forEach(([x, y]) => p.box(x, y, 66, 44).rules(x + 9, y + 14, 46, 3, 10)); p.curve([156, 92], [178, 70], [204, 62]).curve([156, 104], [186, 118], [220, 136]); },
  (p) => { p.shape([[70, 150], [190, 90], [360, 122], [240, 188]]); for (let i = 1; i < 4; i++) p.line(70 + i * 30, 150 - i * 15, 240 + i * 30, 188 - i * 16.5).line(70 + i * 42, 150 + i * 9.5, 190 + i * 42, 90 + i * 8); p.line(190, 90, 190, 30).line(360, 122, 360, 62).line(70, 150, 70, 92).line(190, 30, 360, 62).line(190, 30, 70, 92); },
  (p) => { p.box(20, 40, 130, 96).box(32, 62, 34, 62).box(76, 62, 62, 24).line(20, 54, 150, 54).box(180, 40, 130, 96).line(180, 54, 310, 54).line(192, 66, 298, 108).line(298, 66, 192, 108).box(192, 66, 106, 42).box(342, 40, 56, 108).line(342, 54, 398, 54).box(352, 66, 36, 30).box(352, 106, 36, 12); },
  (p) => { p.screen(60, 24, 210, 150); p.curve([290, 78], [308, 104], [320, 118], [342, 70], [376, 34]).rules(296, 140, 92, 3, 13); },
  (p) => { p.screen(26, 34, 118, 86); service(p, 186, 56); p.store(322, 52, 62, 66).arrow(150, 78, 178, 78).arrow(264, 78, 314, 78).box(186, 142, 72, 34).rules(196, 154, 50, 2, 10).arrow(220, 112, 220, 138); },
  (p) => { p.box(160, 52, 96, 96).box(178, 70, 60, 60); for (let i = 0; i < 5; i++) p.line(172 + i * 18, 34, 172 + i * 18, 52).line(172 + i * 18, 148, 172 + i * 18, 166).line(142, 64 + i * 18, 160, 64 + i * 18).line(256, 64 + i * 18, 274, 64 + i * 18); p.store(26, 70, 62, 56).screen(318, 60, 92, 70).arrow(94, 100, 134, 100).arrow(280, 100, 312, 100).hatch(180, 72, 56, 56, 8); },
  (p) => { p.screen(30, 28, 200, 142).oval(206, 104, 44).oval(206, 104, 39).shape([[236, 136], [282, 182], [290, 174], [244, 128]], false); [46, 84, 122].forEach((y) => p.box(318, y, 16, 16).curve([321, y + 7], [326, y + 13], [340, y - 5]).rules(348, y + 8, 54, 1)); },
  (p) => { p.screen(24, 60, 130, 96); [0, 1, 2].forEach((i) => p.box(186 + i * 42, 96, 28, 28)); p.arrow(160, 110, 182, 110).line(216, 110, 226, 110).line(258, 110, 268, 110).arrow(300, 110, 326, 110); p.curve([330, 138], [322, 114], [346, 104], [362, 76], [386, 96], [410, 108], [404, 138]).line(330, 138, 404, 138).hatch(188, 98, 24, 24, 6).hatch(230, 98, 24, 24, 6); },
  (p) => { p.screen(146, 52, 130, 96); p.oval(210, 100, 124, 78, 0.03, 0.46).oval(210, 100, 124, 78, 0.53, 0.96).shape([[88, 78], [86, 92], [98, 86]], false).shape([[332, 124], [334, 108], [321, 114]], false); },
];
const stageWords = ["What is the problem?", "A plan, before any walls", "First wireframes", "Marked up with the customer", "Front end, services, data", "One more service in the system", "Checked line by line", "Tested, released, running", "And round again"];
export const StageDrawing = ({ i }: { i: number }) => {
  const pen = new Pen(100 + i, shakes[i]);
  stagePens[i](pen);
  return <Drawing size={[420, 204]} label={stageWords[i]} caption={stageWords[i]}><Ink pen={pen} /></Drawing>;
};

/* From a loose sketch to the finished drawing, on one sheet. */
const loose = new Pen(130, 4).screen(6, 40, 176, 128);
const firm = new Pen(131, 0.35).screen(228, 40, 186, 128);
firm.hatch(230, 42, 182, 17, 5).hatch(246, 80, 40, 68, 6).arrow(190, 104, 220, 104);
export const SketchToScreen = () => (
  <Drawing size={[420, 210]} label="The same screen twice: first a loose sketch, then the finished drawing."><Ink pen={loose} /><Ink pen={firm} /><T x={94} y={200} mid>First sketch</T><T x={321} y={200} mid>The finished drawing</T></Drawing>
);

/* ---------- Retrieval, in eight stations ---------- */

const stations: P[] = [[52, 60], [158, 60], [264, 60], [370, 60], [370, 214], [264, 214], [158, 214], [52, 214]];
const ragPens = stations.map(([x, y], i) => {
  const p = new Pen(150 + i, 0.8);
  if (i === 0) p.box(x - 26, y - 30, 40, 52).box(x - 18, y - 22, 40, 52).rules(x - 11, y - 8, 26, 4, 9);
  if (i === 1) p.box(x - 24, y - 26, 38, 50).rules(x - 17, y - 14, 24, 3, 10).arrow(x + 4, y + 10, x + 28, y + 10);
  if (i === 2) [-26, -8, 10].forEach((d) => p.box(x - 26, y + d, 52, 13).rules(x - 20, y + d + 7, 36, 1));
  if (i === 3) for (let k = 0; k < 9; k++) p.box(x - 27 + (k % 3) * 19, y - 26 + Math.floor(k / 3) * 18, 15, 13);
  if (i === 4) { p.oval(x - 4, y - 4, 22).line(x + 12, y + 12, x + 28, y + 27).oval(x - 10, y - 8, 2).oval(x + 2, y, 2).oval(x - 4, y + 7, 2); }
  if (i === 5) [0, 1, 2].forEach((k) => p.box(x - 26 + k * 8, y - 24 + k * 9, 40, 30));
  if (i === 6) p.box(x - 20, y - 20, 40, 40).hatch(x - 18, y - 18, 36, 36, 7).line(x - 10, y - 30, x - 10, y - 20).line(x + 10, y - 30, x + 10, y - 20).line(x - 10, y + 20, x - 10, y + 30).line(x + 10, y + 20, x + 10, y + 30);
  if (i === 7) p.shape([[x - 28, y - 24], [x + 28, y - 24], [x + 28, y + 14], [x - 6, y + 14], [x - 18, y + 28], [x - 16, y + 14], [x - 28, y + 14]]).rules(x - 20, y - 12, 38, 3, 9);
  return p;
});
const rails = new Pen(160, 0.8).arrow(90, 60, 122, 60).arrow(194, 60, 226, 60).arrow(302, 60, 334, 60).arrow(370, 122, 370, 176).arrow(332, 214, 304, 214).arrow(226, 214, 192, 214).arrow(126, 214, 92, 214);
const ragNames = ["Documents", "Extraction", "Chunking", "Embeddings", "Search", "Retrieval", "LLM", "Response"];
export const RagPlate = ({ at }: { at: number }) => (
  <Drawing size={[420, 278]} label="Eight stations of retrieval, from documents to response."><Ink pen={rails} />{ragPens.map((p, i) => <Ink key={i} pen={p} strong={i === at} />)}{stations.map(([x, y], i) => <T key={i} x={x} y={y + 53} mid>{ragNames[i]}</T>)}</Drawing>
);

/* ---------- Chapter 7: a shelf ---------- */

const shelf = new Pen(170).line(0, 396, 420, 396).line(0, 410, 420, 410).line(0, 396, 0, 410).line(420, 396, 420, 410).rules(10, 403, 400, 1);
shelf.box(26, 96, 66, 300).line(26, 122, 92, 122).line(26, 368, 92, 368).hatch(28, 98, 62, 22, 6).hatch(28, 370, 62, 24, 6);
shelf.box(98, 132, 58, 264).line(98, 154, 156, 154).line(98, 374, 156, 374).hatch(100, 134, 54, 18, 6);
[166, 194, 222].forEach((x, i) => shelf.box(x, 208 - i * 9, 26, 188 + i * 9).line(x, 226 - i * 9, x + 26, 226 - i * 9).line(x, 380, x + 26, 380));
// The volume still being written: open, its last pages blank.
shelf.curve([262, 372], [292, 356], [322, 356], [340, 370]).curve([340, 370], [358, 356], [390, 356], [416, 372]).line(262, 372, 262, 388).line(416, 372, 416, 388).curve([262, 388], [300, 376], [340, 386]).curve([340, 386], [380, 376], [416, 388]).line(340, 370, 340, 386).rules(280, 364, 40, 2, 5);
export const Shelf = () => (
  <Drawing size={[420, 414]} label="A library shelf: a finished volume on software engineering, a volume of work, three thin certificates, and an open book on data science that is still being written." caption="On the shelf: one degree, the work beside it, and three certificates. The open book is still being written.">
    <Ink pen={shelf} />
    <text transform="translate(65 360) rotate(-90)">Software Engineering, 2023</text>
    <text transform="translate(133 366) rotate(-90)">Work, from September 2021</text>
    {["Copilot, development", "Copilot, fundamentals", ".NET, fundamentals"].map((t, i) => <text key={t} transform={`translate(${184 + i * 28} 374) rotate(-90)`} className="small">{t}</text>)}
    <T x={339} y={322} mid>Data Science,</T><T x={339} y={341} mid>in progress</T>
  </Drawing>
);

const frame = new Pen(180, 0.7).box(4, 4, 412, 92).box(12, 12, 396, 76).curve([12, 30], [24, 28], [30, 12]).curve([390, 12], [396, 28], [408, 30]).curve([12, 70], [24, 72], [30, 88]).curve([390, 88], [396, 72], [408, 70]);
frame.shape([[196, 64], [210, 58], [224, 64], [224, 42], [210, 36], [196, 42]]).line(210, 36, 210, 58).rules(40, 50, 120, 1).rules(262, 50, 110, 1);
/** The head of the bookplate that lists the certificates. */
export const PlateHead = () => <Drawing size={[420, 100]} label="An ornament with an open book"><Ink pen={frame} /></Drawing>;

/* ---------- Chapter 8: letter, envelope, stamp ---------- */

const post = new Pen(190).box(60, 26, 270, 150).rules(84, 52, 60, 1).rules(84, 74, 210, 5, 17);
const cover = new Pen(191).box(14, 140, 392, 226).line(14, 140, 160, 250).line(406, 140, 260, 250).curve([160, 250], [210, 284], [260, 250]).rules(40, 318, 150, 3, 14).line(14, 366, 150, 262).line(406, 366, 270, 262);
const stamp = new Pen(192, 0.6).box(326, 158, 62, 74).box(333, 165, 48, 60).shape([[341, 212], [357, 206], [373, 212], [373, 184], [357, 178], [341, 184]]).line(357, 178, 357, 206).hatch(342, 186, 14, 20, 4);
export const Post = () => (
  <Drawing size={[420, 380]} label="A letter half out of its envelope, with a stamp in the corner.">
    <Ink pen={post} /><rect x={14} y={140} width={392} height={226} fill="var(--color-paper)" /><Ink pen={cover} />
    <rect x={326} y={158} width={62} height={74} fill="var(--color-paper)" /><Ink pen={stamp} />
  </Drawing>
);
