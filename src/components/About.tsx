import { motion } from "motion/react";
import { profileData } from "../data";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 lg:py-40 px-6 md:px-16 max-w-7xl mx-auto relative z-10 overflow-hidden">
      {/* Decorative large background text */}
      <div className="absolute right-10 top-1/4 select-none pointer-events-none opacity-[0.015] font-display text-[220px] lg:text-[320px] font-black text-white leading-none">
        01
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Spacing or Margin Label */}
        <div className="lg:col-span-1 hidden lg:block text-left">
          <span className="font-mono text-xs text-white/20 uppercase tracking-[0.2em] vertical-text">
            // Genesis Overview
          </span>
        </div>

        {/* Core Narrative */}
        <div className="lg:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl mb-12 leading-[0.85] tracking-tighter uppercase"
          >
            DECODING
            <br />
            THE
            <br />
            <span className="text-electric-lime underline decoration-cyber-pink/40 decoration-wavy decoration-1 underline-offset-8">
              COMPLEX
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="font-sans text-lg sm:text-xl text-muted-gray leading-relaxed mb-10">
              I bridge the gap between raw data and intelligent systems. As a{" "}
              <strong className="text-white font-bold">Data Scientist & AI Developer</strong>, I build
              high-performance pipelines, intelligent systems, and agentic workflows that turn complex
              datasets into actionable enterprise assets.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/10 pt-10 mt-10">
              <div>
                <span className="block font-mono text-[10px] text-electric-lime uppercase mb-2 tracking-widest">
                  Base Operations
                </span>
                <p className="text-lg font-bold text-white tracking-wide">{profileData.location}</p>
              </div>
              <div>
                <span className="block font-mono text-[10px] text-electric-lime uppercase mb-2 tracking-widest">
                  Core Focus
                </span>
                <p className="text-lg font-bold text-white tracking-wide">
                  Agentic AI & Full Stack ML
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right side philosophy panel */}
        <div className="lg:col-span-4 lg:mt-24">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card p-8 md:p-10 relative overflow-hidden rounded-none border border-white/5"
          >
            {/* Visual glow element */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-electric-lime/5 rounded-full -mr-12 -mt-12 blur-3xl pointer-events-none"></div>

            <div className="flex justify-between items-center mb-8">
              <span className="font-mono text-xs uppercase tracking-widest text-white/50">// Philosophy</span>
              <span className="material-symbols-outlined text-electric-lime text-base">psychology</span>
            </div>

            <p className="font-sans text-muted-gray italic leading-relaxed text-base sm:text-lg mb-8">
              "The goal isn't just to build predictive models, but to engineer cognitive environments
              where data can breathe, react, and automate real workflows in real time."
            </p>

            {/* Custom geometric pager decoration */}
            <div className="flex gap-2 items-center">
              <span className="w-8 h-[2px] bg-electric-lime inline-block"></span>
              <span className="w-1.5 h-[2px] bg-white/20 inline-block"></span>
              <span className="w-1.5 h-[2px] bg-white/20 inline-block"></span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
