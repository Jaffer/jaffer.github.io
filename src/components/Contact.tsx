import { motion } from "motion/react";
import { profileData } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="py-32 sm:py-48 lg:py-64 relative z-10 flex items-center justify-center overflow-hidden border-t border-white/[0.03]">
      {/* Absolute glow balls in the background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-lime/[0.02] rounded-full filter blur-3xl pointer-events-none" />

      <div className="text-center px-6 max-w-5xl mx-auto relative z-10 flex flex-col items-center">
        
        {/* Top Tagline */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[10px] sm:text-xs text-electric-lime uppercase tracking-[0.4em] mb-10 md:mb-12 block"
        >
          // AVAILABLE FOR GLOBAL COLLABORATIONS
        </motion.span>

        {/* Big Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[140px] xl:text-[160px] tracking-tighter uppercase leading-[0.8] mb-16 md:mb-20 font-extrabold text-white"
        >
          LET'S
          <br />
          CONNECT
        </motion.h2>

        {/* Interactive primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full"
        >
          {/* Primary Mailto Shift-Button */}
          <a
            href={`mailto:${profileData.email}`}
            className="w-full sm:w-auto bg-electric-lime text-ink-black font-mono text-sm sm:text-base px-12 sm:px-16 py-6 font-bold uppercase transition-transform hover:-translate-x-1.5 hover:-translate-y-1.5 active:translate-x-0 active:translate-y-0 shadow-[6px_6px_0px_0px_rgba(255,255,255,0.15)] hover:shadow-[10px_10px_0px_0px_rgba(255,0,229,0.3)] transition-all duration-200 text-center"
          >
            Initialize Project
          </a>

          {/* Secondary LinkedIn Border Button */}
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-white font-mono text-xs sm:text-sm uppercase tracking-wider hover:text-electric-lime transition-colors border border-white/20 hover:border-electric-lime/50 px-12 sm:px-16 py-6 text-center bg-white/[0.01]"
          >
            LinkedIn Profile
          </a>
        </motion.div>

        {/* Supplementary GitHub or Quick Coordinates */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-16 flex items-center gap-2 text-xs font-mono text-white/30"
        >
          <span className="material-symbols-outlined text-xs">alternate_email</span>
          <span>{profileData.email}</span>
          <span className="text-white/10 mx-2">|</span>
          <span className="material-symbols-outlined text-xs">location_on</span>
          <span>{profileData.location}</span>
        </motion.div>

      </div>
    </section>
  );
}
