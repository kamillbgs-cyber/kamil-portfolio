"use client";

import { motion } from "framer-motion";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Contact from "../components/Contact";
import CustomCursor from "../components/CustomCursor";
import Navbar from "../components/Navbar";
import NodeNavigation from "../components/NodeNavigation";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#02040a] overflow-hidden">
      <CustomCursor />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <NodeNavigation />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>

      {/* Persistent System Elements */}
      <div className="fixed top-0 left-0 w-full h-px bg-white/5 z-[60]" />
      <div className="fixed bottom-0 left-0 w-full h-px bg-white/5 z-[60]" />
      <div className="fixed top-0 left-0 w-px h-full bg-white/5 z-[60]" />
      <div className="fixed top-0 right-0 w-px h-full bg-white/5 z-[60]" />
    </main>
  );
}
