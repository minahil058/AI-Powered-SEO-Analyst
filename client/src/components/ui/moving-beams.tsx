"use client";
import React from "react";
import { motion } from "framer-motion";

interface BeamProps {
  delay?: number;
  duration?: number;
  color?: string;
  top?: string;
}

const Beam = ({ delay = 0, duration = 8, color = "rgba(163, 230, 71, 0.15)", top = "20%" }: BeamProps) => {
  return (
    <motion.div
      initial={{ x: "-120%", opacity: 0 }}
      animate={{ 
        x: "120%", 
        opacity: [0, 1, 1, 0] 
      }}
      transition={{ 
        duration, 
        repeat: Infinity, 
        delay, 
        ease: "linear" 
      }}
      className="absolute h-[1px] w-[40vw] pointer-events-none select-none blur-[2px]"
      style={{
        top,
        background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
        boxShadow: `0 0 20px ${color}`,
      }}
    />
  );
};

export const MovingBeams = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
      <Beam delay={0} duration={12} top="15%" color="rgba(163, 230, 71, 0.2)" />
      <Beam delay={4} duration={15} top="45%" color="rgba(34, 197, 94, 0.15)" />
      <Beam delay={8} duration={10} top="75%" color="rgba(163, 230, 71, 0.2)" />
      
      {/* Reverse Beams */}
      <motion.div
        initial={{ x: "120%", opacity: 0 }}
        animate={{ x: "-120%", opacity: [0, 0.5, 0.5, 0] }}
        transition={{ duration: 18, repeat: Infinity, delay: 2, ease: "linear" }}
        className="absolute h-[1px] w-[50vw] top-[30%] blur-[3px]"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(163, 230, 71, 0.1) 50%, transparent 100%)",
        }}
      />
    </div>
  );
};
