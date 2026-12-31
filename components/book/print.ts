/**
 * Prints a page of the site onto a canvas, so a turning sheet shows exactly what the page shows.
 * It copies text, pen drawings, photographs and rules from where the browser placed them.
 */
export function printPage(g: CanvasRenderingContext2D, page: HTMLElement, scale: number) {
  const r = page.getBoundingClientRect();
  const base = () => g.setTransform(scale, 0, 0, scale, -r.left * scale, -r.top * scale);
  const font = (css: CSSStyleDeclaration) => {
    g.font = `${css.fontStyle} ${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
    g.letterSpacing = css.letterSpacing === "normal" ? "0px" : css.letterSpacing;
  };
  const skip = (el: Element) => el !== page && !!el.closest(".leaf") && !page.classList.contains("leaf");
  base();

  // Backgrounds, rules and photographs.
  page.querySelectorAll<HTMLElement>("*").forEach((el) => {
    if (el instanceof SVGElement || skip(el)) return;
    const css = getComputedStyle(el);
    const b = el.getBoundingClientRect();
    if (css.backgroundColor !== "rgba(0, 0, 0, 0)") {
      g.fillStyle = css.backgroundColor;
      g.fillRect(b.left, b.top, b.width, b.height);
    }
    const rule = (width: string, colour: string, style: string, x1: number, y1: number, x2: number, y2: number) => {
      if (!parseFloat(width) || style === "none") return;
      g.strokeStyle = colour;
      g.lineWidth = parseFloat(width);
      g.setLineDash(style === "dotted" ? [1, 1] : []);
      g.beginPath();
      g.moveTo(x1, y1);
      g.lineTo(x2, y2);
      g.stroke();
      g.setLineDash([]);
    };
    rule(css.borderTopWidth, css.borderTopColor, css.borderTopStyle, b.left, b.top + 0.5, b.right, b.top + 0.5);
    rule(css.borderBottomWidth, css.borderBottomColor, css.borderBottomStyle, b.left, b.bottom - 0.5, b.right, b.bottom - 0.5);
    rule(css.borderLeftWidth, css.borderLeftColor, css.borderLeftStyle, b.left + 0.5, b.top, b.left + 0.5, b.bottom);
    rule(css.borderRightWidth, css.borderRightColor, css.borderRightStyle, b.right - 0.5, b.top, b.right - 0.5, b.bottom);
    if (el instanceof HTMLImageElement && el.complete && el.naturalWidth) g.drawImage(el, b.left, b.top, b.width, b.height);
  });

  // Words, one at a time, so lines break where they break on the page.
  const walk = document.createTreeWalker(page, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const parent = node.parentElement!;
    if (parent instanceof SVGElement || skip(parent) || !node.textContent!.trim()) continue;
    const css = getComputedStyle(parent);
    font(css);
    g.fillStyle = css.color;
    const put = (from: number, text: string) => {
      range.setStart(node!, from);
      range.setEnd(node!, from + text.length);
      const boxes = range.getClientRects();
      if (boxes.length > 1 && text.length > 1) return void [...text].forEach((c, i) => put(from + i, c));
      if (!boxes.length) return;
      const m = g.measureText(text);
      const tall = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
      g.fillText(text, boxes[0].left, boxes[0].top + (boxes[0].height - tall) / 2 + m.fontBoundingBoxAscent);
    };
    for (const word of node.textContent!.matchAll(/\S+/g)) put(word.index, word[0]);
  }

  // Pen drawings, always finished, whatever the page is still inking in.
  page.querySelectorAll<SVGGraphicsElement>("svg path, svg circle, svg rect, svg text").forEach((el) => {
    if (el.closest("clipPath") || skip(el)) return;
    const css = getComputedStyle(el);
    const m = el.getScreenCTM();
    if (!m) return;
    base();
    g.transform(m.a, m.b, m.c, m.d, m.e, m.f);
    g.globalAlpha = Number(el.closest("g[opacity]")?.getAttribute("opacity") ?? 1) * (el.classList.contains("mark") ? Number(css.opacity) : 1);
    g.fillStyle = css.fill;
    g.strokeStyle = css.stroke;
    g.lineWidth = parseFloat(css.strokeWidth);
    g.lineCap = "round";
    const n = (name: string) => Number(el.getAttribute(name) ?? 0);
    if (el instanceof SVGTextElement) {
      font(css);
      g.textAlign = css.textAnchor === "middle" ? "center" : css.textAnchor === "end" ? "right" : "left";
      if (css.stroke !== "none") g.strokeText(el.textContent!, n("x"), n("y"));
      g.fillText(el.textContent!, n("x"), n("y"));
      g.textAlign = "left";
    } else {
      const p = new Path2D(el instanceof SVGPathElement ? el.getAttribute("d")! : undefined);
      if (el instanceof SVGCircleElement) p.arc(n("cx"), n("cy"), n("r"), 0, Math.PI * 2);
      if (el instanceof SVGRectElement) p.rect(n("x"), n("y"), n("width"), n("height"));
      if (css.fill !== "none") g.fill(p);
      if (css.stroke !== "none") g.stroke(p);
    }
    g.globalAlpha = 1;
  });
  g.setTransform(1, 0, 0, 1, 0, 0);
}
