/**
 * The hand behind every illustration. It draws ordinary shapes with a slightly unsteady line.
 * The same seed gives the same drawing on the server and in the browser.
 */
type P = [number, number];
const f = (n: number) => Math.round(n * 10) / 10;

export class Pen {
  strokes: string[] = [];
  hatching = "";
  private s: number;

  constructor(seed: number, /** 0 is ruled, 3 is a quick sketch. */ public shake = 1) {
    this.s = seed * 7919 + 13;
  }
  private r() {
    this.s = (this.s * 16807) % 2147483647;
    return this.s / 2147483647 - 0.5;
  }
  private path(points: P[], shake = this.shake) {
    const p = points.map(([x, y], i) => {
      const end = i === 0 || i === points.length - 1 ? 0.6 : 1;
      return [x + this.r() * 2 * shake * end, y + this.r() * 2 * shake * end] as P;
    });
    if (p.length === 2) return `M${f(p[0][0])} ${f(p[0][1])}L${f(p[1][0])} ${f(p[1][1])}`;
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 1; i < p.length - 1; i++) {
      const last = i === p.length - 2;
      const [mx, my] = last ? p[i + 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2];
      d += `Q${f(p[i][0])} ${f(p[i][1])} ${f(mx)} ${f(my)}`;
    }
    return d;
  }
  /** A freehand curve through the points. */
  curve(...points: P[]) {
    this.strokes.push(this.path(points));
    return this;
  }
  line(x1: number, y1: number, x2: number, y2: number) {
    const n = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / 46));
    this.strokes.push(this.path(Array.from({ length: n + 1 }, (_, i): P => [x1 + ((x2 - x1) * i) / n, y1 + ((y2 - y1) * i) / n])));
    return this;
  }
  /** Straight sides that meet a little past the corner, as they do on paper. */
  shape(points: P[], closed = true) {
    const over = 1.4 * this.shake;
    for (let i = 0; i < points.length - (closed ? 0 : 1); i++) {
      const [a, b] = [points[i], points[(i + 1) % points.length]];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const [ux, uy] = [((b[0] - a[0]) / l) * over, ((b[1] - a[1]) / l) * over];
      this.line(a[0] - ux * 0.4, a[1] - uy * 0.4, b[0] + ux, b[1] + uy);
    }
    return this;
  }
  box(x: number, y: number, w: number, h: number) {
    return this.shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  }
  oval(cx: number, cy: number, rx: number, ry = rx, from = 0, to = 1) {
    const n = Math.max(9, Math.round((rx + ry) / 5));
    this.strokes.push(this.path(Array.from({ length: n + 1 }, (_, i): P => {
      const a = (from + ((to - from) * i) / n) * Math.PI * 2;
      return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
    }), this.shake * 0.45));
    return this;
  }
  /** Shading: parallel fine lines inside a rectangle. */
  hatch(x: number, y: number, w: number, h: number, gap = 6) {
    for (let c = x - h + gap; c < x + w; c += gap) {
      const x0 = Math.max(c, x);
      const x1 = Math.min(c + h, x + w);
      if (x1 - x0 < 2) continue;
      this.hatching += this.path([[x0, y + h - (x0 - c)], [x1, y + h - (x1 - c)]], this.shake * 0.5);
    }
    return this;
  }
  /** Fine level lines, for writing, wood or water. */
  rules(x: number, y: number, w: number, n: number, gap = 7) {
    for (let i = 0; i < n; i++) this.hatching += this.path([[x, y + i * gap], [x + w * (0.72 + Math.abs(this.r()) * 0.56), y + i * gap]], this.shake * 0.4);
    return this;
  }
  store(x: number, y: number, w: number, h: number, layers = 3) {
    const ry = w * 0.15;
    this.oval(x + w / 2, y, w / 2, ry).line(x, y, x, y + h).line(x + w, y, x + w, y + h);
    for (let i = 1; i <= layers; i++) this.oval(x + w / 2, y + (h * i) / layers, w / 2, ry, 0, 0.5);
    for (let i = 0; i < 5; i++) this.hatching += this.path([[x + w - 4 - i * 5, y + ry * 0.6 + i], [x + w - 4 - i * 5, y + h + ry * 0.5]], 0.4);
    return this;
  }
  arrow(x1: number, y1: number, x2: number, y2: number) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    return this.line(x1, y1, x2, y2).shape([[x2 - Math.cos(a - 0.45) * 9, y2 - Math.sin(a - 0.45) * 9], [x2, y2], [x2 - Math.cos(a + 0.45) * 9, y2 - Math.sin(a + 0.45) * 9]], false);
  }
  /** A window with a title bar and a few lines of content. */
  screen(x: number, y: number, w: number, h: number) {
    this.box(x, y, w, h).line(x, y + h * 0.16, x + w, y + h * 0.16);
    this.box(x + w * 0.08, y + h * 0.28, w * 0.26, h * 0.58).box(x + w * 0.42, y + h * 0.28, w * 0.5, h * 0.2);
    return this.rules(x + w * 0.42, y + h * 0.62, w * 0.44, 3, h * 0.1);
  }
}
