"use client";

import React, { useState } from "react";
import { 
  ArrowUpRight, 
  ExternalLink, 
  Cpu, 
  Globe, 
  Layers, 
  Sparkles,
  X,
  Settings,
  BookOpen
} from "lucide-react";

interface ProjectType {
  title: string;
  category: string;
  description: string;
  detailedInfo: string;
  tags: string[];
  icon: React.ReactNode;
  image: string;
  specs: {
    ide: string;
    languages: string;
    framework: string;
    focus: string;
  };
  link: string;
}

export default function Projects() {
  const [activeProjectIdx, setActiveProjectIdx] = useState<number | null>(null);

  const projectList: ProjectType[] = [
    {
      title: "Autonomous Robotis Rover Control",
      category: "Robotics & IoT Engineering",
      description: "A 7-DOF autonomous rover telemetry and motion control network designed in Fusion360. Operated using Robotis IDE & Arduino IDE, transmitting microsecond coordination joint angles.",
      detailedInfo: "This project features a fully functional autonomous robotic telemetry and mechanical assembly modelled in Fusion360. Programmed with customized, highly efficient C++ libraries uploaded to Arduino microcontrollers, the system communicates over a custom serialized telemetry stream, plotting joint positions, torque loads, and coordinates in real-time.",
      tags: ["C++", "Arduino IDE", "Robotis IDE", "Fusion360"],
      icon: <Cpu className="h-5 w-5 text-neon-cyan" />,
      image: "/images/project_robotics.png",
      specs: {
        ide: "Arduino IDE, Robotis IDE, Fusion360",
        languages: "C / C++ (Embedded Firmware)",
        framework: "Dynamix Control Library",
        focus: "Hardware Integration, Telemetry"
      },
      link: "#",
    },
    {
      title: "AI Real-Time Object Detection Pipeline",
      category: "Machine Learning & CV",
      description: "Integrated YOLO computer vision models trained on custom Roboflow datasets. Capable of classifying multi-class objects with high accuracy at 60+ FPS.",
      detailedInfo: "A state-of-the-art computer vision pipeline utilizing YOLOv8 and Roboflow. By annotating, augmenting, and training over 10,000 custom frames, the model yields a mean average precision (mAP) of 94.2%. It runs seamlessly on edge hardware, tracking object matrices, bounding coordinates, and outputting instantaneous logs via high-speed OpenCV overlays.",
      tags: ["Python", "YOLOv8", "Roboflow", "OpenCV"],
      icon: <Sparkles className="h-5 w-5 text-pink-500" />,
      image: "/images/project_yolo.png",
      specs: {
        ide: "VS Code, Roboflow Studio",
        languages: "Python (ML Architecture)",
        framework: "Ultralytics YOLO, PyTorch",
        focus: "Computer Vision, Model Optimization"
      },
      link: "#",
    },
    {
      title: "Laravel Enterprise Analytics Platform",
      category: "Software & Web Architecture",
      description: "A full-scale secure administrative dashboard built on Laravel. Features HSL-themed custom layouts, microservice API bindings, and relational MySQL optimizations.",
      detailedInfo: "A highly secure business management portal engineered on Laravel, PHP, and MySQL. Implements solid MVC architecture, modular middleware security authentications, relational database indexing, and a glassmorphic dashboard interface complete with dynamic chart utilities and sleek vector states.",
      tags: ["PHP", "Laravel", "MySQL", "HTML/CSS"],
      icon: <Layers className="h-5 w-5 text-electric-blue" />,
      image: "/images/project_laravel.png",
      specs: {
        ide: "PHPStorm, VS Code",
        languages: "PHP, SQL, HTML, CSS",
        framework: "Laravel 11, Tailwind v4",
        focus: "Web Engineering, Database Design"
      },
      link: "#",
    }
  ];

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/3 right-1/4 w-[350px] h-[350px] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/3 left-1/4 w-[350px] h-[350px] bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full glassmorphism text-xs font-semibold tracking-widest text-neon-cyan uppercase mb-4">
            <Layers className="h-3 w-3" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Showcase My{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-neon-cyan to-electric-blue bg-clip-text text-transparent">
              Projects.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-4">
            A list-based chronicle of hardware developments, artificial intelligence pipelines, and complete web systems.
          </p>
        </div>

        {/* List Layout Cards */}
        <div className="space-y-8 max-w-5xl mx-auto">
          {projectList.map((project, index) => (
            <div
              key={index}
              className="glassmorphism-card rounded-3xl relative flex flex-col md:flex-row overflow-hidden group w-full border border-white/5"
            >
              {/* Cover Image (Left column on desktop, absolute fit to fill height) */}
              <div className="relative w-full md:w-2/5 h-56 sm:h-72 md:h-auto overflow-hidden border-b md:border-b-0 md:border-r border-white/5">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-all duration-500 md:absolute md:inset-0" 
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#030712] via-transparent to-transparent"></div>
              </div>

              {/* Body (Right column on desktop) */}
              <div className="p-6 sm:p-8 md:p-10 w-full md:w-3/5 flex flex-col justify-between">
                <div>
                  {/* Category Badge & Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:border-neon-cyan/30 transition-all duration-300">
                        {project.icon}
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neon-cyan font-mono">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide mb-3 group-hover:text-neon-cyan transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Footer details */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/5">
                  {/* Tag Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md text-[9px] font-bold font-mono uppercase bg-white/5 border border-white/10 text-zinc-300 group-hover:border-neon-cyan/20 group-hover:text-white transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Explore Details Action button */}
                  <button
                    onClick={() => setActiveProjectIdx(index)}
                    className="inline-flex items-center text-xs font-bold tracking-wider text-zinc-400 group-hover:text-white transition-colors duration-300 uppercase gap-1.5 cursor-pointer bg-white/5 hover:bg-neon-cyan/10 border border-white/5 hover:border-neon-cyan/35 px-4 py-2 rounded-full"
                  >
                    Explore details
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal Overlay Popup */}
      {activeProjectIdx !== null && (
        <div className="fixed inset-0 z-55 flex items-center justify-center p-4 backdrop-blur-xl bg-[#030712]/80 animate-fade-in">
          {/* Scrollable Container */}
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glassmorphism border border-white/10 shadow-[0_0_50px_rgba(0,210,255,0.2)] animate-scale-in text-zinc-100 scrollbar-thin">
            
            {/* Image Header banner */}
            <div className="relative h-60 sm:h-80 w-full">
              <img 
                src={projectList[activeProjectIdx].image} 
                alt={projectList[activeProjectIdx].title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              
              {/* Close Button */}
              <button
                onClick={() => setActiveProjectIdx(null)}
                className="absolute top-6 right-6 p-2 rounded-full backdrop-blur-md bg-slate-950/60 border border-white/10 text-zinc-400 hover:text-white hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,210,255,0.3)] transition-all duration-300 cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Title & Category over image */}
              <div className="absolute bottom-6 left-6 sm:left-8">
                <span className="px-3 py-1 rounded-full glassmorphism text-xs font-semibold tracking-wider text-neon-cyan uppercase">
                  {projectList[activeProjectIdx].category}
                </span>
                <h4 className="text-2xl sm:text-4xl font-bold text-white mt-3 text-glow-blue tracking-wide">
                  {projectList[activeProjectIdx].title}
                </h4>
              </div>
            </div>

            {/* Modal Body Info */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-950/90">
              
              {/* Left Column: Long explanation */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center space-x-2 text-neon-cyan">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-widest font-mono">Project Biography</span>
                </div>
                <p className="text-zinc-300 leading-relaxed text-sm">
                  {projectList[activeProjectIdx].detailedInfo}
                </p>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  This work constitutes a cornerstone of my study portfolio, bridging algorithmic analysis taught in Tadulako University informatics modules with physical, modern product implementation.
                </p>
              </div>

              {/* Right Column: Spec cards */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center space-x-2 text-electric-blue">
                  <Settings className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-widest font-mono">Technical Specifications</span>
                </div>
                
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3.5 text-xs font-semibold">
                  <div>
                    <span className="text-zinc-500 block uppercase font-mono tracking-wider mb-1">IDE & CAD Toolset</span>
                    <span className="text-white tracking-wide">{projectList[activeProjectIdx].specs.ide}</span>
                  </div>
                  <div className="border-t border-white/5 pt-3">
                    <span className="text-zinc-500 block uppercase font-mono tracking-wider mb-1">Programming Languages</span>
                    <span className="text-white tracking-wide">{projectList[activeProjectIdx].specs.languages}</span>
                  </div>
                  <div className="border-t border-white/5 pt-3">
                    <span className="text-zinc-500 block uppercase font-mono tracking-wider mb-1">Frameworks & Libraries</span>
                    <span className="text-white tracking-wide">{projectList[activeProjectIdx].specs.framework}</span>
                  </div>
                  <div className="border-t border-white/5 pt-3">
                    <span className="text-zinc-500 block uppercase font-mono tracking-wider mb-1">Operational Focus</span>
                    <span className="text-neon-cyan tracking-wide">{projectList[activeProjectIdx].specs.focus}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer actions */}
            <div className="py-4 px-6 sm:px-8 border-t border-white/5 bg-slate-950 flex justify-end gap-3 rounded-b-3xl">
              <button
                onClick={() => setActiveProjectIdx(null)}
                className="py-2.5 px-6 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 text-zinc-300 hover:text-white uppercase font-bold text-[10px] tracking-wider transition-all duration-300 cursor-pointer"
              >
                Close View
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
