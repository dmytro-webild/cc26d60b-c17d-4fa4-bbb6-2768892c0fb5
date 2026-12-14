import { motion, useScroll, useTransform } from "motion/react";

const CoffeeBeanSVG = ({ className = "w-6 h-8 text-accent/30" }: { className?: string }) => (
  <svg viewBox="0 0 40 50" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <ellipse cx="20" cy="25" rx="14" ry="20" />
    <path d="M 16 8 C 24 16, 16 32, 24 42" strokeLinecap="round" />
  </svg>
);

const CoffeeLeafSVG = ({ className = "w-8 h-10 text-accent/25" }: { className?: string }) => (
  <svg viewBox="0 0 50 60" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M 25 5 C 45 20, 45 45, 25 55 C 5 45, 5 20, 25 5 Z" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="25" y1="5" x2="25" y2="55" strokeWidth="1" strokeDasharray="3 3" />
    <path d="M 25 20 L 35 15 M 25 32 L 38 27 M 25 42 L 34 38" strokeWidth="1" opacity="0.6" />
    <path d="M 25 20 L 15 15 M 25 32 L 12 27 M 25 42 L 16 38" strokeWidth="1" opacity="0.6" />
  </svg>
);

const SteamWispSVG = ({ className = "w-6 h-12 text-accent/35" }: { className?: string }) => (
  <svg viewBox="0 0 30 60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
    <path d="M 15 55 C 5 42, 25 30, 15 18 C 5 8, 20 2, 15 0" />
  </svg>
);

export default function ParallaxFloatingElements() {
  const { scrollYProgress } = useScroll();

  // Layer 1: Slow speed parallax movement
  const yLayer1 = useTransform(scrollYProgress, [0, 1], ["0px", "-200px"]);
  // Layer 2: Medium speed parallax movement
  const yLayer2 = useTransform(scrollYProgress, [0, 1], ["0px", "-450px"]);
  // Layer 3: Fast speed parallax movement (foreground depth)
  const yLayer3 = useTransform(scrollYProgress, [0, 1], ["0px", "-800px"]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* LAYER 1 — Slow Parallax (Background Depth) */}
      <motion.div style={{ y: yLayer1 }} className="absolute inset-0">
        <div className="absolute top-[12%] left-[5%] rotate-12 scale-90 opacity-70">
          <CoffeeBeanSVG />
        </div>
        <div className="absolute top-[32%] right-[7%] -rotate-45 scale-75 opacity-60">
          <CoffeeLeafSVG />
        </div>
        <div className="absolute top-[58%] left-[8%] rotate-6 scale-90 opacity-50">
          <SteamWispSVG />
        </div>
        <div className="absolute top-[82%] right-[10%] rotate-30 scale-80 opacity-70">
          <CoffeeBeanSVG />
        </div>
      </motion.div>

      {/* LAYER 2 — Medium Parallax (Midground Depth) */}
      <motion.div style={{ y: yLayer2 }} className="absolute inset-0">
        <div className="absolute top-[22%] right-[15%] rotate-45 scale-110 opacity-75">
          <CoffeeBeanSVG className="w-8 h-10 text-accent/40" />
        </div>
        <div className="absolute top-[45%] left-[10%] -rotate-20 scale-100 opacity-65">
          <CoffeeLeafSVG className="w-10 h-12 text-accent/35" />
        </div>
        <div className="absolute top-[70%] right-[14%] rotate-15 scale-110 opacity-70">
          <SteamWispSVG className="w-8 h-14 text-accent/45" />
        </div>
        <div className="absolute top-[90%] left-[12%] -rotate-35 scale-95 opacity-60">
          <CoffeeBeanSVG className="w-7 h-9 text-accent/35" />
        </div>
      </motion.div>

      {/* LAYER 3 — Fast Parallax (Foreground Depth with soft atmospheric presence) */}
      <motion.div style={{ y: yLayer3 }} className="absolute inset-0">
        <div className="absolute top-[18%] left-[18%] -rotate-12 scale-125 blur-[0.5px] opacity-80">
          <CoffeeBeanSVG className="w-10 h-12 text-accent/45" />
        </div>
        <div className="absolute top-[52%] right-[5%] rotate-75 scale-130 blur-[0.8px] opacity-70">
          <CoffeeLeafSVG className="w-12 h-16 text-accent/40" />
        </div>
        <div className="absolute top-[78%] left-[6%] rotate-12 scale-125 blur-[0.5px] opacity-75">
          <SteamWispSVG className="w-10 h-16 text-accent/50" />
        </div>
      </motion.div>
    </div>
  );
}
