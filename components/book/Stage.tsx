"use client";

import { useEffect, useRef } from "react";
import type { Engine } from "./engine";

const setWorld = (s: "on" | "flat") => (document.documentElement.dataset.world = s);

/**
 * The only 3D on the site: the book's cover, its turning pages and the last letter.
 * Everything else is ordinary page. Without WebGL, or with reduced motion, the book simply lies open.
 */
export default function Stage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let engine: Engine | undefined;
    let cancelled = false;
    async function start() {
      if (reduced.matches) return void setWorld("flat");
      try {
        const [{ createEngine }] = await Promise.all([import("./engine"), document.fonts.ready]);
        if (cancelled || !canvas.current) return;
        engine = createEngine(canvas.current);
        setWorld("on");
        engine.update();
        if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ behavior: "instant" });
      } catch (error) {
        console.warn("Page turns are off, because WebGL could not start.", error);
        setWorld("flat");
      }
    }
    void start();
    const onChange = () => location.reload();
    reduced.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      reduced.removeEventListener("change", onChange);
      engine?.dispose();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden className="stage" />;
}
