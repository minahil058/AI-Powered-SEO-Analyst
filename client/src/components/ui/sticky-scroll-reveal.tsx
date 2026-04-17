"use client";
import React, { useRef } from "react";
import { useScroll, motion, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export const StickyScroll = ({
  content,
  className,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
  className?: string;
}) => {
  const containerRef = useRef<any>(null);
  
  // Track scroll for the entire section container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const contentCount = content.length;
  
  // Smooth the scroll progress to avoid jitter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map progress to active index
  const activeCard = useTransform(smoothProgress, (p) => {
    return Math.min(Math.floor(p * contentCount), contentCount - 1);
  });

  return (
    <motion.div
      ref={containerRef}
      className={cn(
        "flex justify-center relative space-x-10 p-10 min-h-[200vh]",
        className
      )}
    >
      <div className="relative flex items-start px-4 w-full max-w-7xl mx-auto">
        {/* Left Content Column */}
        <div className="relative flex-1 py-20">
          {content.map((item, index) => (
            <div key={item.title + index} className="my-40 first:mt-0 last:mb-0 min-h-[40vh]">
              <motion.h2
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-2xl font-semibold text-slate-100"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-lg text-slate-400 max-w-sm mt-10"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
        </div>

        {/* Right Sticky Visuals */}
        <div className="hidden lg:block h-screen sticky top-0 w-[450px] overflow-hidden py-20">
           <div className="h-full w-full rounded-3xl bg-slate-900 overflow-hidden shadow-2xl border border-white/5">
              {content.map((item, index) => (
                <VisualItem 
                  key={index} 
                  index={index} 
                  activeIndex={activeCard} 
                  content={item.content} 
                />
              ))}
           </div>
        </div>
      </div>
    </motion.div>
  );
};

const VisualItem = ({ index, activeIndex, content }: any) => {
  const opacity = useTransform(activeIndex, (active: number) => {
    return active === index ? 1 : 0;
  });

  const scale = useTransform(activeIndex, (active: number) => {
    return active === index ? 1 : 0.8;
  });

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 h-full w-full flex items-center justify-center transition-all duration-500"
    >
      {content ?? null}
    </motion.div>
  );
};
