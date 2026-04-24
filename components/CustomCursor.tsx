"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 400, damping: 30, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const ringX = useSpring(mouseX, { stiffness: 150, damping: 25, mass: 0.8 });
  const ringY = useSpring(mouseY, { stiffness: 150, damping: 25, mass: 0.8 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);
      
      document.documentElement.style.setProperty('--x', `${clientX}px`);
      document.documentElement.style.setProperty('--y', `${clientY}px`);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, .hover-target, .magnetic-button")) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Background radial glow - even more subtle */}
      <div className="fixed inset-0 pointer-events-none z-0 glow-cursor opacity-50" />

      {/* Cursor Trail / Glow */}
      <motion.div
        className="fixed top-0 left-0 w-48 h-48 bg-cold-blue/[0.03] rounded-full pointer-events-none z-[998] blur-3xl hidden md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Main Cursor Dot */}
      <motion.div
        className="fixed top-0 left-0 w-[2px] h-[2px] bg-white rounded-full pointer-events-none z-[999] hidden md:block mix-blend-difference"
        style={{ 
          x: cursorX, 
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Outer Cursor Ring */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 rounded-full border border-white/[0.05] pointer-events-none z-[999] hidden md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovering ? 1.2 : 1,
          borderColor: isHovering ? "rgba(165, 243, 252, 0.2)" : "rgba(255, 255, 255, 0.05)",
          backgroundColor: isHovering ? "rgba(165, 243, 252, 0.02)" : "transparent",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </>
  );
}
