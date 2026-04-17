import { motion } from "framer-motion";

const logos = [
  {
    name: "Google Search",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
      </svg>
    ),
  },
  {
    name: "OpenAI",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#10a37f">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 3.99-2.9 6.06 6.06 0 0 0-.74-7.07zM13.26 22.5a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68V11.6l2.02 1.17a.07.07 0 0 1 .04.05v5.58A4.5 4.5 0 0 1 13.26 22.5zM3.6 18.38a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79A4.5 4.5 0 0 1 3.6 18.38zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L3.94 14A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.86-5.84-3.37 2.02-1.17a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.68zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.4.68zm1.1-2.37 2.6-1.5 2.61 1.5v3l-2.6 1.5-2.61-1.5z"/>
      </svg>
    ),
  },
  {
    name: "Playwright",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="10" fill="#2EAD33" opacity="0.15"/>
        <path d="M8 7l8 5-8 5V7z" fill="#2EAD33"/>
      </svg>
    ),
  },
  {
    name: "Schema.org",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect x="2" y="3" width="20" height="18" rx="2" fill="#e44d26" opacity="0.15"/>
        <path d="M7 8h10M7 12h7M7 16h5" stroke="#e44d26" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#3178C6">
        <rect x="0" y="0" width="24" height="24" rx="2" fill="#3178C6"/>
        <path d="M13.5 10.5h3v1.5h-1.5V18H13.5v-6H12V10.5h1.5zM9 10.5c1.65 0 3 1.35 3 3s-1.35 3-3 3H7.5V18H6v-7.5H9zm0 4.5c.825 0 1.5-.675 1.5-1.5S9.825 12 9 12H7.5v3H9z" fill="white"/>
      </svg>
    ),
  },
  {
    name: "React",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="2" fill="#61DAFB"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" fill="none"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" fill="none" transform="rotate(120 12 12)"/>
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <ellipse cx="12" cy="8" rx="8" ry="5" stroke="#336791" strokeWidth="1.5" fill="#336791" fillOpacity="0.1"/>
        <path d="M4 8v8c0 2.76 3.58 5 8 5s8-2.24 8-5V8" stroke="#336791" strokeWidth="1.5" fill="none"/>
        <path d="M4 12c0 2.76 3.58 5 8 5s8-2.24 8-5" stroke="#336791" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
  },
  {
    name: "Chromium",
    svg: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <circle cx="12" cy="12" r="4" fill="#4285F4"/>
        <path d="M12 2a10 10 0 0 1 8.66 5H12a5 5 0 0 0 0 10 5 5 0 0 0 4.33-2.5L20.78 19A10 10 0 1 1 12 2z" fill="#EA4335" fillOpacity="0.8"/>
        <path d="M3.22 8H12a5 5 0 0 1 4.33 2.5" stroke="#FBBC05" strokeWidth="1" fill="none"/>
      </svg>
    ),
  },
];

function LogoItem({ logo }: { logo: typeof logos[0] }) {
  return (
    <motion.div
      className="flex items-center gap-3 px-10 cursor-default select-none"
      initial={{ filter: "grayscale(100%)", opacity: 0.65 }}
      whileHover={{
        filter: "grayscale(0%)",
        opacity: 1,
        scale: 1.05,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      animate={{ filter: "grayscale(100%)", opacity: 0.65 }}
    >
      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
        {logo.svg}
      </div>
      <span className="text-zinc-900 font-semibold text-[14px] whitespace-nowrap tracking-tight" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        {logo.name}
      </span>
    </motion.div>
  );
}

export default function LogoMarquee() {
  const doubled = [...logos, ...logos];

  return (
    <div className="relative overflow-hidden py-10">
      {/* Fade — left (to white) */}
      <div
        className="absolute inset-y-0 left-0 w-28 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #ffffff 0%, transparent 100%)" }}
      />
      {/* Fade — right (to white) */}
      <div
        className="absolute inset-y-0 right-0 w-28 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #ffffff 0%, transparent 100%)" }}
      />

      {/* Scrolling track */}
      <div className="flex overflow-hidden">
        <div
          className="flex items-center"
          style={{ animation: "marquee-white 28s linear infinite", willChange: "transform" }}
        >
          {doubled.map((logo, i) => (
            <LogoItem key={`${logo.name}-${i}`} logo={logo} />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee-white {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
