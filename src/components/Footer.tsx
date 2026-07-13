import { profileData } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink-black py-12 md:py-20 border-t border-white/[0.03] relative z-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Brand */}
        <div className="flex items-center gap-3 select-none">
          <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#00f2ff] to-[#7000ff] animate-pulse"></div>
          <span className="font-display text-xl md:text-2xl font-bold tracking-tighter uppercase text-white">
            Jaffer<span className="text-electric-lime">.ai</span>
          </span>
        </div>

        {/* Quick Links */}
        <div className="flex gap-8 md:gap-12 font-mono text-[10px] uppercase tracking-widest text-white/40">
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-electric-lime transition-colors"
          >
            GitHub
          </a>
          <a
            href={profileData.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-electric-lime transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="hover:text-electric-lime transition-colors"
          >
            Email
          </a>
        </div>

        {/* Credits metadata */}
        <div className="text-center md:text-right">
          <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">
            © {currentYear} — Built for the Avant-Garde
          </p>
          <p className="font-mono text-[9px] uppercase tracking-wider text-electric-lime/40 mt-1">
            Design System: Sophisticated Dark
          </p>
        </div>

      </div>

      {/* Aesthetic Meta Sub-Bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] font-mono">
        <div className="flex gap-6 text-white/30 uppercase tracking-widest">
          <span>IP: 192.168.1.101</span>
          <span>SYS: LINUX_UBUNTU</span>
          <span>LOC: HYD_IN</span>
        </div>
        <div className="text-electric-lime uppercase animate-pulse font-bold tracking-widest">
          System Ready // Signal Detected
        </div>
      </div>
    </footer>
  );
}
