"use client";

import { useEffect, useRef, useState } from "react";
import Contents, { anchorOf } from "@/components/book/Contents";
import { chapters, profile } from "@/lib/cv";


/** Always says which chapter this is. The ribbon shows how far along the book is, and opens the contents. */
export default function Header() {
  const [now, setNow] = useState(-1);
  const [area, setArea] = useState(0);
  const ribbon = useRef<HTMLSpanElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = -1;
      chapters.forEach((c, i) => {
        const el = document.getElementById(anchorOf(c.id))?.parentElement;
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) current = i;
      });
      setNow(current);
      const end = document.documentElement.scrollHeight - innerHeight;
      if (ribbon.current) ribbon.current.style.height = `${2.2 + (end > 0 ? scrollY / end : 0) * Math.max(8, innerHeight / 16 - 9)}rem`;
    };
    const ask = () => (frame ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !document.hidden && setArea((a) => (a + 1) % profile.areas.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const open = () => dialog.current?.showModal();
  const close = () => dialog.current?.close();
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:p-3">Skip to the story</a>
      <header className="on-desk fixed inset-x-0 top-0 z-40 bg-night text-paper">
        <div className="mx-auto flex h-14 w-[min(1280px,100vw-28px)] items-center justify-between gap-6 text-[16px] md:w-[min(1280px,100vw-72px)] lg:pr-10">
          <a href="#introduction" className="flex min-h-11 items-center font-serif text-[1.45rem]">{profile.shortName}</a>
          <p aria-hidden className="hidden flex-1 italic text-[#b9b09d] lg:block">{profile.areas[area]}</p>
          <nav aria-label="Main" className="flex items-center gap-5 md:gap-7">
            <span className="hidden italic text-[#b9b09d] md:block">{now < 0 ? "" : `Chapter ${now + 1} of ${chapters.length}, ${chapters[now].label}`}</span>
            <a href={profile.cv} download={profile.cvName} className="flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2">Resume</a>
            <button type="button" onClick={open} className="flex min-h-11 cursor-pointer items-center underline decoration-1 underline-offset-4 hover:decoration-2">Contents</button>
          </nav>
        </div>
      </header>
      <button type="button" onClick={open} tabIndex={-1} aria-hidden className="fixed right-[max(14px,calc(50vw-660px))] top-14 z-[35] hidden w-[18px] cursor-pointer lg:block">
        <span ref={ribbon} className="block w-full bg-ox [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-9px),0_100%)]" style={{ height: "2.2rem" }} />
      </button>
      <dialog ref={dialog} aria-label="Contents" className="toc" onClick={(e) => e.target === dialog.current && close()}>
        <div className="flex items-baseline justify-between">
          <h2 className="display text-4xl">Contents</h2>
          <button type="button" onClick={close} className="link min-h-11">Close</button>
        </div>
        <Contents now={now} onPick={close} />
      </dialog>
    </>
  );
}
