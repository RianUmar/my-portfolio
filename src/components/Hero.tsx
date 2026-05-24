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
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glassmorphism text-xs font-semibold tracking-wider text-neon-cyan mb-8 animate-fade-in shadow-[0_0_15px_rgba(0,210,255,0.1)] border border-neon-cyan/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
            </span>
            <span className="uppercase font-mono text-[10px]">SYSTEM STATUS: ACTIVE & AVAILABLE</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-6">
            Architecting{" "}
            <span className="font-serif italic font-normal text-white text-glow-blue">
              Futuristic
            </span>{" "}
            Digital Systems with{" "}
            <span className="relative inline-block">
              <span className="font-serif italic font-normal bg-gradient-to-r from-neon-cyan to-electric-blue bg-clip-text text-transparent">
                Absolute
              </span>
            </span>{" "}
            Precision.
          </h1>

          {/* Sub-headline / Personalized Biography */}
          <p className="text-base sm:text-lg text-zinc-400 mb-8 leading-relaxed max-w-xl">
            I am <strong className="text-white font-semibold">Ardiansyah N. Umar</strong>, an Informatics Engineering student at{" "}
            <span className="text-neon-cyan hover:underline cursor-pointer">Tadulako University</span>. 
            I'm a passionate robotics, IoT, software development, and machine learning enthusiast designing intelligent cyber-physical systems.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r from-neon-cyan to-electric-blue text-slate-950 font-bold tracking-wide uppercase text-sm hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] transform hover:scale-[1.02] transition-all duration-300 gap-2 group"
            >
              Explore Work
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

        {/* Right Column - Glowing Tech-framed Photo Card */}
        <div className="lg:col-span-5 flex justify-center items-center relative w-full pt-10 lg:pt-0">
          {/* Circular Neon Radial Ambient Backdrop */}
          <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-br from-neon-cyan to-electric-blue opacity-15 blur-[60px] animate-pulse"></div>

          {/* Futuristic frame container */}
          <div className="relative p-2 rounded-[2.5rem] bg-slate-900/45 border border-white/10 backdrop-blur-md hover:border-neon-cyan/40 transition-all duration-500 shadow-[0_0_40px_rgba(0,210,255,0.05)] hover:shadow-[0_0_50px_rgba(0,210,255,0.15)]">
            
            {/* Tech Corner Accents */}
            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neon-cyan rounded-tl-[2rem] -translate-x-1 -translate-y-1"></span>
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-electric-blue rounded-br-[2rem] translate-x-1 translate-y-1"></span>

            {/* Photo Wrap */}
            <div className="relative rounded-[2.2rem] overflow-hidden w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] border border-white/5">
              <img
                src="/images/hero_portrait.png"
                alt="Ardiansyah N. Umar"
                className="w-full h-full object-cover scale-100 hover:scale-[1.04] transition-all duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/60 via-transparent to-transparent"></div>

            </div>
          </div>
        </div>
      </div>



    </section>
  );
}
