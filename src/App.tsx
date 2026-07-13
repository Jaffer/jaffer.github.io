import ShaderBackground from "./components/ShaderBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-ink-black text-white selection:bg-electric-lime selection:text-ink-black overflow-x-hidden font-sans min-h-screen relative antialiased">
      {/* Global Grain/Film Overlay */}
      <div className="grain-overlay pointer-events-none" />

      {/* Global Interactive Ambient Shader Background */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-[0.35]">
        <ShaderBackground />
      </div>

      {/* Main Structural Contents */}
      <div className="relative z-10 w-full">
        {/* Navigation Layer */}
        <Navbar />

        {/* Content Sections */}
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />

        {/* Global Footer */}
        <Footer />
      </div>
    </div>
  );
}
