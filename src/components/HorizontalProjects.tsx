"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "Casa Reina", type: "Residential", img: "/residential.png" },
  { title: "NAB Headquarters", type: "Infrastructure", img: "/infrastructure.png" },
  { title: "Sihala Bridge", type: "Infrastructure", img: "/hero.png" },
  { title: "F-11 Commercial Plaza", type: "Commercial", img: "/residential.png" },
  { title: "Industrial Complex", type: "Industrial", img: "/infrastructure.png" },
];

export default function HorizontalProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const totalWidth = section.scrollWidth;
    const viewportWidth = window.innerWidth;
    const scrollDistance = totalWidth - viewportWidth;

    const pin = gsap.to(section, {
      x: -scrollDistance,
      ease: "none",
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: () => `+=${scrollDistance}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <section className="overflow-hidden bg-slate-50 py-20" id="projects">
      <div ref={triggerRef} className="relative">
        <div ref={sectionRef} className="h-screen flex items-center gap-24 px-[10vw] w-fit">
          <div className="min-w-[40vw]">
            <p className="text-[#1e3a8a] uppercase tracking-[0.6em] text-[10px] font-bold mb-6">Portfolio</p>
            <h2 className="text-7xl md:text-9xl font-bold uppercase tracking-tighter mb-8 font-heading leading-tight text-slate-900">
              Selected<br/><span className="text-[#1e3a8a]/50">Works</span>
            </h2>
            <p className="text-slate-500 text-[10px] uppercase tracking-[0.4em] font-medium opacity-80">
              Scroll to explore our engineering legacy
            </p>
          </div>
          
          {projects.map((project, i) => (
            <div key={i} className="relative min-w-[600px] md:min-w-[800px] h-[75vh] group overflow-hidden border border-slate-200 cursor-pointer bg-white shadow-2xl">
              <Image 
                src={project.img} 
                alt={project.title} 
                fill 
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-all duration-700" />
              
              <div className="absolute top-10 left-10">
                <span className="text-[10px] font-bold text-[#1e3a8a] bg-white/90 px-3 py-1 uppercase tracking-[0.3em]">Project 0{i+1}</span>
              </div>

              <div className="absolute bottom-12 left-12 z-10">
                <p className="text-[#1e3a8a] text-[10px] font-bold uppercase tracking-[0.4em] mb-4 bg-white/80 w-fit px-2">
                  {project.type}
                </p>
                <h3 className="text-4xl md:text-5xl font-bold uppercase font-heading tracking-tight text-white drop-shadow-lg">
                  {project.title}
                </h3>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
