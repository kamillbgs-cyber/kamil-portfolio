"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-6 md:px-24 w-full bg-[#02040a] overflow-hidden">
      {/* Section Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-accent-purple/20 bg-accent-purple/5 backdrop-blur-sm mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-purple/60" />
            <span className="font-mono text-[8px] text-accent-purple/80 tracking-[0.35em] uppercase">Signal Uplink / Transmission</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">Initiate Transmission</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="text-[14px] text-gray-500 leading-relaxed max-w-md"
            >
              Neural connection established. System available for uplink. Select a transmission channel to begin data exchange.
            </motion.p>

            <div className="space-y-4">
              {[
                { label: "Direct Sync", value: "kamil@example.com", icon: Mail, color: "text-accent-blue" },
                { label: "Neural Node", value: "linkedin.com/in/kamilashfaq", icon: Linkedin, color: "text-gray-400" },
                { label: "Data Repository", value: "github.com/kamilashfaq", icon: Github, color: "text-gray-400" }
              ].map((item, i) => (
                <motion.a
                  key={item.label}
                  href="#"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="group flex items-center gap-5 p-5 border border-white/10 bg-[#0a0a0a] rounded-xl hover:border-accent-blue/30 hover:bg-[#0a0a0a]/80 transition-all duration-300"
                >
                  <div className={`p-3 rounded-lg bg-white/5 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon size={18} className="opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[7px] text-gray-500 uppercase tracking-[0.2em]">{item.label}</p>
                    <p className="text-[11px] font-bold tracking-[0.1em] text-gray-400 group-hover:text-white transition-colors uppercase">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="pt-8 flex items-center gap-3 opacity-30">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse shadow-[0_0_6px_rgba(0,210,255,0.5)]" />
              <span className="font-mono text-[8px] tracking-[0.2em] uppercase">Neural Encryption Active</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <form className="space-y-8 p-10 border border-white/10 bg-[#0a0a0a] rounded-2xl relative overflow-hidden">
              <div className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="font-mono text-[7px] text-gray-500 uppercase tracking-[0.2em]">Origin_ID</label>
                    <input
                      type="text"
                      placeholder="IDENTIFY YOURSELF"
                      className="w-full bg-transparent border border-white/10 rounded-lg px-5 py-4 text-[10px] tracking-[0.15em] uppercase focus:outline-none focus:border-accent-blue/40 focus:shadow-[0_0_12px_rgba(0,210,255,0.1)] transition-all duration-300 placeholder:opacity-20 font-bold text-gray-300"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="font-mono text-[7px] text-gray-500 uppercase tracking-[0.2em]">Protocol</label>
                    <input
                      type="email"
                      placeholder="UPLINK_PROTOCOL"
                      className="w-full bg-transparent border border-white/10 rounded-lg px-5 py-4 text-[10px] tracking-[0.15em] uppercase focus:outline-none focus:border-accent-blue/40 focus:shadow-[0_0_12px_rgba(0,210,255,0.1)] transition-all duration-300 placeholder:opacity-20 font-bold text-gray-300"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="font-mono text-[7px] text-gray-500 uppercase tracking-[0.2em]">Data_Payload</label>
                  <textarea
                    rows={4}
                    placeholder="TRANSMIT DATA TO NEURAL CORE..."
                    className="w-full bg-transparent border border-white/10 rounded-lg px-5 py-4 text-[10px] tracking-[0.15em] uppercase focus:outline-none focus:border-accent-blue/40 focus:shadow-[0_0_12px_rgba(0,210,255,0.1)] transition-all duration-300 resize-none placeholder:opacity-20 font-bold text-gray-300"
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-5 bg-accent-blue/90 text-[#02040a] font-black text-[10px] tracking-[0.4em] uppercase rounded-lg flex items-center justify-center gap-3 hover:bg-accent-blue hover:shadow-[0_0_20px_rgba(0,210,255,0.3)] transition-all duration-300 relative z-10"
              >
                Send Signal <ArrowRight size={14} />
              </motion.button>
            </form>
          </motion.div>
        </div>

        <div className="mt-24 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-12">
          <div className="space-y-2 text-center md:text-left">
            <span className="font-mono text-[8px] block text-gray-500 tracking-[0.2em]">© 2026 KAMIL_ASHFAQ // NEURAL_INTERFACE</span>
            <span className="font-mono text-[7px] block opacity-40 tracking-[0.1em] uppercase">Built with experimental AI architecture</span>
          </div>
          <div className="flex gap-12">
            <div className="flex flex-col items-center">
              <span className="font-mono text-[7px] text-gray-500 uppercase">Version</span>
              <span className="font-mono text-[8px] text-accent-blue">4.0.2-BETA</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-mono text-[7px] text-gray-500 uppercase">Core</span>
              <span className="font-mono text-[8px] text-accent-purple">SYNAPSE-X</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
