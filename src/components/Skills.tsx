import { motion } from "motion/react";
import { skillGroups, education } from "../data";

export default function Skills() {
  return (
    <section id="technicals" className="py-24 sm:py-32 bg-ink-black relative z-10 overflow-hidden border-t border-white/[0.03]">
      {/* Visual background noise indicator */}
      <div className="absolute left-1/4 top-1/2 w-96 h-96 bg-cyber-pink/[0.02] rounded-full filter blur-3xl pointer-events-none" />

      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left sticky introduction column */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-mono text-xs text-cyber-pink tracking-widest uppercase mb-4 block">
                // System Capabilities
              </span>
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter uppercase mb-8 text-white">
                TECHNICAL
                <br />
                <span className="text-electric-lime">ARSENAL</span>
              </h2>
              <p className="font-mono text-xs text-muted-gray uppercase max-w-[280px] leading-loose tracking-wider mb-10">
                A highly-curated stack of libraries, languages, and frameworks used to engineer cognitive models & full-stack software.
              </p>
            </motion.div>

            {/* Academic Foundation Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-6 border-l-2 border-cyber-pink text-left bg-white/[0.01]"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">
                  Academic Foundation
                </span>
                <span className="material-symbols-outlined text-cyber-pink text-sm">school</span>
              </div>
              <h4 className="font-sans text-white font-bold text-sm leading-snug mb-1">
                {education.degree}
              </h4>
              <p className="text-xs text-muted-gray font-mono mb-2">
                {education.institution}
              </p>
              <div className="flex justify-between items-center text-[10px] font-mono text-white/30 uppercase mt-4">
                <span>{education.duration}</span>
                <span>{education.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right side skills matrix columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
            {skillGroups.map((group, groupIdx) => {
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: groupIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <h3 className="font-mono text-xs text-electric-lime uppercase tracking-[0.25em] pb-3 border-b border-white/10 font-bold flex justify-between items-center">
                    <span>{group.category}</span>
                    <span className="text-[10px] text-white/20">0{groupIdx + 1}</span>
                  </h3>
                  
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      return (
                        <motion.span
                          key={skill}
                          whileHover={{ scale: 1.05, y: -2 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className="px-4 py-2.5 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-electric-lime text-[10px] sm:text-xs font-mono text-white/80 hover:text-white transition-colors duration-200 cursor-default select-none shadow-[2px_2px_0px_0px_rgba(255,255,255,0.01)]"
                        >
                          {skill}
                        </motion.span>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
