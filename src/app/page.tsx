import { About } from "./components/About";
import { Certificates } from "./components/Certificates";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Languages } from "./components/Languages";
import { Leadership } from "./components/Leadership";
import { MotionProvider } from "./components/MotionProvider";
import { Navigation } from "./components/Navigation";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="bg-[#0a0a0f] text-white overflow-x-hidden">
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-1/4 w-48 h-48 md:w-96 md:h-96 bg-cyan-500/10 rounded-full blur-2xl md:blur-[120px]" />
          <div className="absolute bottom-1/4 left-1/4 w-48 h-48 md:w-96 md:h-96 bg-purple-500/10 rounded-full blur-2xl md:blur-[120px]" />
        </div>

        <Navigation />

        <main className="relative">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Projects />
          <Skills />
          <Leadership />
          <Certificates />
          <Languages />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionProvider>
  );
}
