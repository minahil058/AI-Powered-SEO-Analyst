import { motion, useMotionValue, useTransform, useSpring, useMotionTemplate, useScroll } from "framer-motion";
import { ReactLenis } from "@studio-freight/react-lenis";
import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { useRef, useState } from "react";
import LogoMarquee from "@/components/sections/LogoMarquee";
import { EliteCaseStudy } from "@/components/sections/EliteCaseStudy";
import { AnimatedBlobs } from "@/components/ui/animated-blobs";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { GridBackground } from "@/components/ui/grid-background";
import { MovingBeams } from "@/components/ui/moving-beams";
import { Spotlight } from "@/components/ui/spotlight";
import {
  BarChart4, ArrowRight, Zap, Globe, Code2, Shield, Clock, CheckCircle, ChevronRight,
  Search, Key, FileSearch, Settings, Sparkles, ArrowUpRight, Type, List, Copy, Link2, Activity, Target
} from "lucide-react";

/* ─── Masked Header Reveal ────────────────────────────────────────────── */
function MaskedReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "40%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.7, delay, ease: [0.19, 1, 0.22, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ─── Animated Light Leak ────────────────────────────────────────────── */
function LightLeak({ color = "rgba(190, 242, 100, 0.08)", top = "0%", left = "0%", scale = 1, rotate = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.3, 0.1, 0.4, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute pointer-events-none blur-[120px] rounded-full z-0"
      style={{
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        width: "60vw",
        height: "60vw",
        top,
        left,
        scale,
        rotate,
      }}
    />
  );
}

/* ─── Feature Card ────────────────────────────────────────────────────── */
function FeatureCard({
  icon, title, desc, theme = "dark"
}: { icon: React.ReactNode; title: string; desc: string; theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`group relative p-8 rounded-2xl border transition-all duration-500 overflow-hidden ${isDark
          ? "border-white/[0.06] bg-white/[0.01] backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.03]"
          : "border-slate-200 bg-white shadow-sm hover:border-lime-400/30 hover:shadow-xl hover:shadow-lime-400/5"
        }`}
    >
      {/* Glow */}
      <div className={`absolute -inset-1 bg-gradient-to-br from-[#a3e635]/0 via-transparent to-[#a3e635]/0 opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />

      <div className="relative z-10">
        <div className={`mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl border group-hover:scale-110 transition-all duration-500 ${isDark
            ? "bg-[#a3e635]/5 text-[#a3e635] border-[#a3e635]/10 group-hover:bg-[#a3e635]/10"
            : "bg-slate-50 text-lime-600 border-slate-100 group-hover:bg-lime-50"
          }`}>
          {icon}
        </div>
        <h3 className={`font-semibold text-[16px] mb-3 tracking-tight ${isDark ? "text-white" : "text-slate-950"}`}>{title}</h3>
        <p className={`text-[14px] leading-relaxed transition-colors duration-300 ${isDark ? "text-zinc-500 group-hover:text-zinc-400" : "text-slate-600 group-hover:text-slate-900"}`}>{desc}</p>
      </div>
    </motion.div>
  );
}

/* ─── Pipeline Step ───────────────────────────────────────────────────── */
function Step({ n, title, desc, theme = "dark" }: { n: string; title: string; desc: string; theme?: "light" | "dark" }) {
  const isDark = theme === "dark";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-3"
    >
      <span className="text-[#a3e635] font-mono text-sm font-bold">{n}</span>
      <h3 className={`font-semibold text-[16px] ${isDark ? "text-white" : "text-slate-950"}`}>{title}</h3>
      <p className={`text-[13px] leading-relaxed ${isDark ? "text-zinc-500" : "text-slate-600"}`}>{desc}</p>
    </motion.div>
  );
}

/* ─── Pricing Card ────────────────────────────────────────────────────── */
function PricingCard({
  tier, price, subtitle, features, highlight, billingCycle
}: { tier: string; price: string; subtitle: string; features: string[]; highlight?: boolean; billingCycle: "monthly" | "one-time" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative flex flex-col p-8 border transition-all duration-500 rounded-2xl ${highlight
        ? "border-[#a3e635] bg-slate-950 shadow-[0_0_50px_rgba(163,230,53,0.1)] scale-105 z-10"
        : "border-slate-200 bg-white"
        }`}
    >
      <div className="text-center mb-10">
        <p className={`text-[12px] font-bold mb-4 tracking-[0.2em] uppercase ${highlight ? "text-[#a3e635]" : "text-slate-400"}`}>
          {tier}
        </p>
        <p className={`text-[clamp(2.2rem,5vw,3rem)] font-semibold mb-2 tracking-tight leading-none ${highlight ? "text-white" : "text-slate-950"}`}>
          {price}<span className={`text-lg font-normal opacity-60`}>/{billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
        </p>
        <p className={`text-[13px] font-medium uppercase tracking-widest ${highlight ? "text-slate-500" : "text-slate-400"}`}>{subtitle}</p>
      </div>

      <ul className="space-y-4 mb-10">
        {features.map(f => (
          <li key={f} className={`flex items-center gap-4 text-[14px] ${highlight ? "text-slate-300" : "text-slate-600"}`}>
            <CheckCircle className={`w-4 h-4 shrink-0 ${highlight ? "text-[#a3e635]" : "text-lime-600"}`} />
            <span className="font-medium tracking-tight">
              {f}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <button className={`w-full py-4 font-bold text-[13px] border rounded-xl uppercase tracking-wider transition-all duration-300 ${highlight
          ? "bg-[#a3e635] border-[#a3e635] text-black hover:bg-[#bef264]"
          : "bg-transparent border-slate-200 text-slate-950 hover:bg-slate-50"
          }`}>
          Get Started
        </button>
      </div>
    </motion.div>
  );
}


/* ─── Testimonial Data ─────────────────────────────────────────────────── */
const testimonials = [
  { name: "Lisa Chen", role: "Head of Growth", company: "Innovative Software", avatar: "LC", quote: "AI SEO Analyst transformed our organic strategy completely. We saw a 3x increase in qualified leads within just 8 weeks of using their automated audit pipeline." },
  { name: "Mark Robinson", role: "Founder", company: "City Health Clinics", avatar: "MR", quote: "The professionalism and depth of analysis is unmatched. They not only improved our search rankings but educated our team on AEO best practices for voice search." },
  { name: "Sarah Thompson", role: "E-Commerce Director", company: "Trendy Store", avatar: "ST", quote: "Working with AI SEO Analyst transformed our online presence. Their GEO approach helped us become a top cited source in AI-generated product recommendations." },
  { name: "David Park", role: "VP Marketing", company: "CloudB2B", avatar: "DP", quote: "The JSON-LD automation alone saved us 40+ hours per month. Our schema markup is now perfectly structured and we're seeing rich results in Google Search." },
  { name: "Emma Wilson", role: "SEO Lead", company: "MediaGroup", avatar: "EW", quote: "The real-time progress tracking is incredible. We can watch every stage of the audit live and get actionable AI fixes immediately. A total game-changer." },
];

const testimonialsB = [
  { name: "James Carter", role: "CTO", company: "DevPlumbing Co.", avatar: "JC", quote: "We saw a 40% increase in our organic conversions after switching to AI SEO Analyst. Their team is genuinely passionate about our success." },
  { name: "Priya Sharma", role: "Digital Marketing Manager", company: "EduFirst Global", avatar: "PS", quote: "The AEO strategy they implemented captured 80% of featured snippets for our core educational queries. Students now find us across all AI-powered search engines." },
  { name: "Carlos Rivera", role: "Agency Owner", company: "Rank Masters", avatar: "CR", quote: "I manage 30+ client sites and the Agency plan is worth every penny. Automated crawling and bulk fixes that used to take days now take minutes." },
  { name: "Nina Johansson", role: "CMO", company: "NordicRetail", avatar: "NJ", quote: "GEO optimization was a foreign concept to us before AI SEO Analyst. Now our products appear in ChatGPT and Perplexity answers. The future of search is here." },
  { name: "Alex Kim", role: "Head of SEO", company: "FinTech Ventures", avatar: "AK", quote: "The 50+ technical check system caught issues our traditional tools completely missed. Canonical tag errors, thin content, and orphan pages — all fixed in one scan." },
];

/* ─── Testimonial Card ─────────────────────────────────────────────────── */
function TestimonialCard({ name, role, company, avatar, quote }: {
  name: string; role: string; company: string; avatar: string; quote: string;
}) {
  return (
    <div className="flex-shrink-0 w-[400px] p-7 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm hover:border-lime-400/20 hover:bg-white/[0.06] transition-all duration-500 group cursor-default">
      <div className="flex items-start gap-3 mb-5">
        {/* Avatar */}
        <div className="w-11 h-11 rounded-full bg-lime-400/10 border border-lime-400/20 flex items-center justify-center flex-shrink-0">
          <span className="text-lime-400 text-[11px] font-bold">{avatar}</span>
        </div>
        <div>
          <p className="text-white font-semibold text-[14px] leading-tight">{name}</p>
          <p className="text-zinc-500 text-[12px] mt-0.5">{role} · {company}</p>
        </div>
        {/* Quote mark */}
        <div className="ml-auto text-lime-400/30 text-4xl leading-none font-serif select-none">"</div>
      </div>
      <p className="text-zinc-400 text-[14px] leading-[1.7] group-hover:text-zinc-300 transition-colors duration-300">{quote}</p>
      {/* Star rating */}
      <div className="mt-5 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-lime-400 text-[12px]">★</span>
        ))}
      </div>
    </div>
  );
}


/* ─── Case Study Card ─────────────────────────────────────────────────── */
function CaseStudyCard({
  title, company, description, metric, index, category, progress
}: { title: string; company: string; description: string; metric: string; index: number; category: string; progress: any }) {
  // Each card is active for a specific range of the overall 0-1 progress
  const start = index * 0.2;
  const end = (index + 1) * 0.2;

  // Custom transforms for stacking effect
  const opacity = useTransform(progress, [start, start + 0.05, end - 0.05, end], [0, 1, 1, 0]);
  const scale = useTransform(progress, [start, start + 0.05, end - 0.05, end], [0.8, 1, 1, 0.9]);
  const y = useTransform(progress, [start, start + 0.05, end - 0.05, end], [60, 0, 0, -60]);

  return (
    <motion.div
      style={{ opacity, scale, y, zIndex: 10 + index }}
      className="absolute inset-0 flex flex-col justify-center"
    >
      <div className="relative p-12 rounded-[3rem] border border-white/10 bg-zinc-900/40 backdrop-blur-2xl group hover:border-lime-400/20 transition-all duration-700 shadow-2xl">
        <div className="flex flex-col gap-8">
          <div className="flex justify-between items-start">
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-lime-400 font-mono text-[11px] font-bold uppercase tracking-[0.3em]">Case Study / 0{index + 1}</span>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{category}</span>
              </div>
              <h3 className="text-white text-[clamp(2rem,5vw,3.2rem)] font-bold tracking-tight leading-[1.05]">{company}</h3>
            </div>
            <div className="bg-lime-400 text-black font-bold text-[11px] px-5 py-2.5 rounded-full shadow-[0_0_30px_rgba(190,242,100,0.25)] uppercase tracking-wider">
              {metric}
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-zinc-200 text-2xl font-semibold leading-snug max-w-2xl">
              {title}
            </p>
            <p className="text-zinc-500 text-base leading-[1.8] max-w-xl">
              {description}
            </p>
          </div>

          <div className="pt-8 flex items-center gap-3 text-white font-bold text-sm group-hover:text-lime-400 transition-all cursor-pointer">
            <span className="tracking-widest uppercase">Read Full Story</span>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-lime-400/50 group-hover:bg-lime-400/10 transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Service Card ────────────────────────────────────────────────────── */
function ServiceCard({
  n, title, desc, highlight, index, icon: Icon,
}: { n: string; title: string; desc: string; highlight?: boolean; index: number; icon: React.ElementType }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative p-8 rounded-2xl border transition-all duration-700 overflow-hidden h-full flex flex-col ${highlight
        ? "border-lime-400/30 bg-white/[0.04] shadow-[0_0_40px_rgba(190,242,100,0.12)]"
        : "border-white/[0.08] bg-white/[0.01] hover:border-white/20 hover:bg-white/[0.05]"
        }`}
    >
      {/* Gloss Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      <div className="relative z-10">
        <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-lime-400/5 text-lime-400 border border-lime-400/10 group-hover:scale-110 group-hover:bg-lime-400/10 transition-all duration-500">
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="text-white font-semibold text-[20px] mb-3 tracking-tight">{title}</h3>
        <p className="text-zinc-500 text-[14px] leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">{desc}</p>

        <div className="mt-8 flex items-center gap-2 text-[12px] font-bold text-lime-400 opacity-0 transform -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
          LEARN MORE <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Essentials Card ─────────────────────────────────────────────────── */
function EssentialsCard({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-6"
    >
      <span className="text-[#22c55e] font-sans text-[13px] font-bold tracking-[0.2em] uppercase">{n}</span>
      <h3 className="text-slate-950 font-semibold text-[32px] tracking-[-0.01em] leading-tight">{title}</h3>
      <div className="text-zinc-600 text-[16px] leading-[1.7]">
        {children}
      </div>
    </motion.div>
  );
}

/* ─── Process Step Item ───────────────────────────────────────────────── */
const processSteps = [
  {
    side: "right" as const,
    duration: "2 HOURS",
    title: "Discovery Phase",
    desc: "In this initial stage, we conduct a comprehensive analysis of your website, target audience, and industry landscape to understand your unique SEO needs and objectives.",
    checks: ["Conduct comprehensive site analysis", "Identify unique SEO needs and objectives"]
  },
  {
    side: "left" as const,
    duration: "1 WEEK",
    title: "Strategy Development",
    desc: "Based on the insights gathered during the discovery phase, we develop a tailored SEO strategy that outlines the specific tactics and keyword targets to achieve your goals.",
    checks: ["Create a tailored SEO strategy based on insights", "Outline keyword targets and technical fixes"]
  },
  {
    side: "right" as const,
    duration: "2 WEEKS",
    title: "Realization",
    desc: "With the strategy in place, we execute the planned SEO activities including on-page optimization, schema markup, and AI-generated content improvements.",
    checks: ["Execute SEO activities and AI fixers", "Monitor performance and adjust strategies"]
  },
  {
    side: "left" as const,
    duration: "1 WEEK",
    title: "Reporting & Analysis",
    desc: "Finally, we provide regular reports and analysis that highlight the progress of your SEO campaign, including key performance indicators, traffic trends, and ranking improvements.",
    checks: ["Provide regular reports on campaign progress", "Highlight key performance indicators and trends"]
  }
];

function ProcessStepItem({ step, index }: { step: typeof processSteps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 30%"]
  });

  // The connector segment above this node fills as this step enters view
  const connectorFill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // Node border turns green as this step enters view
  const nodeBorder = useTransform(scrollYProgress, [0, 0.4], ["#d4d4d8", "#22c55e"]);
  const nodeBg = useTransform(scrollYProgress, [0, 0.4], ["#ffffff", "#f0fdf4"]);

  return (
    <div
      ref={ref}
      className={`relative flex items-start min-h-[340px] pb-8 ${step.side === "right" ? "flex-row" : "flex-row-reverse"
        }`}
    >
      {/* Connector segment above THIS node — 120px, fills on scroll */}
      {index > 0 && (
        <div className="absolute left-1/2 -translate-x-1/2 top-0 -translate-y-full h-[120px] w-[2px] bg-zinc-100 overflow-hidden">
          <motion.div
            style={{ height: connectorFill }}
            className="w-full bg-[#22c55e] origin-top"
          />
        </div>
      )}

      {/* Circle node */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 z-10 -translate-y-[10px]">
        <motion.div
          style={{ borderColor: nodeBorder, backgroundColor: nodeBg }}
          className="w-5 h-5 rounded-full border-2 shadow-sm"
        />
      </div>

      {/* Text content */}
      <motion.div
        initial={{ opacity: 0, x: step.side === "right" ? 32 : -32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
        className={`w-[calc(50%-50px)] ${step.side === "right" ? "ml-auto pr-16" : "mr-auto pl-16"
          }`}
      >
        <p className="text-[#22c55e] text-[10px] font-bold uppercase tracking-[0.2em] mb-3 font-mono">{step.duration}</p>
        <h3 className="text-black text-[clamp(1.2rem,1.8vw,1.7rem)] font-semibold mb-4 tracking-tight leading-snug">{step.title}</h3>
        <p className="text-zinc-500 text-[15px] leading-[1.75] mb-6">{step.desc}</p>
        <div className="flex flex-col gap-3">
          {step.checks.map((c, ci) => (
            <div key={ci} className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full border border-[#22c55e] flex items-center justify-center flex-shrink-0">
                <div className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
              </div>
              <span className="text-zinc-600 text-[14px]">{c}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Spacer on opposite side */}
      <div className="w-[calc(50%-50px)]" />
    </div>
  );
}

export default function LandingPage() {
  const { user } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'one-time'>('monthly');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  // ── Scroll Tracking (for animations)
  const caseSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: caseScrollProgress } = useScroll({
    target: caseSectionRef,
    offset: ["start start", "end end"]
  });



  return (
    <ReactLenis root>
      <div className="relative min-h-screen bg-[#020617] text-white overflow-visible" style={{ fontFamily: "'Outfit', 'Inter', system-ui, sans-serif" }}>
      {/* Universal Pro Base Layer */}
      <div className="fixed inset-0 bg-[#020617] z-0" />

      <AnimatedBlobs className="opacity-40" />
      <MovingBeams />

      <div className="relative z-10 overflow-visible">

        {/* ── Glassmorphic Navbar ───────────────────────────────────── */}
        <header className="fixed top-0 inset-x-0 z-50">
          <nav className="mx-auto max-w-[1320px] mt-4 px-4">
            <div className="flex items-center justify-between px-6 py-3.5 rounded-2xl border border-white/10 bg-[#020617]/80 backdrop-blur-xl shadow-2xl">
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 bg-[#a3e635] rounded-lg flex items-center justify-center">
                  <BarChart4 className="w-4 h-4 text-black" />
                </div>
                <span className="font-semibold text-[15px] text-white tracking-tight">AI SEO Analyst</span>
              </div>

              {/* Links */}
              <div className="hidden md:flex items-center gap-8 text-[14px] text-zinc-400">
                <a href="#features" className="hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              </div>

              {/* CTA */}
              {user ? (
                <Link href="/dashboard">
                  <button className="flex items-center gap-2 bg-[#a3e635] hover:bg-[#bef264] text-black text-[13px] font-semibold px-4 py-2 rounded-xl transition-colors">
                    Dashboard <ChevronRight className="w-4 h-4" />
                  </button>
                </Link>
              ) : (
                <a href="/api/login">
                  <button className="flex items-center gap-2 bg-[#a3e635] hover:bg-[#bef264] text-black text-[13px] font-semibold px-4 py-2 rounded-xl transition-colors">
                    Log in <ChevronRight className="w-4 h-4" />
                  </button>
                </a>
              )}
            </div>
          </nav>
        </header>

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pt-28 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-4xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-lime-400/10 border border-lime-400/20 text-lime-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
              AI-Powered SEO Intelligence
            </div>

            {/* Headline */}
            <MaskedReveal>
              <h1 className="text-[clamp(2.5rem,7vw,6.2rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-white mb-8">
                Master Your Search<br />
                <span className="text-[#a3e635]">Presence with AI.</span>
              </h1>
            </MaskedReveal>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-zinc-400 text-[clamp(0.95rem,1.2vw,1.05rem)] leading-relaxed mb-10 max-w-lg mx-auto font-medium"
            >
              High-fidelity site crawling with <span className="text-white">Playwright</span> · Real-time SEO audits with{" "}
              <span className="text-white">GPT-5-mini</span> · Auto-generated JSON-LD fixes ready to ship.
            </motion.p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {user ? (
                <Link href="/dashboard">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2.5 bg-[#a3e635] hover:bg-[#bef264] text-black font-semibold text-[16px] px-8 py-4 rounded-xl transition-colors"
                    style={{ boxShadow: "0 0 40px rgba(163,230,53,0.35)" }}
                  >
                    Go to Dashboard <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
              ) : (
                <a href="/api/login">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2.5 bg-[#a3e635] hover:bg-[#bef264] text-black font-semibold text-[16px] px-8 py-4 rounded-xl transition-colors"
                    style={{ boxShadow: "0 0 40px rgba(163,230,53,0.35)" }}
                  >
                    Get Started Free <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </a>
              )}
              <a href="#features">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-2 border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white text-[15px] px-7 py-4 rounded-xl transition-all"
                >
                  See how it works
                </motion.button>
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-zinc-500 text-[13px]">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-lime-400" /> 10 free credits</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-lime-400" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-lime-400" /> Failed audits auto-refunded</span>
            </div>
          </motion.div>
        </section>

        {/* ── About Us (Introduction) ─────────────────────────── */}
        <section id="about" className="bg-white pt-24 pb-20 border-t border-slate-100 relative z-10 overflow-hidden text-slate-900 scroll-mt-0">
          <GridBackground type="dot" opacity={0.05} className="text-slate-200" />

          <div className="max-w-[1320px] mx-auto px-10 relative z-10">
            <p className="text-[17px] font-semibold uppercase tracking-[0.4em] text-lime-600 mb-6 font-mono">
              / 01. Introduction
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-[58%_42%] gap-20 pb-24">
              <MaskedReveal>
                <h2 className="text-slate-950 leading-[0.95] tracking-[-0.05em] pr-16 font-semibold"
                  style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.4rem)" }}>
                  Who we are:<br />
                  Our story and<br />
                  mission
                </h2>
              </MaskedReveal>

              {/* RIGHT — body paragraphs */}
              <div className="flex flex-col gap-6 pt-2">
                {[
                  "In a digital landscape where search visibility is paramount, AI SEO Analyst was born out of a passion for guiding businesses toward measurable online growth. We believe every website deserves the same AI intelligence that enterprise teams use.",
                  "Our story begins with a focused engineering team united by a shared vision: to revolutionize how brands understand their search presence. Powered by Playwright and GPT-5-mini, we built a pipeline that crawls, analyzes, and fixes your site automatically."
                ].map((text, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 + (i * 0.15) }}
                    className="text-[16px] leading-[1.8] text-zinc-700"
                  >
                    {text}
                  </motion.p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Partnership & Certification ────────────────────────── */}
        <section className="bg-white py-16 border-t border-zinc-100 relative z-10">
          <div className="max-w-[1320px] mx-auto px-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[15px] font-bold uppercase tracking-[0.25em] text-zinc-400 mb-12"
            >
              Partnership & Certification
            </motion.p>

            <LogoMarquee />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex justify-end pt-16"
            >
              <p className="text-[14px] leading-relaxed text-zinc-400 max-w-[440px] font-medium text-right">
                Our technology is built on industry-leading infrastructure — Google's indexing standards, OpenAI's language models, Microsoft's Playwright engine, and W3C's Schema.org specification.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── Services (Capabilities) ──────────────────────────────── */}
        <section id="services" className="bg-[#020617] relative pt-24 pb-28 border-y border-white/5 overflow-hidden scroll-mt-0">
          <GridBackground type="grid" opacity={0.03} className="text-slate-500" />

          <div className="max-w-[1320px] mx-auto px-10 relative z-10">

            {/* Header */}
            <div className="mb-8">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[17px] font-semibold uppercase tracking-[0.4em] text-[#a3e635] mb-4 font-mono"
              >
                / 02. Capabilities
              </motion.p>
              <MaskedReveal>
                <h2
                  className="text-white leading-[1.02] tracking-[-0.05em] font-semibold" style={{ fontSize: "clamp(3.5rem, 8vw, 6rem)" }}
                >
                  Precision tools for<br />
                  <span className="text-zinc-400">peak performance.</span>
                </h2>
              </MaskedReveal>
            </div>

            {/* Matrix — SYMMETRIC 3-COL GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard n="1" title="On-Page Optimization" index={0} icon={Search}
                desc="Enhance content structure and meta-signals. We optimize every tag for maximum relevance and engagement." />

              <ServiceCard n="2" title="Keyword Intelligence" index={1} icon={Key}
                desc="Identify high-intent targets."
                highlight />

              <ServiceCard n="3" title="Deep Site Audits" index={2} icon={FileSearch}
                desc="Browser-based crawling with Playwright." />

              <ServiceCard n="4" title="Technical SEO Framework" index={3} icon={Settings}
                desc="Evaluate technical health and deploy AI-generated JSON-LD patches automatically to your production environment." />

              <ServiceCard n="5" title="AI Content Authority" index={4} icon={Sparkles}
                desc="Semantic content planning for dominance." />
            </div>
          </div>
        </section>

        {/* ── Features (Core Stack) ─────────────────────────── */}
        <section id="features" className="bg-slate-50 pt-24 pb-28 border-t border-slate-200 relative z-10 overflow-hidden scroll-mt-0">
          <GridBackground type="dot" opacity={0.06} className="text-slate-300" />

          <div className="max-w-6xl mx-auto px-10 relative z-10">
            <div className="mb-10">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lime-600 text-[17px] font-semibold uppercase tracking-[0.4em] mb-4 font-mono"
              >
                / 03. Core Stack
              </motion.p>
              <MaskedReveal>
                <h2 className="text-slate-950 text-[clamp(2.8rem,6vw,5rem)] font-semibold tracking-[-0.05em] leading-[1.02]">
                  Everything you need to<br />
                  <span className="text-slate-400 font-medium">dominate the SERPs.</span>
                </h2>
              </MaskedReveal>
            </div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <FeatureCard theme="light" icon={<Globe className="w-5 h-5" />} title="Playwright Crawling"
                desc="Headless Chromium renders your pages exactly as Google does — extracting every meta tag and schema element." />
              <FeatureCard theme="light" icon={<Zap className="w-5 h-5" />} title="AI JSON-LD Fixes"
                desc="GPT-5-mini generates valid Schema.org markup for WebPage, Article, and Product types. Ready to ship." />
              <FeatureCard theme="light" icon={<BarChart4 className="w-5 h-5" />} title="Credit Infrastructure"
                desc="Scale with Pro or Agency plans. Failed audits are automatically refunded based on our fair-use policy." />
              <FeatureCard theme="light" icon={<Code2 className="w-5 h-5" />} title="50+ Technical Checks"
                desc="Detect thin content, duplicate titles, missing canonicals, and broken internal links in one automated pass." />
              <FeatureCard theme="light" icon={<Clock className="w-5 h-5" />} title="Real-time Pipelines"
                desc="Watch every audit stage live: Queued → Crawling → Analyzing → AI Fixing → Saved." />
              <FeatureCard theme="light" icon={<Shield className="w-5 h-5" />} title="Enterprise Security"
                desc="Passport.js auth, admin dashboards, and per-user rate limiting protect every mission-critical request." />
            </motion.div>
          </div>
        </section>


        {/* ── Elite Case Studies Section ───────────────────────────── */}
        <EliteCaseStudy />


        {/* ── Testimonials ──────────────────────────────────────────── */}
        <section id="testimonials" className="relative py-24 overflow-hidden scroll-mt-20">

          {/* ── Animated Mesh / Aurora Background ── */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Large central orb */}
            <motion.div
              animate={{ scale: [1, 1.15, 0.95, 1], rotate: [0, 15, -10, 0] }}
              transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full"
              style={{ background: "radial-gradient(ellipse, rgba(74,222,128,0.08) 0%, rgba(22,101,52,0.06) 40%, transparent 70%)", filter: "blur(80px)" }}
            />
            {/* Top-left accent */}
            <motion.div
              animate={{ x: [-20, 30, -10, -20], y: [0, -20, 10, 0], scale: [1, 1.1, 0.9, 1] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-24 -left-24 w-[500px] h-[500px] rounded-full"
              style={{ background: "radial-gradient(ellipse, rgba(190,242,100,0.07) 0%, transparent 65%)", filter: "blur(60px)" }}
            />
            {/* Bottom-right accent */}
            <motion.div
              animate={{ x: [10, -20, 5, 10], y: [0, 15, -10, 0], scale: [0.95, 1.08, 1, 0.95] }}
              transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
              className="absolute -bottom-24 -right-24 w-[450px] h-[450px] rounded-full"
              style={{ background: "radial-gradient(ellipse, rgba(34,197,94,0.09) 0%, transparent 65%)", filter: "blur(70px)" }}
            />
            {/* Subtle grid overlay */}
            <div className="absolute inset-0" style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
              backgroundSize: "80px 80px"
            }} />
          </div>

          <div className="relative z-10">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-center px-4 mb-12"
            >
              <p className="text-[#a3e635] text-[17px] font-semibold uppercase tracking-[0.4em] mb-4 font-mono">/ 05. Testimonials</p>
              <MaskedReveal>
                <h2 className="text-white text-[clamp(2.8rem,5.5vw,4.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] max-w-4xl mx-auto">
                  What our clients are saying:<br />
                  <span className="text-zinc-300 font-medium">insights from those we've served.</span>
                </h2>
              </MaskedReveal>
            </motion.div>

            {/* Row 1 — scrolls LEFT */}
            <div className="relative overflow-hidden mb-6">
              <div className="flex gap-6 w-max animate-marquee">
                {[...testimonials, ...testimonials].map((t, i) => (
                  <TestimonialCard key={i} {...t} />
                ))}
              </div>
              {/* Edge fades */}
              <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10" />
            </div>

            {/* Row 2 — scrolls RIGHT */}
            <div className="relative overflow-hidden">
              <div className="flex gap-6 w-max animate-marquee-reverse">
                {[...testimonialsB, ...testimonialsB].map((t, i) => (
                  <TestimonialCard key={i} {...t} />
                ))}
              </div>
              <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10" />
            </div>
          </div>
        </section>

        {/* ── Process ───────────────────────────────────────────────── */}
        <section id="process" className="bg-white text-black py-32 px-4 relative overflow-hidden">
          <div className="max-w-[1100px] mx-auto">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-14"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400 mb-5 font-mono">Process</p>
              <MaskedReveal>
                <h2 className="text-black text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-[1.05] tracking-tight max-w-2xl">
                  The project life cycle delineates the<br />
                  <span className="text-zinc-400 font-medium">pivotal phases we traverse</span>
                </h2>
              </MaskedReveal>
            </motion.div>

            {/* Timeline */}
            <div className="relative pt-10">
              {processSteps.map((step, i) => (
                <ProcessStepItem key={i} step={step} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Pipeline ─────────────────────────────────────────────── */}
        <section id="how-it-works" className="py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-14"
            >
              <p className="text-lime-400 text-xs font-semibold uppercase tracking-[0.2em] mb-3">The Intelligence Pipeline</p>
              <h2 className="text-white text-[clamp(1.8rem,3vw,2.8rem)] font-bold tracking-tight">4 stages. One complete picture.</h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/[0.07] pt-10">
              <Step n="01" title="Crawl" desc="Playwright visits up to 20 pages, respects robots.txt, and extracts raw SEO signals from fully rendered HTML." />
              <Step n="02" title="Analyze" desc="50+ rule-based checks across meta tags, content quality, internal linking, and technical SEO factors." />
              <Step n="03" title="AI Fixer" desc="GPT reads per-page issues and returns optimized titles, meta descriptions, H1s, and JSON-LD blocks." />
              <Step n="04" title="Score" desc="Weighted category scores (Meta, Content, Performance, Technical) are calculated and persisted for history." />
            </div>
          </div>
        </section>

        {/* ── JSON-LD Preview ──────────────────────────────────────── */}
        <section className="py-24 px-4 bg-slate-50 border-y border-slate-200 relative z-10">
          <GridBackground type="dot" opacity={0.05} className="text-slate-300" />

          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lime-600 text-[13px] font-semibold uppercase tracking-[0.4em] mb-6 font-mono">/ 05. AI Output</p>
              <h2 className="text-slate-950 text-[clamp(1.8rem,3vw,2.6rem)] font-semibold tracking-tight mb-5">
                Schema markup,<br />
                <span className="text-slate-400">generated instantly.</span>
              </h2>
              <div className="space-y-3 mb-8 max-w-sm">
                {["Entity-aware: WebPage, Article, Product", "schema.org compliant & Google validated", "Copy-paste ready for any CMS"].map(t => (
                  <div key={t} className="flex items-center gap-3 text-slate-600 text-[14px]">
                    <CheckCircle className="w-4 h-4 text-lime-600 shrink-0" /> {t}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-[#a3e635]/10 blur-2xl rounded-3xl" />
              <div className="relative rounded-2xl border border-white/10 bg-zinc-900/80 overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.07] bg-white/[0.03]">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-zinc-500 text-xs font-mono">generated-schema.json</span>
                  <span className="bg-[#a3e635] text-black text-[10px] font-bold px-2 py-0.5 rounded">AI VALIDATED</span>
                </div>
                <pre className="text-[#a3e635] text-[12px] font-mono p-6 leading-relaxed overflow-x-auto">{`{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "AI SEO Analyst — Free Audit",
  "description": "Full Playwright-powered SEO audit
    with real-time AI-generated fixes.",
  "mainEntity": {
    "@type": "SoftwareApplication",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  }
}`}</pre>
              </div>
            </motion.div>
          </div>
        </section>
        <section id="pricing" className="py-48 relative overflow-hidden bg-white border-t border-slate-100">
          <GridBackground type="grid" opacity={0.05} className="text-slate-200" />

          <div className="max-w-[1320px] mx-auto px-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-zinc-400 text-[17px] font-semibold uppercase tracking-[0.4em] mb-6 font-mono">/ 06. Pricing</p>
              <MaskedReveal>
                <h2 className="text-slate-950 text-[clamp(2.8rem,5.5vw,4.6rem)] font-semibold tracking-[-0.05em] leading-[1.02] max-w-4xl mx-auto mb-10">
                  Flexible pricing packages to suit<br />
                  <span className="text-slate-400 font-medium">every business scale.</span>
                </h2>
              </MaskedReveal>

              {/* Monthly / One-time Toggle — Square Box Style */}
              <div className="flex items-center justify-center">
                <div className="inline-flex p-1 bg-slate-50 border border-slate-200">
                  <button
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-10 py-3 text-xs font-semibold transition-all ${billingCycle === 'monthly' ? 'bg-white text-black shadow-sm' : 'text-slate-400 hover:text-slate-600'
                      }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => setBillingCycle('one-time')}
                    className={`px-10 py-3 text-xs font-semibold transition-all ${billingCycle === 'one-time' ? 'bg-white text-black shadow-sm' : 'text-slate-400 hover:text-slate-600'
                      }`}
                  >
                    One-time
                  </button>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <PricingCard
                tier="Basic"
                price={billingCycle === 'monthly' ? "$1800" : "$19,500"}
                subtitle="40 hours per month"
                billingCycle={billingCycle}
                features={["Keyword Research", "Link Building", "Analytics Insights", "Dedicated Project Manager", "Website Scanning", "Urgent tasks"]}
              />
              <PricingCard
                tier="Standard"
                price={billingCycle === 'monthly' ? "$3200" : "$35,000"}
                subtitle="80 hours per month"
                highlight
                billingCycle={billingCycle}
                features={["Keyword Research", "Link Building", "Analytics Insights", "Dedicated Project Manager", "Website Scanning", "Urgent tasks"]}
              />
              <PricingCard
                tier="Premium"
                price={billingCycle === 'monthly' ? "$5600" : "$62,000"}
                subtitle="160 hours per month"
                billingCycle={billingCycle}
                features={["Keyword Research", "Link Building", "Analytics Insights", "Dedicated Project Manager", "Website Scanning", "Urgent tasks"]}
              />
            </div>
          </div>
        </section>

        {/* ── Essentials ────────────────────────────────────────────── */}
        <section id="essentials" className="py-24 relative overflow-hidden bg-white scroll-mt-20">
          {/* Light Leak Orbs for Depth */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
            <LightLeak top="-20%" left="-10%" color="rgba(34, 197, 94, 0.03)" scale={1.5} />
            <LightLeak top="40%" left="60%" color="rgba(190, 242, 100, 0.02)" scale={1.8} />
          </div>

          <div className="max-w-[1320px] mx-auto px-10 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-zinc-400 text-[17px] font-semibold uppercase tracking-[0.4em] mb-6 font-mono">/ 07. Essentials</p>
              <h2 className="text-slate-950 text-[clamp(2.8rem,6vw,5rem)] font-semibold tracking-tight leading-[1.05] max-w-5xl mx-auto">
                Collaboration essentials:<br />
                <span className="text-slate-400 font-medium">everything you need to know.</span>
              </h2>
            </motion.div>

            <div className="space-y-32">
              {/* Row 1: 3 Items */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-20 gap-y-16">
                <EssentialsCard n="E / 1" title="Collaboration Essentials">
                  Discover essential <strong className="text-zinc-950 font-bold">tools</strong> and <strong className="text-zinc-950 font-bold">strategies</strong> that drive effective teamwork, ensuring everyone is aligned and working toward common goals.
                </EssentialsCard>
                <EssentialsCard n="E / 2" title="Teamwork Toolkit">
                  Explore a comprehensive collection of <strong className="text-zinc-950 font-bold">key resources</strong> specifically designed to enhance collaboration and boost overall productivity within your team.
                </EssentialsCard>
                <EssentialsCard n="E / 3" title="Collaboration Insights">
                  Learn <strong className="text-zinc-950 font-bold">best practices</strong> and innovative approaches to foster a thriving collaborative environment, enabling your team to share ideas freely.
                </EssentialsCard>
              </div>

              {/* Row 2: 2 Items centered */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-20 gap-y-16">
                <EssentialsCard n="E / 4" title="Essential Resources">
                  Find must-have tools and techniques that streamline team <strong className="text-zinc-950 font-bold">communication</strong> and optimize project <strong className="text-zinc-950 font-bold">workflows</strong>, helping you manage tasks more efficiently.
                </EssentialsCard>
                <EssentialsCard n="E / 5" title="Collaborative Strategies">
                  Uncover strategies that empower you to build a <strong className="text-zinc-950 font-bold">cohesive</strong> and <strong className="text-zinc-950 font-bold">highly productive team</strong> dynamic, promoting trust and cooperation among all members.
                </EssentialsCard>
              </div>
            </div>
          </div>
        </section>

        {/* ── Contact Section ───────────────────────────────────────── */}
        <section id="contact" className="relative py-28 border-t border-white/5 overflow-hidden scroll-mt-20">
          <div className="absolute inset-0 bg-[#020617] z-0" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-[#010806] to-[#020a08] z-0" />
          
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#a3e635" />
          <LightLeak top="0%" left="30%" color="rgba(190, 242, 100, 0.08)" scale={1.8} />

          <div className="max-w-6xl mx-auto px-10 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              {/* Text Area */}
              <div className="space-y-8">
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-[#a3e635] text-[17px] font-semibold uppercase tracking-[0.4em] font-mono"
                >
                  / 08. Get in touch
                </motion.p>
                <MaskedReveal>
                  <h2 className="text-white text-[clamp(2.5rem,5.5vw,4.5rem)] font-semibold tracking-tight leading-[1.02]">
                    Let's talk about your<br />
                    <span className="text-zinc-500">search presence.</span>
                  </h2>
                </MaskedReveal>
                <motion.p
                   initial={{ opacity: 0, y: 15 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.2 }}
                   className="text-zinc-400 text-lg leading-relaxed max-w-md font-medium"
                >
                  Ready to dominate the SERPs with AI-powered SEO? Our team is standing by to help you scale your organic visibility.
                </motion.p>

                {/* Trust info */}
                <div className="pt-8 flex flex-wrap gap-8">
                   <div className="flex flex-col gap-1">
                      <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Email us</span>
                      <span className="text-white font-medium">hello@aiseoanalyst.com</span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Office</span>
                      <span className="text-white font-medium">San Francisco, CA</span>
                   </div>
                </div>
              </div>

              {/* Form Area */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative p-10 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-2xl shadow-2xl overflow-hidden"
              >
                {/* Glow behind form */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-lime-400/5 blur-[80px] rounded-full pointer-events-none" />

                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-20 space-y-6"
                  >
                    <div className="w-20 h-20 bg-lime-400/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-lime-400/20">
                       <CheckCircle className="w-10 h-10 text-lime-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Message Sent!</h3>
                    <p className="text-zinc-400">Thanks for reaching out. Our SEO specialists will get back to you within 24 hours.</p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-[#a3e635] text-sm font-bold uppercase tracking-widest pt-4 hover:text-[#bef264] transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest ml-1">Your Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="John Doe"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a3e635]/50 focus:bg-white/[0.05] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest ml-1">Work Email</label>
                        <input 
                          required
                          type="email" 
                          placeholder="john@company.com"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a3e635]/50 focus:bg-white/[0.05] transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest ml-1">Subject</label>
                      <select className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-[#a3e635]/50 focus:bg-white/[0.05] transition-all appearance-none cursor-pointer">
                        <option className="bg-[#020617] text-white">General Inquiry</option>
                        <option className="bg-[#020617] text-white">Technical Audit</option>
                        <option className="bg-[#020617] text-white">AI Content Strategy</option>
                        <option className="bg-[#020617] text-white">Custom Plan</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-zinc-500 text-[11px] font-bold uppercase tracking-widest ml-1">Message</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Tell us about your SEO goals..."
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#a3e635]/50 focus:bg-white/[0.05] transition-all resize-none"
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={formLoading}
                      className="w-full py-5 bg-[#a3e635] hover:bg-[#bef264] text-black font-bold text-xs uppercase tracking-[0.2em] rounded-xl transition-all shadow-[0_0_30px_rgba(163,230,53,0.15)] disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {formLoading ? (
                        <>
                           <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                           Sending...
                        </>
                      ) : (
                        "Initiate Consultation"
                      )}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Let's Talk Bar ── */}
        <section className="bg-white py-16 px-6 sm:px-12 border-y border-slate-100 relative z-20">
          <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
            <p className="text-slate-900 text-lg sm:text-2xl font-medium max-w-3xl leading-snug">
              Stay updated on our latest developments, insights, and opportunities by following us on LinkedIn.
            </p>
            <button className="whitespace-nowrap border border-slate-900 px-12 py-5 text-[15px] font-bold uppercase tracking-widest text-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-300">
              Let's talk
            </button>
          </div>
        </section>
        <footer className="relative border-t border-white/[0.06] bg-[#020617] pt-20 pb-10 px-4 overflow-hidden scroll-mt-32">
          {/* Subtle Glow */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-lime-400/5 blur-[120px] rounded-full pointer-events-none opacity-40" />

          <div className="max-w-[1320px] mx-auto relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 pb-20">
              {/* Brand Column */}
              <div className="col-span-2">
                <div className="flex items-center gap-2.5 mb-6">
                  <div className="w-8 h-8 bg-[#a3e635] rounded-xl flex items-center justify-center">
                    <BarChart4 className="w-4.5 h-4.5 text-black" />
                  </div>
                  <span className="text-white font-bold text-[18px] tracking-tight">AI SEO Analyst</span>
                </div>
                <p className="text-zinc-500 text-[14px] leading-relaxed max-w-xs mb-8">
                  Supercharging search visibility with high-fidelity Playwright crawling and GPT-5-mini intelligence. Built for the future of search.
                </p>
                <div className="flex gap-4">
                  {/* Mock Social Icons */}
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-[#a3e635]/50 hover:bg-[#a3e635]/5 transition-all cursor-pointer">
                      <Globe className="w-4 h-4 text-zinc-400" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product */}
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-[13px] uppercase tracking-widest">Platform</h4>
                <div className="flex flex-col gap-4 text-[14px] text-zinc-500 font-medium font-sans">
                  <a href="#features" className="hover:text-white transition-colors">Core Stack</a>
                  <a href="#services" className="hover:text-white transition-colors">Capabilities</a>
                  <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                </div>
              </div>

              {/* Company */}
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-[13px] uppercase tracking-widest">Company</h4>
                <div className="flex flex-col gap-4 text-[14px] text-zinc-500 font-medium font-sans">
                  <a href="#about" className="hover:text-white transition-colors">About Us</a>
                  <a href="#" className="hover:text-white transition-colors">Case Studies</a>
                  <a href="#" className="hover:text-white transition-colors">Careers</a>
                </div>
              </div>

              {/* Resources */}
              <div className="flex flex-col gap-6">
                <h4 className="text-white font-bold text-[13px] uppercase tracking-widest">Resources</h4>
                <div className="flex flex-col gap-4 text-[14px] text-zinc-500 font-medium font-sans">
                  <a href="#" className="hover:text-white transition-colors">Documentation</a>
                  <a href="#" className="hover:text-white transition-colors">API Status</a>
                  <a href="#" className="hover:text-white transition-colors">Community</a>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="border-t border-white/[0.06] pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <p className="text-zinc-600 text-[13px] font-medium font-sans">
                &copy; {new Date().getFullYear()} AI SEO Analyst. All rights reserved. Built with precision for the AI era.
              </p>
              <div className="flex gap-8 text-[12px] font-bold text-zinc-500 uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Security</a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
    </ReactLenis>
  );
}
