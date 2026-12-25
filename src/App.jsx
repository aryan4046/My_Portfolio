import { MotionConfig } from "framer-motion";
import MotionChrome from "./components/editorial/MotionChrome";
import Navbar from "./components/editorial/Navbar";
import Hero from "./components/editorial/Hero";
import ProofStrip from "./components/editorial/ProofStrip";
import Projects from "./components/editorial/Projects";
import Statement from "./components/editorial/Statement";
import Skills from "./components/editorial/Skills";
import About from "./components/editorial/About";
import Contact from "./components/editorial/Contact";
import Footer from "./components/editorial/Footer";

const App = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-bg text-cream overflow-x-clip">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-bg"
        >
          Skip to content
        </a>

        <MotionChrome />
        <Navbar />

        <main className="relative z-10">
          <Hero />
          <ProofStrip />
          <Projects />
          <Statement />
          <Skills />
          <About />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
