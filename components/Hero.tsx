"use client";

import { motion } from "framer-motion";
import NeuralBackground from "./NeuralBackground";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#02040a]">
      <NeuralBackground />

      {/* Subtle Radial Glow Behind Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[800px] h-[600px] bg-gradient-to-b from-accent-blue/8 via-accent-purple/5 to-transparent rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.5, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-[9px] tracking-[0.6em] text-accent-blue uppercase mb-6"
          >
            Neural Interface v4.0.2
          </motion.p>

          <h1 className="text-8xl md:text-[11rem] font-black tracking-tighter leading-[0.75] mb-8 text-white text-shadow-[0_0_60px_rgba(0,210,255,0.15)]">
            <span className="text-neural">Kamil Ashfaq</span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 mt-16"
          >
            <div className="flex flex-col items-center">
              <span className="font-mono text-[8px] opacity-30 uppercase tracking-[0.3em] mb-2">Sync Status</span>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-accent-blue shadow-[0_0_8px_rgba(0,210,255,0.6)] animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.25em] text-white/90 uppercase">Synchronized</span>
              </div>
            </div>

            <div className="w-px h-12 bg-white/10 hidden md:block" />

            <div className="flex flex-col items-center">
              <span className="font-mono text-[8px] opacity-30 uppercase tracking-[0.3em] mb-2">Core Purpose</span>
              <span className="text-[11px] font-bold tracking-[0.25em] text-white/90 uppercase">Securing Digital Neurons</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-12 flex flex-col items-center gap-4"
      >
        <span className="font-mono text-[7px] uppercase tracking-[0.5em] text-white/30">Explore Synapses</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-accent-blue/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
