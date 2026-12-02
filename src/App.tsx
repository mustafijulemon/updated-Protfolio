import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import TvDebate from "./components/TvDebate";
import Workshops from "./components/Workshops";
import PressCoverage from "./components/PressCoverage";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { siteConfig } from "./data/siteConfig";

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    document.title = `${siteConfig.name} — ${siteConfig.role}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", siteConfig.tagline);
  }, []);

  return (
    <div className="relative min-h-screen bg-surface text-ink">
      {/* scroll progress bar */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-500 via-accent-400 to-pink-400"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <About />
        <Hero />
        <Projects />
        <Achievements />
        <Experience />
        <Skills />
        <TvDebate />
        <Workshops />
        <PressCoverage />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
