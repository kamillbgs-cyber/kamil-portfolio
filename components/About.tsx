"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 md:px-24 py-28 bg-[#02040a]">
      {/* Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-4xl w-full relative z-10 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-accent-blue/20 bg-accent-blue/5 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-blue/60" />
            <span className="font-mono text-[8px] text-accent-blue/80 tracking-[0.35em] uppercase">Neural Profile / Archive_01</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="relative p-10 md:p-12 border border-white/10 bg-[#0a0a0a] rounded-2xl overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-blue/30 to-transparent" />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-4xl font-light text-gray-300 leading-relaxed tracking-tight relative z-10"
          >
            Kamil Ashfaq is an <span className="text-white font-medium italic holographic">Intelligent Systems Architect</span>. He navigates the intersection of <span className="text-accent-blue font-medium">Cybersecurity Architecture</span> and <span className="text-accent-purple font-medium">AI-Driven Automation</span>, engineering digital resilience for the future.
          </motion.p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { label: "Operational Sector", value: "CYBERSECURITY RESEARCH", module: "MOD_SEC" },
            { label: "Neural Affinity", value: "CLOUD ARCHITECTURE", module: "MOD_CLD" }
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-6 group"
            >
              <div className="h-px w-10 bg-accent-blue/20 group-hover:bg-accent-blue/40 transition-colors" />
              <div className="space-y-1">
                <p className="font-mono text-[8px] text-gray-500 uppercase tracking-[0.2em]">{item.label}</p>
                <p className="text-[11px] font-bold tracking-[0.15em] text-gray-300 group-hover:text-white transition-colors">{item.value}</p>
                <span className="font-mono text-[7px] text-accent-blue/40 uppercase tracking-tighter">{item.module}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ambient Depth */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-accent-blue/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent-purple/10 rounded-full blur-[100px]" />
      </div>
    </section>
  );
}
