"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const nodes = [
  { id: "about", label: "Neural Profile", x: "20%", y: "30%", size: 120 },
  { id: "skills", label: "Capability Matrix", x: "70%", y: "25%", size: 140 },
  { id: "projects", label: "System Deployments", x: "30%", y: "65%", size: 160 },
  { id: "contact", label: "Signal Uplink", x: "75%", y: "70%", size: 130 },
];

export default function NodeNavigation() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handleNodeClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black/40 pointer-events-none">
      <div className="absolute inset-0 pointer-events-auto">
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute"
            style={{ left: node.x, top: node.y }}
          >
            <motion.div
              onClick={() => handleNodeClick(node.id)}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              animate={{
                y: [0, -10, 0],
                x: [0, 5, 0],
                scale: hoveredNode === node.id ? 1.2 : 1,
              }}
              transition={{
                y: { duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" },
              }}
              className="floating-node group"
              style={{ width: node.size, height: node.size }}
            >
              <div className="absolute inset-0 rounded-full border border-accent-blue/20 group-hover:border-accent-blue/60 transition-colors" />
              <div className="absolute inset-2 rounded-full border border-accent-purple/10 group-hover:border-accent-purple/40 transition-colors animate-neural" />
              
              <div className="relative z-10 text-center p-4">
                <span className="font-mono text-[8px] text-accent-blue opacity-40 group-hover:opacity-100 transition-opacity block mb-1">
                  Node_{node.id.toUpperCase()}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-white uppercase leading-tight">
                  {node.label}
                </span>
              </div>

              {/* Connecting Lines (Simulated) */}
              <div className="absolute top-1/2 left-full w-32 h-px bg-gradient-to-r from-accent-blue/20 to-transparent origin-left rotate-45 pointer-events-none opacity-20" />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
