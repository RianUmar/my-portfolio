"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center items-center pt-32 pb-20 overflow-hidden"
    >
      {/* Background Decorative Mesh & Glows */}
      <div className="absolute inset-0 bg-dot-pattern z-0 pointer-events-none opacity-40"></div>
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-electric-blue/15 rounded-full blur-[120px] z-0 pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-neon-cyan/10 rounded-full blur-[150px] z-0 pointer-events-none animate-pulse-glow" style={{ animationDelay: "2s" }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Left Column - Headline & Details */}
        <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">


          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
            Engineering{" "}
            <span className="font-serif italic font-normal text-white text-glow-blue">
              Intelligent
            </span>{" "}
            System from{" "}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal bg-gradient-to-r from-neon-cyan to-electric-blue bg-clip-text text-transparent">
                Code
              </span>
            </span>{" "}
            to Kinetic.
          </h1>

          {/* Sub-headline / Personalized Biography */}
          <p className="text-base sm:text-lg text-zinc-400 mb-8 leading-relaxed max-w-xl">
            I am <strong className="text-white font-semibold">Ardiansyah N. Umar</strong>, an Informatics Engineering student at{" "}
            <span className="text-neon-cyan hover:underline cursor-pointer">Tadulako University</span>. 
            I'm a passionate robotics, IoT, software development, and machine learning enthusiast designing intelligent physical systems.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-neon-cyan to-electric-blue text-slate-950 font-bold tracking-wide uppercase text-sm hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] transform hover:scale-[1.02] transition-all duration-300 gap-2 group"
            >
              My Projects
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/10 hover:border-neon-cyan/40 bg-white/5 hover:bg-slate-900/40 text-white font-bold tracking-wide uppercase text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,210,255,0.15)] gap-2"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Column - Dynamic Interactive Cyber Photo */}
        <div className="lg:col-span-5 flex justify-center items-center relative w-full pt-10 lg:pt-0">
          {/* Orbital Neon Rings (Dynamic Background) */}
          <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-neon-cyan/20 animate-slow-spin pointer-events-none"></div>
          <div className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full border border-double border-electric-blue/10 animate-slow-spin pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "35s" }}></div>

          {/* Circular Neon Radial Ambient Backdrop */}
          <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-br from-neon-cyan to-electric-blue opacity-15 blur-[60px] animate-pulse pointer-events-none"></div>

          {/* Interactive Dynamic Photo Container (No rigid tech-corners frame) */}
          <div className="relative group cursor-pointer">
            {/* Glowing Ring Border that expands and glows on hover */}
            <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-tr from-neon-cyan via-transparent to-electric-blue opacity-50 blur-[2px] group-hover:scale-105 group-hover:opacity-100 group-hover:blur-[8px] transition-all duration-700 ease-out"></div>

            {/* Outer border wrapper */}
            <div className="relative p-1.5 rounded-[3rem] bg-slate-950/80 backdrop-blur-xl border border-white/10 group-hover:border-neon-cyan/50 transition-all duration-700 ease-out shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              {/* Photo Frame with custom rounded pill shape */}
              <div className="relative rounded-[2.7rem] overflow-hidden w-[270px] h-[350px] sm:w-[320px] sm:h-[425px] bg-slate-900 border border-white/5">
                {/* 1. Base color background for duotone effect (cyan-blue theme) */}
                <div className="absolute inset-0 bg-slate-950 z-0"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/25 to-electric-blue/35 z-10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700 ease-out"></div>

                {/* 2. The Photo with filters (monochrome/cyan blueprint by default, normal on hover) */}
                <img
                  src="/images/hero_portrait.png"
                  alt="Ardiansyah N. Umar"
                  className="w-full h-full object-cover scale-100 group-hover:scale-[1.05] filter grayscale contrast-[1.3] brightness-[0.8] mix-blend-luminosity group-hover:filter-none group-hover:mix-blend-normal group-hover:brightness-100 transition-all duration-700 ease-out z-20"
                />

                {/* 3. Cyber grid overlay / Scan lines (fades on hover) */}
                <div className="absolute inset-0 bg-dot-pattern z-30 pointer-events-none opacity-40 group-hover:opacity-0 transition-opacity duration-700 ease-out"></div>

                {/* 4. Scanner laser line animation (only active when not hovered, or moves up and down) */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent shadow-[0_0_10px_#00d2ff] opacity-40 group-hover:opacity-0 animate-scanner z-30 pointer-events-none"></div>

                {/* 5. Soft bottom gradient shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700 ease-out z-30"></div>

                {/* 6. Glowing indicator text/icon inside the frame */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-900/90 border border-neon-cyan/30 text-[9px] font-mono tracking-widest text-neon-cyan uppercase shadow-lg opacity-80 group-hover:opacity-0 transition-opacity duration-500 ease-out z-40 flex items-center gap-1.5 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping"></span>
                  <span>Hover to Decrypt</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



    </section>
  );
}
