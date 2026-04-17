import React from "react";
import { cn } from "@/lib/utils";

interface GridBackgroundProps {
  className?: string;
  type?: "grid" | "dot";
  opacity?: number;
}

export const GridBackground: React.FC<GridBackgroundProps> = ({ 
  className, 
  type = "grid", 
  opacity = 0.04 
}) => {
  return (
    <div className={cn("absolute inset-0 pointer-events-none z-0 overflow-hidden", className)}>
      {type === "grid" ? (
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
            opacity: opacity,
          }}
        />
      ) : (
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
            opacity: opacity * 2,
          }}
        />
      )}
      {/* Dynamic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.1)_100%)]" />
    </div>
  );
};
