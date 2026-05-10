"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Hero3D from "@/components/Hero3D";
import Navbar from "@/components/Navbar";
import HorizontalProjects from "@/components/HorizontalProjects";
import MagneticButton from "@/components/MagneticButton";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. IMMEDIATE HERO ANIMATION (ON LOAD)
      const tl = gsap.timeline();
      
      tl.from(".hero-title span", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power4.out",
      })
      .from(".hero-description", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      }, "-=0.6")
      .from(".hero-btns", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.6");

      // 2. SCROLL REVEAL ANIMATIONS
      const splitTypes = document.querySelectorAll(".reveal-text");
      splitTypes.forEach((char) => {
        const text = new SplitType(char as HTMLElement, { types: "chars,words" });
        gsap.from(text.chars, {
          scrollTrigger: {
            trigger: char,
            start: "top 85%",
            end: "top 50%",
            scrub: 1,
          },
          opacity: 0.2,
          stagger: 0.1,
        });
      });

      const sections = gsap.utils.toArray<HTMLElement>(".reveal-section");
      sections.forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          y: 50,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
        });
      });

      // Stats Counter
      gsap.from(".stat-number", {
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 80%",
        },
        innerHTML: 0,
        duration: 2,
        snap: { innerHTML: 1 },
      });

      // Image Parallax
      gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((img) => {
        gsap.to(img, {
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
          y: -80,
          ease: "none",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="relative">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20 bg-white">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] grayscale" />
        
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
          <div className="text-left relative">
            <h1 className="hero-title text-huge text-slate-900 mb-8 uppercase font-heading leading-tight">
              <span className="block opacity-40 text-[0.4em] tracking-[0.6em] mb-4 text-[#1e3a8a]">Engineering</span>
              <span className="block">The Future</span>
              <span className="block text-[#1e3a8a]">Of Pakistan</span>
            </h1>
            <p className="hero-description text-slate-600 text-xs md:text-sm max-w-lg mb-12 uppercase tracking-[0.4em] font-bold leading-loose">
              Constructing landmarks through <br/> elite engineering and digital precision.
            </p>
            <div className="hero-btns flex flex-col sm:flex-row gap-6">
              <button className="px-12 py-5 bg-[#1e3a8a] text-white font-bold uppercase tracking-[0.2em] hover:bg-blue-800 transition-all text-[10px] cursor-pointer shadow-xl shadow-blue-900/10">
                Our Projects
              </button>
              <button className="px-12 py-5 border border-[#1e3a8a]/20 text-[#1e3a8a] font-bold uppercase tracking-[0.2em] hover:bg-[#1e3a8a] hover:text-white transition-all text-[10px] cursor-pointer">
                Contact Us
              </button>
            </div>
          </div>

          <div className="relative w-full h-[60vh] lg:h-[85vh] flex items-center justify-center overflow-visible">
            <Hero3D />
          </div>
        </div>

        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
            <div className="absolute right-[-10%] top-0 w-2/3 h-full opacity-[0.05] grayscale brightness-150">
                <Image src="/hero.png" alt="Background" fill className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-32 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: "Years Experience", value: 35 },
            { label: "Projects Completed", value: 50 },
            { label: "Happy Clients", value: 200 },
            { label: "Expert Engineers", value: 45 },
          ].map((stat) => (
            <div key={stat.label} className="group">
              <h2 className="text-5xl md:text-7xl font-bold text-[#1e3a8a] mb-4 group-hover:scale-110 transition-transform">
                <span className="stat-number">{stat.value}</span>+
              </h2>
              <p className="text-slate-500 uppercase tracking-[0.3em] text-[10px] font-bold opacity-80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-40 overflow-hidden bg-white">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-32 items-center">
          <div className="reveal-section">
            <h3 className="text-[#1e3a8a] uppercase tracking-[0.5em] text-[10px] font-bold mb-10">Established 1985</h3>
            <h2 className="reveal-text text-5xl md:text-7xl font-bold mb-12 uppercase tracking-tight leading-[0.9] font-heading text-slate-900">
              Engineering <br /> <span className="text-[#1e3a8a]/10">The Unthinkable</span>
            </h2>
            <p className="text-slate-600 text-sm mb-12 leading-relaxed max-w-md font-medium">
              Shahid Builders (Pvt.) Ltd. represents the peak of Pakistani construction. 
              We transform complex blueprints into towering realities using BIM modeling 
              and precision engineering.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              {["Digital BIM", "Drone Scans", "AI Scheduling", "Sustainable Materials"].map((item, i) => (
                <div key={item} className="flex items-center gap-4 border-l border-blue-100 pl-6 py-2 hover:border-[#1e3a8a] transition-colors group cursor-pointer">
                  <span className="text-[#1e3a8a] font-bold text-xs opacity-50 group-hover:opacity-100">0{i+1}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold group-hover:text-[#1e3a8a] transition-colors text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] reveal-section group shadow-2xl">
            <div className="absolute inset-0 bg-blue-50 translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6 transition-transform" />
            <Image 
              src="/hero.png" 
              alt="Construction site" 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 parallax-img"
            />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#1e3a8a] flex items-center justify-center p-10 text-white text-center text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl">
                Excellence Guaranteed
            </div>
          </div>
        </div>
      </section>

      <HorizontalProjects />

      {/* Services Section */}
      <section id="services" className="py-40 bg-slate-50/50">
        <div className="container mx-auto px-6 mb-32">
            <p className="text-[#1e3a8a] uppercase tracking-[0.6em] text-[10px] font-bold mb-6">Our Expertise</p>
            <h2 className="reveal-text text-8xl md:text-[10rem] font-bold uppercase tracking-tighter opacity-25 font-heading text-[#1e3a8a]">Services</h2>
        </div>
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
          {[
            { title: "Civil Works", desc: "Foundations of stability for modern infrastructure." },
            { title: "Project Control", desc: "Strict adherence to timelines and budget precision." },
            { title: "Luxury Builds", desc: "Crafting elite residential experiences in F-11 & beyond." },
            { title: "Green Tech", desc: "Integrating solar and sustainable materials into builds." },
          ].map((service, i) => (
            <div key={service.title} className="reveal-section group cursor-pointer p-8 border border-slate-200 hover:border-blue-300 transition-all bg-white shadow-sm hover:shadow-xl">
              <span className="text-[#1e3a8a] text-xs font-bold mb-8 block opacity-50">CORE_0{i+1}</span>
              <h4 className="text-2xl font-bold mb-8 uppercase tracking-tight font-heading text-slate-900">{service.title}</h4>
              <p className="text-slate-500 text-[10px] leading-relaxed uppercase tracking-[0.2em] opacity-80 group-hover:opacity-100 transition-opacity">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / CTA */}
      <footer id="contact" className="py-40 bg-[#1e3a8a] text-white relative overflow-hidden">
        <div className="absolute -bottom-20 -right-20 opacity-10 pointer-events-none">
            <h2 className="text-[40vw] font-bold uppercase leading-none tracking-tighter font-heading text-white">SB</h2>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-7xl md:text-9xl font-bold mb-20 uppercase tracking-tighter leading-[0.8] font-heading">
            Construct<br/>Your <span className="opacity-30">Legacy.</span>
          </h2>
          <button className="px-24 py-12 bg-white text-[#1e3a8a] font-bold uppercase tracking-[0.4em] hover:bg-slate-200 transition-all text-sm cursor-pointer shadow-2xl">
            Start Project
          </button>
          
          <div className="mt-48 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center text-[10px] uppercase tracking-[0.4em] font-bold gap-12">
            <div className="flex items-center gap-6">
                <div className="w-12 h-12 flex items-center justify-center">
                    <svg viewBox="0 0 40 40" className="w-full h-full fill-white">
                        <path d="M20 2L2 12V28L20 38L38 28V12L20 2Z" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                </div>
                <div>
                    <p>© 2026 Shahid Builders (Pvt.) Ltd.</p>
                    <p className="opacity-50 mt-2 text-[8px]">Islamabad, Pakistan</p>
                </div>
            </div>
            <div className="flex gap-16">
                <a href="#" className="hover:opacity-50 transition-opacity">Instagram</a>
                <a href="#" className="hover:opacity-50 transition-opacity">LinkedIn</a>
                <a href="#" className="hover:opacity-50 transition-opacity">Facebook</a>
            </div>
            <div className="text-right">
                <p>+92 51 2222222</p>
                <p className="opacity-50 mt-2 text-[8px]">info@shahidbuilders.com.pk</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
