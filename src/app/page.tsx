import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { ChevronUp } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#030712] overflow-x-hidden text-zinc-100 flex flex-col w-full">
      {/* Absolute Ambient Background Overlays */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0 opacity-20"></div>

      {/* Global Glowing Points */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-electric-blue/10 blur-[180px] pointer-events-none z-0 animate-pulse-glow"></div>
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] rounded-full bg-neon-cyan/5 blur-[200px] pointer-events-none z-0 animate-pulse-glow" style={{ animationDelay: "2s" }}></div>
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-electric-blue/5 blur-[180px] pointer-events-none z-0 animate-pulse-glow" style={{ animationDelay: "4s" }}></div>

      {/* Header / Navigation */}
      <Navbar />

      {/* Page Sections */}
      <main className="flex-1 w-full relative z-10">
        {/* Hero Banner Section */}
        <Hero />

        {/* Tech Stack Grid Section */}
        <TechStack />

        {/* Bento Grid Case Studies / Projects */}
        <Projects />

        {/* Contact Form Section */}
        <Contact />
      </main>

      {/* Premium Footer */}
      <footer className="relative z-10 bg-slate-950/80 border-t border-white/5 py-12 text-center overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern pointer-events-none opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          
          {/* Footer Logo */}
          <div className="flex items-center space-x-2 text-sm font-bold tracking-wider">
            <span className="text-white font-sans">RIAN</span>
            <span className="text-zinc-500 font-sans">UMAR</span>
          </div>

          {/* Copy info */}
          <p className="text-xs text-zinc-500 font-medium">
            &copy; {new Date().getFullYear()} Rian. Designed with Premium Futuristic Dark Mode aesthetics. All Rights Reserved.
          </p>

          {/* Action: Scroll back to top */}
          <a
            href="#"
            className="p-2.5 rounded-full border border-white/5 bg-white/5 hover:border-neon-cyan/30 text-zinc-400 hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(0,210,255,0.05)] hover:shadow-[0_0_15px_rgba(0,210,255,0.2)]"
            title="Back to Top"
          >
            <ChevronUp className="h-4 w-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}
