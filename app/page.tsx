import Header from "@/components/Header";
import About from "@/components/chapters/About";
import Contact from "@/components/chapters/Contact";
import Education from "@/components/chapters/Education";
import Experience from "@/components/chapters/Experience";
import Interlude from "@/components/chapters/Interlude";
import Introduction from "@/components/chapters/Introduction";
import Process from "@/components/chapters/Process";
import Projects from "@/components/chapters/Projects";
import Skills from "@/components/chapters/Skills";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Introduction />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Process />
        <Education />
        <Interlude />
        <Contact />
      </main>
    </>
  );
}
