"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-4 glass border-b border-slate-200" : "py-8 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-6 group cursor-pointer">
          {/* Logo Placeholder - Adjusted to 931x586 aspect ratio */}
          <div className="relative w-[100px] h-[63px] overflow-hidden flex items-center justify-center">
            <Image 
              src="/logo.png" 
              alt="Shahid Builders Logo" 
              fill
              className="object-contain"
              onError={(e) => {
                // If logo.png doesn't exist, show a clean outline
                (e.target as any).parentElement.classList.add('bg-slate-50', 'border', 'border-dashed', 'border-slate-200');
              }}
            />
            {/* Fallback Text (only visible if image fails) */}
            <div className="absolute inset-0 flex items-center justify-center text-[8px] text-slate-300 font-bold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest pointer-events-none">
              Logo
            </div>
          </div>
          
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tighter text-slate-900 leading-none font-heading uppercase">
              SHAHID <span className="text-[#1e3a8a]">BUILDERS</span>
            </span>
            <span className="text-[8px] tracking-[0.2em] text-slate-500 font-bold mt-1 uppercase">
              (PVT.) LTD Engineers & Contractors
            </span>
          </div>
        </Link>

        <div className="hidden md:flex space-x-10 text-[10px] uppercase tracking-[0.2em] font-bold">
          {["Projects", "Services", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-slate-600 hover:text-[#1e3a8a] transition-colors py-2 group"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#1e3a8a] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <button className="px-8 py-3 bg-[#1e3a8a] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-blue-800 transition-all cursor-pointer rounded-sm shadow-lg shadow-blue-900/10">
          Get a Quote
        </button>
      </div>
    </motion.nav>
  );
}
