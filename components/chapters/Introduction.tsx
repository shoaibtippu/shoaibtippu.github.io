import Contents from "@/components/book/Contents";
import Opener from "@/components/book/Opener";
import { Page } from "@/components/book/Spread";
import { profile } from "@/lib/cv";

export default function Introduction() {
  return (
    <>
      <section aria-label="Introduction" className="on-desk relative text-paper">
        <span id="introduction" className="absolute -top-20" />
        <div className="mx-auto grid min-h-[100svh] w-[min(1240px,100vw-40px)] items-center gap-12 pb-12 pt-24 md:w-[min(1240px,100vw-110px)] md:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="display text-[clamp(2.7rem,1.5rem+4vw,5rem)]">Every great solution starts with a question.</h1>
            <p className="measure mt-6">
              I’m {profile.name}, a {profile.headline}. I build enterprise applications with .NET and Azure, and add AI features that make them more useful.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href="#contents" className="stamp hover:bg-paper hover:text-ink">Open my story</a>
              <a href="#projects" className="flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:decoration-2">Explore my work</a>
            </div>
          </div>
          <div data-cover aria-hidden className="mx-auto aspect-[1/1.36] w-[min(66vw,250px)] md:w-[min(100%,380px)]">
            <div className="flat-cover">
              <span className="flex flex-col items-start font-serif text-[clamp(2.1rem,1.2rem+2.4vw,3.3rem)] leading-[1.05]"><span>Muhammad</span><span>Shoaib</span><span>Tippu</span></span>
              <span className="flex items-start"><span className="italic">The Engineering Journey</span></span>
            </div>
          </div>
        </div>
      </section>
      {/* The cover opens onto the title page and the contents. */}
      <section aria-label="Contents" data-opener="first" className="relative">
        <span id="contents" className="anchor" />
        <div className="opener-pin">
          <div className="book">
            <div className="pages">
              <Page side="right" chapter="Contents" n="iii" over={
                <div className="leaf" aria-hidden>
                  <span className="font-serif text-[2.6rem] leading-tight lg:text-[3.4rem]">{profile.name}</span>
                  <span className="mt-4 text-xl italic">{profile.headline}</span>
                  <span className="mt-1 italic text-soft">{profile.location}</span>
                </div>
              }>
                <h2 className="display text-[2.3rem] lg:text-[3rem]">Contents</h2>
                <Contents />
              </Page>
              <Page side="left" chapter="Contents" n="ii">
                <div className="pt-10 lg:pt-36">
                  <p className="display text-[2.6rem]">The Engineering Journey</p>
                  <p className="mt-4 italic text-soft">of {profile.name}</p>
                </div>
              </Page>
            </div>
          </div>
        </div>
        <div className="turn-room short" aria-hidden />
      </section>
      <Opener id="opening" number="1" name="The introduction" title="From curiosity to code. From ideas to engineering. From problems to experiences." n={2} facing={
        <ul className="max-w-[26rem] text-lg lg:pt-36">
          {profile.areas.map((area) => <li key={area} className="py-1 first:font-semibold">{area}</li>)}
        </ul>
      } />
    </>
  );
}
