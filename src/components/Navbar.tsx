import React from "react";
import { motion } from "motion/react";
import { profileData } from "../data";

export default function Navbar() {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Works", href: "#projects" },
    { label: "Technical", href: "#technicals" },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="bg-transparent backdrop-blur-md flex justify-between items-center w-full px-6 md:px-16 py-6 md:py-8 fixed top-0 z-50 border-b border-white/[0.03]"
    >
      <div className="flex items-center gap-3 select-none">
        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#00f2ff] to-[#7000ff] animate-pulse"></div>
        <span className="font-display text-xl md:text-2xl font-bold tracking-tighter uppercase text-white">
          Jaffer<span className="text-electric-lime">.ai</span>
        </span>
      </div>

      <div className="hidden md:flex gap-10 items-center">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleScroll(e, link.href)}
            className="font-mono text-xs uppercase text-muted-gray hover:text-electric-lime transition-all tracking-wider relative group"
          >
            {link.label}
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-electric-lime transition-all group-hover:w-full" />
          </a>
        ))}
      </div>

      <a
        href={`mailto:${profileData.email}`}
        className="relative bg-electric-lime text-ink-black font-mono text-xs px-6 py-3 font-bold uppercase transition-transform hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.15)] hover:shadow-[8px_8px_0px_0px_rgba(255,0,229,0.4)] transition-all duration-200"
      >
        Hire Visionary
      </a>
    </motion.nav>
  );
}
