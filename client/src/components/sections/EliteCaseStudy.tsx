"use client";
import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Globe, Target, Copy, Activity, ArrowUpRight, BarChart3, Briefcase, Clock } from "lucide-react";

interface CaseStudy {
  id: string;
  company: string;
  title: string;
  description: string;
  services: string;
  market: string;
  timescale: string;
  color: string;
  imageUrl: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "trendy-store",
    company: "Trendy Store",
    title: "300% Traffic Growth via AI-Powered JSON-LD",
    description: "Implemented high-fidelity site crawling with Playwright and GPT-5-mini to automate schema fixes, resulting in a total SERP real estate dominance for the leading lifestyle brand.",
    services: "AI SEO Audit",
    market: "E-Commerce",
    timescale: "3 Months",
    color: "#a3e635", // Lime
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "abc-plumbing",
    company: "ABC Plumbing",
    title: "Dominating Local Search via GEO Citation Intelligence",
    description: "Optimized local visibility for 50+ service areas, achieving TOP CITED status across Perplexity and Gemini responses for high-intent maintenance queries.",
    services: "Local SEO",
    market: "Services",
    timescale: "2 Months",
    color: "#059669", // Emerald
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "innovative-software",
    company: "Innovative Software",
    title: "Technical Recovery for Enterprise SaaS",
    description: "Identified 120+ broken canonical tags and suppressed duplicate H1s, leading to a massive traffic recovery for their core product suite within the technical sector.",
    services: "Technical SEO",
    market: "SaaS",
    timescale: "4 Months",
    color: "#10b981", // Teal
    imageUrl: "https://images.unsplash.com/photo-1581244276891-83d99e32f4f2?auto=format&fit=crop&q=80&w=1200",
  },
  {
    id: "city-health-clinics",
    company: "City Health Clinics",
    title: "AEO Optimization for Voice and AI Search",
    description: "Integrated semantic content planning and featured snippet capture for 5,000+ competitive academic queries in the healthcare domain.",
    services: "AI Content",
    market: "Healthcare",
    timescale: "3 Months",
    color: "#84cc16", // Yellow-Green
    imageUrl: "https://images.unsplash.com/photo-1576091160550-217359f488d5?auto=format&fit=crop&q=80&w=1200",
  },
];

const SidebarItem = ({ company, isActive, color }: { company: string; isActive: boolean; color: string }) => {
  return (
    <div className="flex items-center gap-3 py-3 group cursor-default">
      <motion.div
        animate={{ 
          scale: isActive ? 1 : 0,
          opacity: isActive ? 1 : 0,
          backgroundColor: color
        }}
        className="w-2 h-2 rounded-full"
      />
      <span
        className={`text-sm tracking-widest uppercase transition-all duration-500 font-sans ${
          isActive ? "text-slate-900 font-bold" : "text-slate-400 group-hover:text-slate-600"
        }`}
      >
        {company}
      </span>
    </div>
  );
};

const Card = ({ study, setActiveId, isActive }: { study: CaseStudy; setActiveId: (id: string) => void; isActive: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (isInView) {
      setActiveId(study.id);
    }
  }, [isInView, study.id, setActiveId]);

  return (
    <div
      ref={ref}
      className="mb-48 last:mb-0 scroll-mt-32 pb-24 border-b border-slate-200 group"
    >
      <div className="relative mb-12 overflow-hidden rounded-2xl bg-slate-200 shadow-sm border border-slate-100 aspect-video md:aspect-[16/10]">
        {/* Loading Skeleton Pulse */}
        <div className="absolute inset-0 bg-slate-200 animate-pulse" />
        
        <img 
          src={study.imageUrl} 
          alt={study.company}
          loading="lazy"
          className="relative z-10 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          onLoad={(e) => {
            const target = e.target as HTMLImageElement;
            target.parentElement?.querySelector('.animate-pulse')?.remove();
          }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1200"; // Fallback to a stable ID
          }}
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none z-20" />
      </div>

      <div className="max-w-2xl">
        <motion.h3 
          animate={{ opacity: isActive ? 1 : 0.6 }}
          className="text-slate-900 text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight leading-[1.05] mb-8"
        >
          {study.title}
        </motion.h3>
        
        <p className="text-slate-600 text-xl leading-relaxed mb-12 font-sans tracking-wide">
          {study.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Services</span>
            </div>
            <p className="text-slate-900 text-sm font-semibold tracking-wide">{study.services}</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Market</span>
            </div>
            <p className="text-slate-900 text-sm font-semibold tracking-wide">{study.market}</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Timescale</span>
            </div>
            <p className="text-slate-900 text-sm font-semibold tracking-wide">{study.timescale}</p>
          </div>
        </div>

        <div className="mt-16 flex items-center gap-4 text-emerald-600 font-bold text-[13px] hover:text-emerald-500 transition-colors cursor-pointer group/link w-fit">
          <span className="tracking-[0.2em] uppercase">View Project Details</span>
          <ArrowUpRight className="w-5 h-5 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
        </div>
      </div>
    </div>
  );
};

export function EliteCaseStudy() {
  const [activeId, setActiveId] = useState(caseStudies[0].id);

  return (
    <section id="case-studies" className="relative py-48 bg-slate-50 scroll-mt-20 overflow-visible">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 overflow-visible">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr] gap-16 md:gap-32 overflow-visible">
          
          {/* Left Sticky Sidebar */}
          <div className="hidden md:block h-full overflow-visible">
            <div className="sticky top-[150px] z-20">
              <p className="text-emerald-600 text-[12px] font-bold uppercase tracking-[0.4em] mb-12 font-mono">04 — Stories</p>
              <div className="flex flex-col gap-2">
                {caseStudies.map((study) => (
                  <SidebarItem 
                    key={study.id} 
                    company={study.company} 
                    isActive={activeId === study.id} 
                    color={study.color}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Scroll Content */}
          <div className="relative">
             {/* Mobile Header */}
             <div className="md:hidden mb-24 px-4">
                <p className="text-emerald-600 text-[12px] font-bold uppercase tracking-[0.4em] mb-6 font-mono">04 — Stories</p>
                <h2 className="text-slate-900 text-[4rem] font-bold tracking-tighter leading-none">The<br/>Impact</h2>
             </div>

            {caseStudies.map((study) => (
              <Card 
                key={study.id} 
                study={study} 
                setActiveId={setActiveId} 
                isActive={activeId === study.id}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

