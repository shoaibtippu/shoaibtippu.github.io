import * as THREE from "three";
import { printPage } from "./print";

export type Engine = { update: () => void; dispose: () => void };

const PAPER = "#f2ede1";
const CLOTH = "#1f3b30";
const OX = "#7b2327";
const SHEET = "#fbf8f0";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Matte paper and cloth. A surface that faces the reader has exactly the colour it has on the page, so the swap cannot be seen. */
function matte(front: THREE.Texture, back = front, gutter = 0) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    transparent: true,
    uniforms: { tFront: { value: front }, tBack: { value: back }, uGutter: { value: gutter }, uAlpha: { value: 1 } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform sampler2D tFront, tBack; uniform float uGutter, uAlpha; varying vec2 vUv; varying vec3 vN;
void main(){
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; if (n.z < 0.) n = -n;
  vec3 c = gl_FrontFacing ? texture2D(tFront, vUv).rgb : texture2D(tBack, vec2(1. - vUv.x, vUv.y)).rgb;
  float g = vUv.x < .03 ? mix(.2, .05, vUv.x / .03) : mix(.05, 0., clamp((vUv.x - .03) / .06, 0., 1.));
  c = mix(c, vec3(.275, .216, .118), g * uGutter);
  vec3 L = normalize(vec3(-.38, .42, 1.));
  c *= clamp(1. + .75 * (dot(n, L) / L.z - 1.), .42, 1.);
  gl_FragColor = vec4(c, uAlpha);
}`,
  });
}

function paint(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  return t;
}
const plain = (colour: string) => paint(4, 4, (g) => { g.fillStyle = colour; g.fillRect(0, 0, 4, 4); });

/** A sheet printed with what a page of the site shows. */
function print(el: HTMLElement, colour: string, scale: number) {
  const r = el.getBoundingClientRect();
  return paint(r.width * scale, r.height * scale, (g) => {
    g.fillStyle = colour;
    g.fillRect(0, 0, g.canvas.width, g.canvas.height);
    printPage(g, el, scale);
  });
}
const swap = (u: { value: THREE.Texture }, t: THREE.Texture) => {
  u.value.dispose();
  u.value = t;
};

const N = 28;
/** A sheet one unit wide and high, bound at its left edge. */
class Leaf {
  geometry = new THREE.PlaneGeometry(1, 1, N, 1);
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor(material: THREE.ShaderMaterial) {
    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.turn(0);
  }
  /** 0 lies on the right, 1 on the left. In between it bends as paper does. Returns how far the free edge reaches. */
  turn(k: number) {
    const p = this.geometry.attributes.position;
    const angle = k * Math.PI;
    const bend = Math.sin(angle) * 1.05;
    let x = 0;
    let z = 0;
    for (let i = 0; i <= N; i++) {
      p.setXYZ(i, x, 0.5, z);
      p.setXYZ(i + N + 1, x, -0.5, z);
      const a = angle - bend * (1 - i / N) + bend * 0.35;
      x += Math.cos(a) / N;
      z += Math.sin(a) / N;
    }
    p.needsUpdate = true;
    this.geometry.computeVertexNormals();
    return x;
  }
}

function buildBook(cover: HTMLElement) {
  const book = new THREE.Group();
  const paper = plain(PAPER);
  const cloth = paint(256, 256, (g) => {
    g.fillStyle = CLOTH;
    g.fillRect(0, 0, 256, 256);
    // Woven cloth, barely visible.
    for (let i = 0; i < 256; i += 2) {
      g.fillStyle = `rgba(0,0,0,${0.03 + (i % 4) * 0.012})`;
      g.fillRect(0, i, 256, 1);
      g.fillRect(i, 0, 1, 256);
    }
  });
  const edge = paint(8, 256, (g) => {
    g.fillStyle = "#e4dcca";
    g.fillRect(0, 0, 8, 256);
    g.fillStyle = "#c6bda8";
    for (let i = 0; i < 256; i += 6) g.fillRect(0, i, 8, 2);
  });
  edge.center.set(0.5, 0.5);
  const D = 0.18;
  const clothMat = matte(cloth);
  const board = (w: number) => new THREE.BoxGeometry(w, 1.024, 0.02);
  const block = new THREE.Mesh(new THREE.BoxGeometry(1, 1, D), [...[edge, edge, edge, edge].map((t) => matte(t)), matte(plain(PAPER), paper, 1), matte(paper)]);
  block.position.set(0.5, 0, -D / 2);
  const back = new THREE.Mesh(board(1.024), clothMat);
  back.position.set(0.512, 0, -D - 0.01);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.024, D + 0.04), clothMat);
  spine.position.set(-0.01, 0, -D / 2);
  const hinge = new THREE.Group();
  const front = new THREE.Mesh(board(1.024), clothMat);
  front.position.set(0.512, 0, 0.012);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.024, 1.024), matte(print(cover, CLOTH, 2)));
  face.position.set(0.512, 0, 0.0235);
  // The endpaper is the same green as the cloth.
  const lining = new Leaf(matte(cloth));
  lining.mesh.position.z = 0.0005;
  hinge.add(front, face, lining.mesh);
  const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 0.1), matte(plain(OX)));
  ribbon.position.set(0.7, -0.54, -D / 2);
  // One leaf lies between the cover and the contents: my name on its front, the title page on its back.
  const leaf = new Leaf(matte(plain(PAPER), plain(PAPER), 1));
  leaf.mesh.position.z = 0.002;
  book.add(block, back, spine, hinge, ribbon, leaf.mesh);
  return {
    book,
    open(k: number) {
      hinge.rotation.y = -Math.PI * smooth(0.12, 0.8, k);
      leaf.turn(smooth(0.42, 0.94, k));
    },
    /** Prints the first spread, so the opening book never shows an empty page. */
    print(section: HTMLElement) {
      const page = (side: string) => print(section.querySelector<HTMLElement>(side)!, PAPER, 2);
      swap(block.material[4].uniforms.tFront, page(".page.right"));
      swap(leaf.mesh.material.uniforms.tFront, page(".leaf"));
      swap(leaf.mesh.material.uniforms.tBack, page(".page.left"));
    },
  };
}

export function createEngine(canvas: HTMLCanvasElement): Engine {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  const camera = new THREE.PerspectiveCamera();
  const scene = new THREE.Scene();
  let w = 0;
  let h = 0;
  let frame = 0;
  let last = 0;

  const coverEl = document.querySelector<HTMLElement>("[data-cover]")!;
  const first = document.querySelector<HTMLElement>('[data-opener="first"]')!;
  const turns = [...document.querySelectorAll<HTMLElement>('[data-opener="turn"]')];
  const letterEl = document.querySelector<HTMLElement>("[data-letter]")!;
  const book = buildBook(coverEl.querySelector<HTMLElement>(".flat-cover")!);
  scene.add(book.book);

  const leaf = new Leaf(matte(plain(PAPER), plain(PAPER), 1));
  const shade = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: paint(128, 4, (g) => { const d = g.createLinearGradient(0, 0, 128, 0); d.addColorStop(0, "rgba(50,38,18,.55)"); d.addColorStop(0.7, "rgba(50,38,18,.3)"); d.addColorStop(1, "rgba(50,38,18,0)"); g.fillStyle = d; g.fillRect(0, 0, 128, 4); }) }),
  );
  scene.add(shade, leaf.mesh);
  let printed: HTMLElement | null = null;

  // The letter: one sheet, folded twice.
  const sheet = matte(plain(SHEET));
  const third = () => {
    const g = new THREE.PlaneGeometry(1, 1);
    g.translate(0, -0.5, 0);
    return new THREE.Mesh(g, sheet);
  };
  const letter = new THREE.Group();
  const [top, middle, bottom] = [third(), third(), third()];
  letter.add(top, middle, bottom);
  scene.add(letter);
  let opened = letterEl.getBoundingClientRect().top < 0 ? 1 : 0;

  const X = (x: number) => x - w / 2;
  const Y = (y: number) => h / 2 - y;
  const header = () => parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.6;

  function size() {
    w = document.documentElement.clientWidth;
    h = window.innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    // Far enough away that a lifted leaf stays inside the window.
    const d = Math.max(h, w * 0.6) * 4.5;
    camera.fov = (2 * Math.atan(h / 2 / d) * 180) / Math.PI;
    camera.aspect = w / h;
    camera.near = d * 0.2;
    camera.far = d * 2;
    camera.position.set(0, 0, d);
    camera.updateProjectionMatrix();
    printed = null;
    book.print(first);
    ask();
  }

  function draw(now: number) {
    frame = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const pinTop = header();
    let again = false;

    // The closed book opens and settles exactly on the first spread.
    const room = first.querySelector<HTMLElement>(".turn-room")!.offsetHeight;
    const start = first.getBoundingClientRect().top + scrollY - pinTop;
    const p = clamp(scrollY / (start + room));
    first.classList.toggle("landed", p >= 1);
    book.book.visible = p < 1;
    if (p < 1) {
      const from = coverEl.getBoundingClientRect();
      const to = first.querySelector<HTMLElement>(".page.right")!.getBoundingClientRect();
      const k = smooth(0.05, 0.94, p);
      const calm = 1 - smooth(0, 0.75, p);
      const [bw, bh] = [mix(from.width, to.width, k), mix(from.height, to.height, k)];
      const wide = w >= 1100;
      const cx = mix(from.left, to.left, k);
      // It does not scroll away with the cover: it moves from where it lay to where the first spread will rest.
      const rest = from.top + scrollY + from.height / 2;
      const settled = pinTop + to.top - first.querySelector(".opener-pin")!.getBoundingClientRect().top + to.height / 2;
      const cy = mix(rest, settled, k);
      book.book.position.set(X(cx), Y(cy), 0);
      book.book.scale.set(bw, bh, bw * mix(1, 0.12, smooth(0.6, 1, p)));
      book.book.rotation.set(0.12 * calm, (wide ? -0.66 : -0.4) * calm, 0.025 * calm);
      book.open(p);
    }

    // Each chapter begins with one leaf turning over.
    let turning = false;
    for (const section of turns) {
      const box = section.getBoundingClientRect();
      const space = section.querySelector<HTMLElement>(".turn-room")!.offsetHeight;
      const k = clamp((pinTop - box.top) / (space * 0.98));
      section.classList.toggle("turning", k > 0);
      section.classList.toggle("landed", k >= 1);
      if (k <= 0 || k >= 1 || box.bottom < 0) continue;
      turning = true;
      const page = section.querySelector<HTMLElement>(".page.right")!.getBoundingClientRect();
      if (printed !== section) {
        const sharp = Math.min(2, devicePixelRatio * 1.5);
        swap(leaf.mesh.material.uniforms.tFront, print(section.querySelector<HTMLElement>(".leaf")!, PAPER, sharp));
        // On facing pages the back of the leaf becomes the left page.
        swap(leaf.mesh.material.uniforms.tBack, w >= 1100 ? print(section.querySelector<HTMLElement>(".page.left")!, PAPER, sharp) : plain(PAPER));
        printed = section;
      }
      const eased = k * k * (3 - 2 * k);
      const reach = leaf.turn(eased);
      leaf.mesh.position.set(X(page.left), Y(page.top + page.height / 2), 0.5);
      leaf.mesh.scale.set(page.width, page.height, page.width * 0.7);
      leaf.mesh.material.uniforms.uAlpha.value = w >= 1100 ? 1 : 1 - smooth(0.88, 1, k);
      const lift = Math.sin(eased * Math.PI);
      const length = reach * page.width + Math.sign(reach) * lift * page.width * 0.12;
      shade.position.set(X(page.left) + length / 2, Y(page.top + page.height / 2), 0.2);
      shade.scale.set(length || 0.01, page.height, 1);
      shade.material.side = THREE.DoubleSide;
      shade.material.opacity = lift * (w >= 1100 || reach > 0 ? 0.75 : 0);
    }
    leaf.mesh.visible = shade.visible = turning;
    if (!turning) printed = null;

    // The letter unfolds once, when the reader reaches it.
    const at = letterEl.getBoundingClientRect();
    if (opened < 1 && at.bottom < 0) opened = 1;
    if (opened < 1 && at.top < h * 0.62 && at.bottom > 0) {
      opened = Math.min(1, opened + dt / 1.3);
      again = opened < 1;
    }
    letterEl.classList.toggle("unfolded", opened >= 1);
    letter.visible = opened < 1 && at.top < h && at.bottom > 0;
    if (letter.visible) {
      const t = at.height / 3;
      const down = smooth(0, 0.6, opened);
      const up = smooth(0.35, 1, opened);
      letter.position.set(X(at.left + at.width / 2), Y(at.top + t), 1);
      [top, middle, bottom].forEach((m) => m.scale.set(at.width, t, t));
      middle.position.set(0, 0, 0);
      top.position.set(0, 0, 0.6);
      top.rotation.x = Math.PI + Math.PI * (1 - up) * -0.985;
      bottom.position.set(0, -t, 0.3);
      bottom.rotation.x = -Math.PI * (1 - down) * 0.985;
    }

    const busy = book.book.visible || turning || letter.visible;
    canvas.style.visibility = busy ? "visible" : "hidden";
    // A page being turned rises in front of the header, so its top is never cut off.
    canvas.style.zIndex = book.book.visible || turning ? "45" : "";
    if (busy) renderer.render(scene, camera);
    if (again) ask();
  }
  const ask = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  // Drawings are inked in as they come into view.
  const waiting = new Set<Element>();
  const eye = new IntersectionObserver((list) => {
    list.forEach((e) => (e.isIntersecting ? waiting.add(e.target) : waiting.delete(e.target)));
    ink();
  }, { rootMargin: "0px 0px -12% 0px" });
  const ink = () => waiting.forEach((el) => {
    el.classList.add("drawn");
    eye.unobserve(el);
    waiting.delete(el);
  });
  document.querySelectorAll("[data-draw]").forEach((el) => eye.observe(el));

  const onScroll = () => { ask(); requestAnimationFrame(ink); };
  const watch = new ResizeObserver(size);
  watch.observe(document.documentElement);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", size);
  size();

  return {
    update: size,
    dispose() {
      cancelAnimationFrame(frame);
      watch.disconnect();
      eye.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", size);
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        for (const m of [o.material].flat()) {
          for (const u of Object.values((m as THREE.ShaderMaterial).uniforms ?? {})) if ((u as { value: unknown }).value instanceof THREE.Texture) (u as { value: THREE.Texture }).value.dispose();
          m.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
