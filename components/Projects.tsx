"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "SecureCloud Architecture",
    description: "Deployment of zero-trust multi-cloud infrastructure using automated policy enforcement and IAM controls.",
    tech: ["AWS", "Terraform", "SecurityHub"],
    status: "DEPLOYED",
  },
  {
    title: "Neural Threat Analysis",
    description: "An AI-powered system for real-time traffic analysis and intrusion detection using machine learning models.",
    tech: ["Python", "TensorFlow", "Suricata"],
    status: "OPERATIONAL",
  },
  {
    title: "Automated Audit Systems",
    description: "Custom built scanner for enterprise network audits with automated reporting and remediation.",
    tech: ["Go", "Docker", "PostgreSQL"],
    status: "ACTIVE",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6 md:px-24 w-full bg-[#02040a] overflow-hidden">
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
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-accent-blue/20 bg-accent-blue/5 backdrop-blur-sm mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-blue/60" />
            <span className="font-mono text-[8px] text-accent-blue/80 tracking-[0.35em] uppercase">System Deployments / Modules</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">Holographic Inventory</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectModule key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectModule({ project, index }: { project: any; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative p-8 border border-white/10 bg-[#0a0a0a] rounded-xl hover:border-cyan-400/30 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,210,255,0.08)]"
    >
      {/* Inner Glow Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative z-10 space-y-5" style={{ transform: "translateZ(20px)" }}>
        <div className="flex justify-between items-center">
          <div className="px-3 py-2 bg-accent-blue/10 rounded-lg border border-accent-blue/10">
            <span className="font-mono text-[10px] text-accent-blue/80">M_{index.toString().padStart(2, '0')}</span>
          </div>
          <span className="text-[9px] font-bold text-gray-500 tracking-[0.2em] uppercase">{project.status}</span>
        </div>

        <h3 className="text-[15px] font-bold text-white tracking-[0.1em] uppercase leading-tight group-hover:text-accent-blue/90 transition-colors">
          {project.title}
        </h3>

        <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.tech.map((t: string) => (
            <span key={t} className="text-[8px] font-mono text-gray-500 border border-white/10 px-2 py-1 rounded bg-white/5 uppercase tracking-wider">
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <div className="flex gap-3">
            <Github size={14} className="text-gray-500 hover:text-white transition-colors" />
            <ExternalLink size={14} className="text-gray-500 hover:text-white transition-colors" />
          </div>
          <span className="font-mono text-[7px] text-gray-500 uppercase tracking-wider">View Details</span>
        </div>
      </div>
    </motion.div>
  );
}
