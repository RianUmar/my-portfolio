"use client";

import React, { useState } from "react";
import { 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle, 
  Globe, 
  MessageSquare 
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus("sending");
    setErrorMessage("");

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: "New Message from Ardiansyah N. Umar Portfolio",
        }),
      });

      const result = await response.json();
      if (response.status === 200 && result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage(result.message || "Failed to transmit message. Please verify your Access Key.");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      setErrorMessage("Network transmission error. Please check your connection.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const socialLinks = [
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ), 
      href: "https://www.instagram.com/iannumar", 
      name: "Instagram", 
      color: "hover:border-[#e1306c] hover:text-[#e1306c] hover:shadow-[0_0_15px_rgba(225,48,108,0.4)]" 
    },
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ), 
      href: "https://www.facebook.com/rian.umar.587", 
      name: "Facebook", 
      color: "hover:border-[#1877f2] hover:text-[#1877f2] hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]" 
    },
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ), 
      href: "https://www.linkedin.com/in/ardiansyah-n-umar", 
      name: "LinkedIn", 
      color: "hover:border-[#0a66c2] hover:text-[#0a66c2] hover:shadow-[0_0_15px_rgba(10,102,194,0.4)]" 
    },
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      ), 
      href: "https://www.tiktok.com/@elcrush07", 
      name: "TikTok", 
      color: "hover:border-white hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]" 
    },
    { 
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ), 
      href: "https://github.com/RianUmar", 
      name: "GitHub", 
      color: "hover:border-neon-cyan hover:text-neon-cyan hover:shadow-[0_0_15px_rgba(0,210,255,0.4)]" 
    },
  ];

  return (
    <section id="contact" className="relative py-28 overflow-hidden bg-slate-950/10 border-t border-white/5">
      {/* Background Neon Blurs */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-electric-blue/5 rounded-full blur-[180px] pointer-events-none z-0"></div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-neon-cyan/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full glassmorphism text-xs font-semibold tracking-widest text-neon-cyan uppercase mb-4">
            <MessageSquare className="h-3 w-3" />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let's Connect &{" "}
            <span className="font-serif italic font-normal bg-gradient-to-r from-neon-cyan to-electric-blue bg-clip-text text-transparent">
              Collaborate.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-xl mt-4">
            Have a project in mind, want to build something futuristic, or just want to chat? Shoot me a message.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Info Column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-wide">
                Start a Conversation
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
                I'm open to full-time engineering roles, remote consulting projects, 
                and creative architecture partnerships.
              </p>
              
              <div className="space-y-4 pt-4">
                {/* Email card */}
                <div className="flex items-center space-x-4 p-4 rounded-2xl glassmorphism border border-white/5 hover:border-neon-cyan/20 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 font-mono block">EMAIL ME AT</span>
                    <a href="mailto:hello@rian.dev" className="text-sm font-semibold text-white hover:text-neon-cyan transition-colors">
                      adriansyah.umar95@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location card */}
                <div className="flex items-center space-x-4 p-4 rounded-2xl glassmorphism border border-white/5 hover:border-electric-blue/20 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-electric-blue/10 border border-electric-blue/20 text-electric-blue">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 font-mono block">BASED IN</span>
                    <span className="text-sm font-semibold text-white">
                      Palu, Indonesia
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-8 lg:pt-0">
              <span className="text-xs font-mono tracking-widest text-zinc-500 block mb-4 uppercase">
                Find Me Around The Web
              </span>
              <div className="flex items-center gap-3">
                {socialLinks.map((social, sIdx) => (
                  <a
                    key={sIdx}
                    href={social.href}
                    className={`p-3 rounded-full border border-white/5 bg-white/5 transition-all duration-300 flex items-center justify-center text-zinc-400 hover:scale-110 ${social.color}`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column (Right) */}
          <div className="lg:col-span-7">
            <div className="glassmorphism p-8 rounded-3xl border border-white/5 shadow-2xl relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    disabled={status === "sending" || status === "success"}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:shadow-[0_0_15px_rgba(0,210,255,0.15)] transition-all duration-300 text-sm disabled:opacity-50"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    disabled={status === "sending" || status === "success"}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:shadow-[0_0_15px_rgba(0,210,255,0.15)] transition-all duration-300 text-sm disabled:opacity-50"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-zinc-300 uppercase tracking-wider block">
                    Message Detail
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your project, timeline, or scope..."
                    disabled={status === "sending" || status === "success"}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:shadow-[0_0_15px_rgba(0,210,255,0.15)] transition-all duration-300 text-sm resize-none disabled:opacity-50"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "sending" || status === "success"}
                  className="w-full relative py-4 px-6 rounded-xl bg-gradient-to-r from-neon-cyan to-electric-blue text-slate-950 font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,210,255,0.6)] disabled:opacity-75 flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer"
                >
                  {status === "sending" && (
                    <>
                      <span className="h-4 w-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                      <span>Transmitting Message...</span>
                    </>
                  )}
                  {status === "success" && (
                    <>
                      <CheckCircle className="h-4 w-4 text-slate-950" />
                      <span>Message Transmitted!</span>
                    </>
                  )}
                  {status === "error" && (
                    <>
                      <span>Transmission Failed!</span>
                    </>
                  )}
                  {status === "idle" && (
                    <>
                      <span>Send Message</span>
                      <Send className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p className="text-red-500 font-mono text-[11px] text-center mt-3 animate-pulse">
                    Error: {errorMessage}
                  </p>
                )}
              </form>

              {/* Status Success Banner Popup */}
              {status === "success" && (
                <div className="absolute inset-0 bg-[#030712]/95 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center p-8 text-center animate-fade-in z-20">
                  <div className="h-16 w-16 bg-neon-cyan/20 border border-neon-cyan/35 text-neon-cyan rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,210,255,0.25)]">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">Message Transmitted!</h4>
                  <p className="text-zinc-400 text-sm max-w-sm">
                    Thank you. Your message has successfully crossed the secure terminal. 
                    I'll be in touch with you shortly.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
