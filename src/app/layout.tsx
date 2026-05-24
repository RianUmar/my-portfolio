import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rian | Creative Frontend Engineer & UI/UX Architect",
  description: "Explore the premium futuristic portfolio of Rian, featuring high-fidelity single-page web experiences built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: [
    "Rian",
    "Frontend Engineer",
    "UI/UX Architect",
    "Next.js Portfolio",
    "TypeScript Developer",
    "Tailwind CSS",
    "Premium Web Design",
    "Futuristic Dark Mode"
  ],
  authors: [{ name: "Rian" }],
  creator: "Rian",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#030712] text-zinc-100 selection:bg-cyan-500/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
