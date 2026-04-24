"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "Cybersecurity",
    module: "SEC-01",
    items: ["Penetration Testing", "Network Security", "Threat Intelligence", "Identity Management", "Incident Response"],
  },
  {
    category: "Cloud Computing",
    module: "CLD-01",
    items: ["AWS Infrastructure", "Azure Security", "Google Cloud", "Serverless Computing", "Container Security"],
  },
  {
    category: "AI / Automation",
    module: "AI-01",
    items: ["Machine Learning", "Python Automation", "Shell Scripting", "Anomaly Detection", "SecOps CI/CD"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 md:px-24 w-full bg-[#02040a] overflow-hidden">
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
            <span className="font-mono text-[8px] text-accent-purple/80 tracking-[0.35em] uppercase">Neural Synapses / Capability Matrix</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">Skill Synthesis</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="group relative p-8 border border-white/10 bg-[#0a0a0a] rounded-xl hover:border-accent-blue/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,210,255,0.06)] hover:-translate-y-1"
            >
              {/* Subtle top accent line */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="font-mono text-[7px] text-gray-500 uppercase tracking-wider">Sync_{skill.module}</span>
                    <h3 className="text-[13px] font-bold text-white tracking-[0.15em] uppercase">{skill.category}</h3>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-accent-blue/30 group-hover:bg-accent-blue/60 transition-colors" />
                </div>

                <div className="space-y-3">
                  {skill.items.map((item, i) => (
                    <div key={item} className="flex items-center gap-3 group/item">
                      <div className="w-1 h-1 rounded-full bg-white/10 group-hover/item:bg-accent-blue/60 transition-colors" />
                      <span className="text-[11px] text-gray-500 group-hover/item:text-gray-300 transition-colors uppercase tracking-wider font-medium leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
