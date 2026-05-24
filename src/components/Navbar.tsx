"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "About Me", href: "#about" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-4 backdrop-blur-md bg-[#030712]/75 border-b border-white/5 shadow-[0_4px_30px_rgba(3,7,18,0.3)]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center space-x-2 group text-xl font-bold tracking-wider"
        >
          <span className="text-white font-sans group-hover:text-neon-cyan transition-colors duration-300">
            RIAN
          </span>
          <span className="text-zinc-400 group-hover:text-white font-sans transition-colors duration-300">
            UMAR
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm text-zinc-300 hover:text-white font-medium tracking-wide transition-colors duration-300 py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-neon-cyan to-electric-blue transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-xs font-semibold tracking-wider text-white uppercase rounded-full group bg-gradient-to-br from-neon-cyan to-electric-blue group-hover:from-neon-cyan group-hover:to-electric-blue hover:text-white focus:ring-2 focus:outline-none focus:ring-cyan-800 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,210,255,0.5)]"
          >
            <span className="relative px-5 py-2.5 transition-all ease-in duration-700 bg-slate-950 rounded-full group-hover:bg-opacity-0 flex items-center gap-1.5">
              Let's Talk
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </span>
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-zinc-400 hover:text-white focus:outline-none transition-colors duration-300"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Sidebar Navigation */}
      <div
        className={`fixed inset-0 top-[60px] z-40 w-full h-[calc(100vh-60px)] backdrop-blur-xl bg-[#030712]/95 border-t border-white/5 transition-all duration-500 md:hidden flex flex-col items-center justify-center p-6 ${
          isOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="flex flex-col items-center space-y-8 w-full max-w-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg text-zinc-300 hover:text-neon-cyan transition-colors duration-300 tracking-wider font-semibold"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center py-3 px-6 rounded-full bg-gradient-to-r from-neon-cyan to-electric-blue text-slate-950 font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,210,255,0.6)]"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </header>
  );
}
