"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Archive", href: "#about" },
  { name: "Synapse", href: "#skills" },
  { name: "Deploy", href: "#projects" },
  { name: "Uplink", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-[70] transition-all duration-500 ${
        isScrolled ? "py-4 bg-[#02040a]/80 backdrop-blur-xl border-b border-white/5" : "py-10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-12 flex items-center justify-between">
        <motion.a
          href="#"
          className="text-lg font-bold tracking-[0.4em] flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-2 h-2 bg-accent-blue group-hover:bg-accent-purple transition-colors shadow-[0_0_10px_rgba(0,210,255,0.5)]" />
          NEURAL<span className="opacity-20">.SYS</span>
        </motion.a>

        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-mono text-[9px] text-white/40 hover:text-accent-blue transition-all duration-300 relative group uppercase tracking-widest"
            >
              {item.name}
              <span className="absolute -bottom-2 left-0 w-0 h-px bg-gradient-to-r from-accent-blue to-accent-purple transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse shadow-[0_0_5px_rgba(0,210,255,0.5)]" />
          <span className="font-mono text-[8px] tracking-[0.3em] opacity-40 uppercase">Sync_Active</span>
        </div>
      </div>
    </motion.nav>
  );
}
