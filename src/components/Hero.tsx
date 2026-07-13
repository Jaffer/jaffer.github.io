import React from "react";
import { motion } from "motion/react";
import ThreeNucleus from "./ThreeNucleus";
import { profileData } from "../data";

export default function Hero() {
  const handleScrollToWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="relative min-h-screen w-full flex items-center justify-center overflow-hidden z-10 pt-24 pb-12">
      {/* Three.js Nucleus Container */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <ThreeNucleus />
      </div>

      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto flex flex-col justify-center items-center h-full">
        {/* Animated Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[120px] xl:text-[140px] leading-[0.9] text-white tracking-tighter uppercase mb-6 font-extrabold select-none"
        >
          MOHAMMAD JAFFER
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-electric-lime">
            VASIM BAIG
          </span>
        </motion.h1>

        {/* Animated Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] md:tracking-[0.4em] text-electric-lime max-w-3xl mb-12"
        >
          {profileData.tagline}
        </motion.p>

        {/* Info widgets and Action CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row gap-6 justify-center items-center w-full"
        >
          <div className="glass-card px-6 py-4 border-l-2 border-electric-lime text-left min-w-[280px]">
            <p className="font-mono text-[10px] uppercase text-white/40 mb-1 tracking-wider">Status</p>
            <p className="text-white font-bold text-sm tracking-wide">
              Computer Science Graduate (B.Tech, 2025)
            </p>
            <p className="font-mono text-[9px] text-muted-gray mt-1 uppercase">
              Priyadarshini Institute of Tech
            </p>
          </div>

          <div className="h-px w-8 bg-white/10 hidden md:block"></div>

          <div className="flex gap-4">
            <a
              href="#projects"
              onClick={handleScrollToWorks}
              className="bg-white text-ink-black font-mono text-xs px-8 py-4 font-bold uppercase transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 shadow-[4px_4px_0px_0px_rgba(212,255,0,0.8)]"
            >
              View Works
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-white/20 text-white font-mono text-xs px-8 py-4 uppercase transition-colors hover:border-electric-lime tracking-wider"
            >
              Overview
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating Vertical Margins Label */}
      <div className="absolute bottom-12 left-8 md:left-16 hidden lg:flex flex-col gap-4 items-center">
        <span className="font-mono text-[10px] text-white/30 uppercase vertical-text rotate-180 tracking-[0.3em] select-none">
          Digital Architect
        </span>
        <div className="w-[1px] h-24 bg-gradient-to-b from-electric-lime to-transparent"></div>
      </div>

      <div className="absolute bottom-12 right-8 md:right-16 hidden lg:flex flex-col gap-4 items-center">
        <span className="font-mono text-[10px] text-white/30 uppercase vertical-text tracking-[0.3em] select-none">
          HYDERABAD · IN
        </span>
        <div className="w-[1px] h-24 bg-gradient-to-b from-cyber-pink to-transparent"></div>
      </div>
    </header>
  );
}
