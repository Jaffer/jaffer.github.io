import { motion } from "motion/react";
import { experiences } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-zinc-950/40 relative z-10 border-y border-white/[0.03]">
      <div className="px-6 md:px-16 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tighter uppercase text-white">
              Trajectory
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-left md:text-right"
          >
            <span className="font-mono text-xs text-white/40 uppercase tracking-widest block">
              Professional Narrative // 2024 - PRESENT
            </span>
          </motion.div>
        </div>

        {/* Asymmetrical Grid of Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Experience Cards Area - Left Span (7 cols) */}
          <div className="lg:col-span-7 space-y-16">
            {experiences.map((exp, index) => {
              const isPresent = exp.duration.toLowerCase().includes("present");
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative"
                >
                  {/* Left decorative line */}
                  <div className="absolute -left-4 top-0 bottom-0 w-[1px] bg-white/10 group-hover:bg-electric-lime transition-all duration-300" />
                  
                  <div className="pl-6 sm:pl-8">
                    {/* Time Frame with active blinker if present */}
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-xs text-electric-lime tracking-wider uppercase font-medium">
                        {exp.duration}
                      </span>
                      {isPresent && (
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-lime opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-lime"></span>
                        </span>
                      )}
                    </div>

                    {/* Company Display (Extreme Large Text) */}
                    <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter uppercase mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-electric-lime transition-all duration-300">
                      {exp.company}
                    </h3>

                    {/* Role / Subtitle */}
                    <p className="font-mono text-xs text-white/50 tracking-widest uppercase mb-6 flex items-center gap-2">
                      <span className="inline-block w-1.5 h-1.5 bg-cyber-pink"></span>
                      {exp.role} · {exp.location}
                    </p>

                    {/* Description bullets */}
                    <ul className="space-y-4 max-w-2xl mb-8">
                      {exp.bulletPoints.map((bullet, idx) => (
                        <li key={idx} className="text-muted-gray text-sm sm:text-base leading-relaxed flex items-start gap-3">
                          <span className="mt-1.5 text-electric-lime font-mono text-xs select-none font-bold">/</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technical chips for this specific role */}
                    {exp.techStack && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-white/[0.03] border border-white/5 text-[10px] text-white/70 uppercase font-mono tracking-wider hover:border-electric-lime hover:text-white transition-all duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Spacer / Sticky Highlight Info (5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card p-8 md:p-10 border border-white/5 hover:border-cyber-pink/20 transition-all duration-500 rounded-none relative"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-cyber-pink/70" />
              <h4 className="font-display text-2xl uppercase font-bold text-white mb-6">
                Active Contribution
              </h4>
              <p className="text-muted-gray text-sm sm:text-base leading-relaxed mb-6">
                With over <strong className="text-white font-bold">80+ GitHub commits</strong> and a
                PR-based team workflow, I prioritize production-ready delivery. I employ modern tools
                like Cursor and AI-first engineering to accelerate iteration cycles while keeping the code
                robust and secure.
              </p>
              
              <div className="space-y-4 border-t border-white/10 pt-6">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-white/50 uppercase tracking-widest">Workflow Style:</span>
                  <span className="font-mono text-electric-lime uppercase">PR-Based & CI/CD</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-white/50 uppercase tracking-widest">Dev Environment:</span>
                  <span className="font-mono text-electric-lime uppercase">Ubuntu / Windows</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-white/50 uppercase tracking-widest">Core Philosophy:</span>
                  <span className="font-mono text-electric-lime uppercase">Fail-Fast & Clean Architecture</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
