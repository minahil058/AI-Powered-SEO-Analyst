import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BlobConfig {
  x: string;
  y: string;
  size: string;
  color: string;
  duration: number;
}

const blobs: BlobConfig[] = [
  { x: "30%", y: "15%", size: "65vw", color: "rgba(20, 83, 45, 0.45)", duration: 25 },
  { x: "75%", y: "40%", size: "55vw", color: "rgba(132, 204, 22, 0.18)", duration: 30 },
  { x: "40%", y: "75%", size: "60vw", color: "rgba(21, 128, 61, 0.25)", duration: 28 },
  { x: "15%", y: "50%", size: "45vw", color: "rgba(163, 230, 53, 0.22)", duration: 35 },
];

export function AnimatedBlobs({ className }: { className?: string }) {
  return (
    <motion.div 
      className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}
      animate={{ filter: ["hue-rotate(0deg)", "hue-rotate(15deg)", "hue-rotate(-15deg)", "hue-rotate(0deg)"] }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[140px] will-change-transform"
          style={{
            left: blob.x,
            top: blob.y,
            width: blob.size,
            height: blob.size,
            background: blob.color,
          }}
          animate={{
            x: ["-5%", "5%", "0%", "-5%"],
            y: ["0%", "-8%", "5%", "0%"],
            scale: [1, 1.15, 0.9, 1],
            rotate: [0, 90, 180, 0],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30 mix-blend-multiply" />
    </motion.div>
  );
}
