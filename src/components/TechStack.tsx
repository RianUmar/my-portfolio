"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function TechStack() {
  const tools = [
    {
      name: "HTML5",
      color: "hover:border-[#e34f26] hover:shadow-[0_0_15px_rgba(227,79,38,0.35)]",
      icon: (
        <svg className="h-8 w-8 text-[#e34f26]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.662 11.233-.002.23-2.612H5.534l.69 7.91h8.622l-.255 2.87-2.614.71-2.617-.714-.168-1.914H6.518l.318 3.618 5.141 1.43 5.144-1.43.523-5.902H8.531z" />
        </svg>
      )
    },
    {
      name: "CSS3",
      color: "hover:border-[#1572b6] hover:shadow-[0_0_15px_rgba(21,114,182,0.35)]",
      icon: (
        <svg className="h-8 w-8 text-[#1572b6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm14.6 6.3H7.8l.2 2h8.3l-.3 3.2-4 1.1-4-1.1-.2-2.5H5.7l.4 4.5 5.9 1.6 5.9-1.6.6-6.6z" />
        </svg>
      )
    },
    {
      name: "C++",
      color: "hover:border-[#00599c] hover:shadow-[0_0_15px_rgba(0,89,156,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#00599c" strokeWidth="2.5">
          <path d="M9 7H7a5 5 0 0 0-5 5v0a5 5 0 0 0 7 5h2M15 12h6M18 9v6" />
        </svg>
      )
    },
    {
      name: "Python",
      color: "hover:border-[#3776ab] hover:shadow-[0_0_15px_rgba(55,118,171,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
          <path d="M12.001 0C5.372 0 5.568 2.87 5.568 2.87h1.4c0 0 .093-1.636 2.336-1.636 2.243 0 3.738 1.495 3.738 3.738v1.87h-5.61C5.372 6.842 4 8.216 4 10.366c0 2.15 1.258 3.738 3.427 3.738h1.246V12.7c0-2.316 1.88-4.2 4.2-4.2h3.256V5.243c0-5.243-4.128-5.243-4.128-5.243zm-2.337 1.869c.516 0 .934.42.934.935a.936.936 0 0 1-.934.934.938.938 0 0 1-.935-.934c0-.515.42-.935.935-.935zm4.77 8.415c-.516 0-.935.419-.935.935 0 .515.42.934.935.934.515 0 .934-.419.934-.934a.936.936 0 0 1-.934-.935z" fill="#3776ab" />
          <path d="M11.999 24c6.628 0 6.432-2.87 6.432-2.87h-1.4c0 0-.093 1.636-2.336 1.636-2.243 0-3.738-1.495-3.738-3.738v-1.87h5.61c2.062 0 3.434-1.374 3.434-3.524 0-2.15-1.258-3.738-3.427-3.738h-1.246V11.3c0 2.316-1.88 4.2-4.2 4.2H7.742v3.257c0 5.243 4.128 5.243 4.128 5.243zM14.336 22.13c-.516 0-.934-.419-.934-.935 0-.515.418-.934.934-.934.516 0 .935.419.935.934 0 .516-.419.935-.935.935z" fill="#ffd343" />
        </svg>
      )
    },
    {
      name: "PHP",
      color: "hover:border-[#777bb4] hover:shadow-[0_0_15px_rgba(119,123,180,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#777bb4" strokeWidth="2.5">
          <ellipse cx="12" cy="12" rx="10" ry="6" />
          <path d="M8 9h2a2 2 0 0 1 0 4H8v3m8-7h2a2 2 0 0 1 0 4h-2v3m-4-7v7m-2-4h4" />
        </svg>
      )
    },
    {
      name: "Laravel",
      color: "hover:border-[#ff2d20] hover:shadow-[0_0_15px_rgba(255,45,32,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#ff2d20" strokeWidth="2.5">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
          <line x1="12" y1="22" x2="12" y2="12" />
        </svg>
      )
    },
    {
      name: "YOLO",
      color: "hover:border-[#00ffff] hover:shadow-[0_0_15px_rgba(0,255,255,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#00ffff" strokeWidth="2.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="12" cy="12" r="3" />
          <path d="M3 9h6M3 15h6M15 9h6M15 15h6" />
        </svg>
      )
    },
    {
      name: "Roboflow",
      color: "hover:border-[#9b51e0] hover:shadow-[0_0_15px_rgba(155,81,224,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#9b51e0" strokeWidth="2.5">
          <path d="M2 12h20M12 2v20M12 12l7-7M12 12l-7 7M12 12l7 7M12 12l-7-7" />
          <circle cx="12" cy="12" r="5" fill="none" />
        </svg>
      )
    },
    {
      name: "Arduino IDE",
      color: "hover:border-[#00979d] hover:shadow-[0_0_15px_rgba(0,151,157,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#00979d" strokeWidth="2.5">
          <circle cx="8" cy="12" r="5" />
          <circle cx="16" cy="12" r="5" />
          <path d="M8 12h-2M8 11v2M16 12h2" />
        </svg>
      )
    },
    {
      name: "Robotis IDE",
      color: "hover:border-[#ff9900] hover:shadow-[0_0_15px_rgba(255,153,0,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#ff9900" strokeWidth="2.5">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
        </svg>
      )
    },
    {
      name: "Fusion 360",
      color: "hover:border-[#ff4e00] hover:shadow-[0_0_15px_rgba(255,78,0,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#ff4e00" strokeWidth="2.5">
          <path d="M12 2l10 5.8v11.6L12 22 2 16.2V6.2L12 2z" />
          <path d="M12 22V10.2L2 4.4" />
          <path d="M22 6.2l-10 4" />
        </svg>
      )
    },
    {
      name: "Figma",
      color: "hover:border-[#f24e1e] hover:shadow-[0_0_15px_rgba(242,78,30,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none">
          <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" fill="#f24e1e" />
          <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" fill="#ff7262" />
          <path d="M12 9h3.5a3.5 3.5 0 1 1-3.5 3.5V9z" fill="#1abc9c" />
          <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" fill="#a259ff" />
          <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" fill="#0acf83" />
        </svg>
      )
    },
    {
      name: "Canva",
      color: "hover:border-[#00c4cc] hover:shadow-[0_0_15px_rgba(0,196,204,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#00c4cc" strokeWidth="2.5">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" />
          <path d="M12 6V18M6 12H18" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: "CapCut",
      color: "hover:border-[#ffffff] hover:shadow-[0_0_15px_rgba(255,255,255,0.35)]",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5">
          <rect x="2" y="2" width="20" height="20" rx="2.5" />
          <path d="M7 2v20M17 2v20M2 7h20M2 17h20" />
        </svg>
      )
    }
  ];

  return (
    <section
      id="tech-stack"
      className="relative py-28 overflow-hidden bg-slate-950/20 border-t border-b border-white/5"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-[160px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full glassmorphism text-xs font-semibold tracking-widest text-neon-cyan uppercase mb-4">
            <Sparkles className="h-3 w-3" />
            <span>Technical Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Tools & {" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-neon-cyan to-electric-blue bg-clip-text text-transparent">
              Technologies.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-4">
            A comprehensive list of software, AI environments, robotics frameworks, and creative design suites I employ.
          </p>
        </div>

        {/* Dynamic Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-6 max-w-6xl mx-auto">
          {tools.map((tool, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl bg-slate-950/30 backdrop-blur-md border border-white/5 flex flex-col items-center justify-center gap-4 transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer ${tool.color}`}
            >
              {/* Icon Emblem in Original Color */}
              <div className="group-hover:scale-110 transition-transform duration-300">
                {tool.icon}
              </div>
              
              {/* Name Label */}
              <span className="text-[11px] font-bold font-sans tracking-wide text-zinc-400 group-hover:text-white transition-colors duration-300">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
