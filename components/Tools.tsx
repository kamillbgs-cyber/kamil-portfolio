"use client";

import { motion } from "framer-motion";
import { Terminal, Shield, Zap, Database, Cloud, Activity } from "lucide-react";

const tools = [
  { name: "Linux", icon: Terminal, code: "LNX-64" },
  { name: "Kali", icon: Shield, code: "KLI-OS" },
  { name: "Nmap", icon: Activity, code: "NMP-SCN" },
  { name: "Metasploit", icon: Zap, code: "MSF-EXP" },
  { name: "Docker", icon: Cloud, code: "DKR-CTR" },
  { name: "SQL", icon: Database, code: "SQL-DB" },
];

export default function Tools() {
  return (
    <section id="tools" className="relative py-32 px-6 md:px-24 w-full bg-black">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <span className="system-log text-cold-blue tracking-[0.4em]">Submodule: Tech Stack</span>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5 border border-white/5">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.8 }}
              className="group bg-black p-10 flex flex-col items-center justify-center gap-6 hover:bg-white/[0.01] transition-colors"
            >
              <div className="relative">
                <tool.icon size={28} className="text-white/20 group-hover:text-cold-blue transition-colors duration-500" />
                <div className="absolute inset-0 blur-lg bg-cold-blue/0 group-hover:bg-cold-blue/20 transition-all duration-500" />
              </div>
              <div className="text-center space-y-1">
                <p className="text-[10px] font-bold tracking-widest text-white/40 uppercase group-hover:text-white transition-colors">
                  {tool.name}
                </p>
                <p className="system-log text-[7px] opacity-20 group-hover:opacity-40 transition-opacity">
                  {tool.code}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
