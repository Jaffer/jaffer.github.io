import { motion } from "motion/react";
import { projects } from "../data";

export default function Projects() {
  const featuredProj = projects.find((p) => p.isFeatured);
  const secondaryProjs = projects.filter((p) => !p.isFeatured && p.id !== "proj-4" && p.id !== "proj-5");
  const suiteProjs = projects.filter((p) => p.id === "proj-4" || p.id === "proj-5");

  return (
    <section id="projects" className="py-24 sm:py-32 lg:py-40 px-6 md:px-16 max-w-7xl mx-auto z-10 relative">
      
      {/* Editorial Title */}
      <div className="flex flex-col lg:flex-row justify-between items-start mb-20 md:mb-32 gap-8">
        <div className="max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-7xl lg:text-9xl mb-8 leading-[0.8] tracking-tighter uppercase font-extrabold text-white"
          >
            SELECTED
            <br />
            WORKS
          </motion.h2>
          <p className="font-mono text-xs text-white/40 uppercase tracking-[0.3em]">
            Technical Architectures // Cases
          </p>
        </div>
        <div className="lg:mt-16 flex items-center gap-8 lg:rotate-90 origin-left select-none pointer-events-none">
          <span className="font-mono text-[10px] uppercase text-electric-lime tracking-widest">// Scroll to explore</span>
          <div className="w-32 h-[1px] bg-electric-lime"></div>
        </div>
      </div>

      {/* Flagship Featured Project */}
      {featuredProj && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-32 items-center">
          
          {/* Cover Media Frame */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 order-2 lg:order-1"
          >
            <div className="relative group overflow-hidden bg-surface-container-high aspect-[16/9] border border-white/10 rounded-none shadow-[10px_10px_0px_0px_rgba(255,255,255,0.03)] hover:shadow-[14px_14px_0px_0px_rgba(214,255,0,0.15)] transition-all duration-500">
              <img
                src={featuredProj.imageUrl}
                alt={featuredProj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500" />
              <div className="absolute top-6 left-6 bg-electric-lime text-ink-black px-4 py-1.5 font-mono text-[10px] font-extrabold uppercase tracking-widest shadow-lg">
                FLAGSHIP
              </div>
            </div>
          </motion.div>

          {/* Copy Description Area */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center"
          >
            <span className="font-mono text-xs text-cyber-pink tracking-widest uppercase mb-2 font-semibold">
              // Core Release
            </span>
            <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase mb-6 leading-tight font-extrabold text-white">
              {featuredProj.title}
            </h3>
            
            <p className="text-muted-gray text-base sm:text-lg mb-4 leading-relaxed">
              {featuredProj.description}
            </p>

            <p className="text-white/60 text-xs sm:text-sm font-mono leading-relaxed mb-8 bg-white/[0.02] border-l border-electric-lime/40 p-4">
              {featuredProj.longDescription}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {featuredProj.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 border border-white/10 font-mono text-[9px] uppercase text-white/50 tracking-wider bg-white/[0.01]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-6">
              {featuredProj.liveUrl && (
                <a
                  href={featuredProj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-electric-lime font-mono text-xs uppercase tracking-widest group border-b border-electric-lime/20 hover:border-electric-lime pb-1 transition-all duration-200"
                >
                  Launch App
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    arrow_outward
                  </span>
                </a>
              )}
              {featuredProj.githubUrl && (
                <a
                  href={featuredProj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/70 font-mono text-xs uppercase tracking-widest group border-b border-white/10 hover:border-white pb-1 transition-all duration-200"
                >
                  Source Code
                  <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                    code
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {/* Grid of secondary projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
        
        {secondaryProjs.map((proj, idx) => {
          return (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group ${idx === 1 ? "md:mt-16" : ""}`}
            >
              {/* Image Frame */}
              <div className="aspect-square bg-surface-container-high border border-white/10 mb-6 overflow-hidden relative rounded-none shadow-[6px_6px_0px_0px_rgba(255,255,255,0.02)] group-hover:shadow-[10px_10px_0px_0px_rgba(255,0,229,0.15)] transition-all duration-500">
                <img
                  src={proj.imageUrl}
                  alt={proj.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Copy */}
              <h4 className="font-display text-2xl uppercase mb-2 text-white font-bold group-hover:text-electric-lime transition-colors">
                {proj.title}
              </h4>
              <p className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-3">
                {proj.tagline}
              </p>
              <p className="text-muted-gray text-sm leading-relaxed mb-6">
                {proj.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {proj.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 border border-white/5 font-mono text-[8px] uppercase text-white/40 bg-white/[0.01]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}

        {/* Dynamic Automation Suite - High Contrast Glass Box */}
        {suiteProjs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:mt-32 h-full"
          >
            <div className="p-8 sm:p-10 glass-card h-full flex flex-col justify-between hover:border-electric-lime transition-all duration-500 rounded-none border border-white/5 relative shadow-[6px_6px_0px_0px_rgba(214,255,0,0.03)]">
              
              <div>
                <div className="flex justify-between items-center mb-8">
                  <h4 className="font-display text-2xl lg:text-3xl uppercase font-bold text-white tracking-tight leading-tight">
                    Automation
                    <br />
                    Suite
                  </h4>
                  <span className="material-symbols-outlined text-electric-lime text-base animate-pulse">
                    auto_awesome
                  </span>
                </div>

                <div className="space-y-6">
                  {suiteProjs.map((p, i) => (
                    <div key={p.id}>
                      {i > 0 && <div className="h-px bg-white/10 my-4" />}
                      <h5 className="text-electric-lime font-mono text-xs uppercase tracking-wider mb-2 font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-cyber-pink"></span>
                        {p.title}
                      </h5>
                      <p className="text-xs text-muted-gray leading-relaxed">
                        {p.description}
                      </p>
                      <span className="font-mono text-[8px] text-white/30 uppercase tracking-widest mt-1 block">
                        {p.tagline}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 flex justify-between items-center border-t border-white/5 pt-6">
                <span className="font-mono text-[9px] text-white/30 uppercase tracking-wider">
                  CRM INTEGRATIONS // AI STACK
                </span>
                <span className="material-symbols-outlined text-3xl text-white/5 select-none font-light">
                  developer_board
                </span>
              </div>

            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
