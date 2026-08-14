"use client";

import React, { useState, useEffect } from "react";
import { 
  ArrowUpRight, 
  ExternalLink, 
  Cpu, 
  Globe, 
  Layers, 
  Sparkles,
  X,
  Settings,
  BookOpen,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface ProjectType {
  title: string;
  category: string;
  description: string;
  detailedInfo: string;
  tags: string[];
  icon: React.ReactNode;
  images: string[];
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
  const [cardImageIndexes, setCardImageIndexes] = useState<Record<number, number>>({});
  const [modalImageIdx, setModalImageIdx] = useState<number>(0);
  const [hoveredCardIdx, setHoveredCardIdx] = useState<number | null>(null);
  const [isModalHovered, setIsModalHovered] = useState<boolean>(false);

  const projectList: ProjectType[] = [
      {
      title: "PEBETA",
      category: "Robotics & Machine Learnign",
      description: "PEBETA, an autonomous 6-legged (hexapod) robotic platform designed for complex terrain navigation and real-time decision making.",
      detailedInfo: "an autonomous 6-legged (hexapod) robotic platform designed for complex terrain navigation and real-time decision making. The system features a dual-controller architecture: an NVIDIA Jetson Nano running TensorRT-optimized deep learning models for high-speed edge AI inference and computer vision, coupled with an OpenCM 9.04 microcontroller managing multi-servo kinematics and dynamic gait control.",
      tags: ["Robotics", "Arduino IDE", "Fusion360"],
      icon: <Cpu className="h-5 w-5 text-neon-cyan" />,
      images: [
        "/images/FOTO_pebeta/1.png",
        "/images/FOTO_pebeta/2.png",
        "/images/FOTO_pebeta/3.png",
      ],
      specs: {
        ide: "Robotis IDE, Visual Studio Code",
        languages: "C++, Python",
        framework: "Arduino IDE, Fusion360, Robotis +Manager",
        focus: "Computer Vision, Machine Learning, Robotics, Embedded Systems"
      },
      link: "#",
    },
    {
      title: "TADULAKO",
      category: "Internet Of Things & Robotics",
      description: "TADULAKO (Teknologi adaptif dalam upaya lindungi agrikultur kota Palu) is an appropriate technology tool that functions as an IoT-based automatic insect trap and pest repellent system that is fully powered by solar energy.",
      detailedInfo: "TADULAKO (Teknologi Adaptif dalam Upaya Melindungi Agrikultur Kota) is an innovative cyber-physical system based on the Internet of Things (IoT) and robotics designed as an appropriate technology (TTG) solution to address challenges in the modern agricultural sector. The main focus of this intelligent system is to automate agricultural crop protection through the integration of smart insect traps and mechanical pest repellents in real-time. Developed independently and sustainably, the entire operation of this device utilizes a renewable electricity system that is fully powered by solar panels, making it a reliable solution for implementation in land areas with minimal access to conventional electricity networks.",
      tags: ["C++", "Arduino IDE", "Fusion360"],
      icon: <Cpu className="h-5 w-5 text-neon-cyan" />,
      images: [
        "/images/Tadulako_TTG/1.jpeg",
        "/images/Tadulako_TTG/2.jpeg",
        "/images/Tadulako_TTG/3.jpeg",
 
      ],
      specs: {
        ide: "Arduino IDE",
        languages: "C++",
        framework: "Arduino IDE, Fusion360",
        focus: "Internet of Things, Robotics, Embedded Systems"
      },
      link: "#",
    },
    {
      title: "TaniCerdas",
      category: "Machine Learning & Web Application",
      description: "TaniCerdas is a web-based platform designed to support the digitalization of the agricultural sector. This platform integrates an information center, interactive educational modules for farmers, and superior features in the form of an AI Scanner to instantly detect plant diseases through leaf photos.",
      detailedInfo: "TaniCerdas is an innovative web-based platform designed to support the digitalization of the agricultural sector and assist modern farmers in mitigating the risk of crop failure. This platform integrates an agricultural information center, interactive educational modules, and superior features in the form of an AI Scanner to detect plant diseases instantly and accurately only through uploading leaf photos. By combining the power of modern web frameworks and Artificial Intelligence (AI) technology, TaniCerdas is here as an appropriate technology solution that bridges the information gap among farmers.",
      tags: ["Python", "Laravel", "MySQL", "Tailwind CSS"],
      icon: <Sparkles className="h-5 w-5 text-pink-500" />,
      images: [
        "/images/tanicerdas/1.png",
        "/images/tanicerdas/2.png",
        "/images/tanicerdas/3.png",
        "/images/tanicerdas/4.png"
      ],
      specs: {
        ide: "VS Code",
        languages: "PHP, Python",
        framework: "Laravel, Flask",
        focus: "Web Application, Computer Vision, Machine Learning"
      },
      link: "#",
    },
    {
      title: "NotesApp",
      category: "Mobile App",
      description: "Notesapp is a mobile application designed to provide users with a secure and efficient platform for managing their notes and tasks. Built using the Flutter framework.",
      detailedInfo: "NotesApp is an Android and iOS based mobile application designed as a lightweight, intuitive and responsive digital record management platform. This application was built using the Flutter SDK and the Dart programming language. This application uses Supabase as the main Backend-as-a-Service (BaaS). All record data is stored in Supabase's PostgreSQL database and accessed dynamically using the Supabase API Client for Flutter, enabling fast, secure, and efficient data synchronization.",
      tags: ["Flutter", "Dart", "SupaBase", "API Integration"],
      icon: <Layers className="h-5 w-5 text-electric-blue" />,
      images: [
        "/images/notesapp/1.png",
        "/images/notesapp/2.png",
        "/images/notesapp/3.png",
        "/images/notesapp/4.png"
      ],
      specs: {
        ide: "VS Code",
        languages: "Dart",
        framework: "Flutter",
        focus: "Mobile Application"
      },
      link: "#",
    }
  ];

  // Auto-slide effect for project cards
  useEffect(() => {
    const timer = setInterval(() => {
      setCardImageIndexes(prev => {
        const nextState = { ...prev };
        projectList.forEach((project, idx) => {
          // Only auto-slide if the card is NOT currently hovered
          if (hoveredCardIdx !== idx && project.images.length > 1) {
            const currentIdx = prev[idx] || 0;
            nextState[idx] = (currentIdx + 1) % project.images.length;
          }
        });
        return nextState;
      });
    }, 3500); // changes every 3.5 seconds

    return () => clearInterval(timer);
  }, [hoveredCardIdx, projectList]);

  // Auto-slide effect for the active modal project
  useEffect(() => {
    if (activeProjectIdx === null) return;
    const maxImages = projectList[activeProjectIdx].images.length;
    if (maxImages <= 1) return;

    const timer = setInterval(() => {
      // Only auto-slide if the modal header banner is not hovered
      if (!isModalHovered) {
        setModalImageIdx(prev => (prev + 1) % maxImages);
      }
    }, 4000); // 4 seconds for modal

    return () => clearInterval(timer);
  }, [activeProjectIdx, isModalHovered, projectList]);

  const nextImage = (pIdx: number, maxImages: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImageIndexes(prev => ({
      ...prev,
      [pIdx]: ((prev[pIdx] || 0) + 1) % maxImages
    }));
  };

  const prevImage = (pIdx: number, maxImages: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImageIndexes(prev => ({
      ...prev,
      [pIdx]: ((prev[pIdx] || 0) - 1 + maxImages) % maxImages
    }));
  };

  const nextModalImage = (maxImages: number) => {
    setModalImageIdx(prev => (prev + 1) % maxImages);
  };

  const prevModalImage = (maxImages: number) => {
    setModalImageIdx(prev => (prev - 1 + maxImages) % maxImages);
  };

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
              onMouseEnter={() => setHoveredCardIdx(index)}
              onMouseLeave={() => setHoveredCardIdx(null)}
              className="glassmorphism-card rounded-3xl relative flex flex-col md:flex-row overflow-hidden group w-full border border-white/5"
            >
              {/* Cover Image Carousel (Left column on desktop) */}
              <div className="relative w-full md:w-2/5 h-56 sm:h-72 md:h-auto min-h-[240px] overflow-hidden border-b md:border-b-0 md:border-r border-white/5 select-none">
                {project.images.map((imgUrl, imgIdx) => {
                  const isActive = imgIdx === (cardImageIndexes[index] || 0);
                  return (
                    <img 
                      key={imgIdx}
                      src={imgUrl} 
                      alt={`${project.title} - view ${imgIdx + 1}`}
                      className={`w-full h-full object-cover transition-all duration-700 ease-in-out md:absolute md:inset-0 ${
                        isActive 
                          ? "opacity-100 scale-100 pointer-events-auto" 
                          : "opacity-0 scale-105 pointer-events-none"
                      }`} 
                    />
                  );
                })}
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#030712] via-transparent to-transparent pointer-events-none z-10"></div>

                {/* Carousel Controls */}
                {project.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => prevImage(index, project.images.length, e)}
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full glassmorphism text-zinc-300 hover:text-white border border-white/10 hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,210,255,0.2)] opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                      aria-label="Previous Image"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      onClick={(e) => nextImage(index, project.images.length, e)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full glassmorphism text-zinc-300 hover:text-white border border-white/10 hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,210,255,0.2)] opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                      aria-label="Next Image"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>

                    {/* Dot Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                      {project.images.map((_, imgIdx) => {
                        const isActive = imgIdx === (cardImageIndexes[index] || 0);
                        return (
                          <button
                            key={imgIdx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setCardImageIndexes(prev => ({ ...prev, [index]: imgIdx }));
                            }}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              isActive 
                                ? "w-4 bg-neon-cyan" 
                                : "w-1.5 bg-white/30 hover:bg-white/50"
                            }`}
                            aria-label={`Go to slide ${imgIdx + 1}`}
                          />
                        );
                      })}
                    </div>
                  </>
                )}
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
                    onClick={() => {
                      setActiveProjectIdx(index);
                      setModalImageIdx(0);
                    }}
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
            
            {/* Image Header banner Carousel */}
            <div 
              onMouseEnter={() => setIsModalHovered(true)}
              onMouseLeave={() => setIsModalHovered(false)}
              className="relative h-60 sm:h-80 w-full overflow-hidden select-none"
            >
              {projectList[activeProjectIdx].images.map((imgUrl, imgIdx) => {
                const isActive = imgIdx === modalImageIdx;
                return (
                  <img 
                    key={imgIdx}
                    src={imgUrl} 
                    alt={`${projectList[activeProjectIdx].title} - view ${imgIdx + 1}`} 
                    className={`w-full h-full object-cover transition-all duration-700 ease-in-out absolute inset-0 ${
                      isActive 
                        ? "opacity-100 scale-100 pointer-events-auto" 
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  />
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none z-10"></div>
              
              {/* Modal Slider Controls */}
              {projectList[activeProjectIdx].images.length > 1 && (
                <>
                  <button
                    onClick={() => prevModalImage(projectList[activeProjectIdx].images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full backdrop-blur-md bg-slate-950/60 border border-white/10 text-zinc-400 hover:text-white hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,210,255,0.3)] transition-all duration-300 cursor-pointer"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    onClick={() => nextModalImage(projectList[activeProjectIdx].images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full backdrop-blur-md bg-slate-950/60 border border-white/10 text-zinc-400 hover:text-white hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,210,255,0.3)] transition-all duration-300 cursor-pointer"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  {/* Dot Indicators */}
                  <div className="absolute bottom-6 right-6 z-20 flex gap-2">
                    {projectList[activeProjectIdx].images.map((_, imgIdx) => {
                      const isActive = imgIdx === modalImageIdx;
                      return (
                        <button
                          key={imgIdx}
                          onClick={() => setModalImageIdx(imgIdx)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            isActive 
                              ? "w-6 bg-neon-cyan" 
                              : "w-2 bg-white/40 hover:bg-white/60"
                          }`}
                          aria-label={`Go to slide ${imgIdx + 1}`}
                        />
                      );
                    })}
                  </div>
                </>
              )}

              {/* Close Button */}
              <button
                onClick={() => setActiveProjectIdx(null)}
                className="absolute top-6 right-6 p-2 rounded-full backdrop-blur-md bg-slate-950/60 border border-white/10 text-zinc-400 hover:text-white hover:border-neon-cyan/40 hover:shadow-[0_0_10px_rgba(0,210,255,0.3)] transition-all duration-300 cursor-pointer z-30"
                aria-label="Close Modal"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Title & Category over image */}
              <div className="absolute bottom-6 left-6 sm:left-8 z-20">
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
