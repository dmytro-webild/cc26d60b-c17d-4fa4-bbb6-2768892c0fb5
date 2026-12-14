import { motion, useScroll, useTransform } from "motion/react";

export default function PinnedScrollIllustration() {
  const { scrollYProgress } = useScroll();

  // Coffee Bag: active during The Bean section (~12% to ~38%)
  const opacityBag = useTransform(scrollYProgress, [0.08, 0.16, 0.34, 0.40], [0, 0.85, 0.85, 0]);
  const scaleBag = useTransform(scrollYProgress, [0.08, 0.24, 0.40], [0.85, 1, 1.1]);

  // Pour-over Cone: active during The Ritual section (~38% to ~64%)
  const opacityCone = useTransform(scrollYProgress, [0.36, 0.44, 0.60, 0.66], [0, 0.85, 0.85, 0]);
  const scaleCone = useTransform(scrollYProgress, [0.36, 0.50, 0.66], [0.85, 1, 1.1]);

  // Ceramic Cup: active before/during the shop section (~64% to ~88%)
  const opacityCup = useTransform(scrollYProgress, [0.62, 0.70, 0.84, 0.90], [0, 0.85, 0.85, 0]);
  const scaleCup = useTransform(scrollYProgress, [0.62, 0.76, 0.90], [0.85, 1, 1.1]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden"
    >
      {/* 1. Coffee Bag Line Art */}
      <motion.div
        style={{ opacity: opacityBag, scale: scaleBag }}
        className="absolute flex flex-col items-center justify-center text-accent/40"
      >
        <svg
          width="240"
          height="280"
          viewBox="0 0 120 140"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-48 h-56 sm:w-64 sm:h-72 drop-shadow-sm"
        >
          {/* Folded Top & Seal */}
          <path d="M 30 20 L 90 20 L 85 30 L 35 30 Z" />
          <line x1="25" y1="20" x2="95" y2="20" strokeWidth="2" />
          {/* Main Bag Body */}
          <path d="M 35 30 L 25 120 C 25 125, 30 128, 38 128 L 82 128 C 90 128, 95 125, 95 120 L 85 30 Z" />
          {/* Front Label Outline */}
          <rect x="42" y="48" width="36" height="52" rx="4" strokeDasharray="3 3" />
          {/* Minimal Bean Motif on Bag */}
          <ellipse cx="60" cy="74" rx="7" ry="10" transform="rotate(-15 60 74)" />
          <path d="M 57 66 C 62 70, 58 78, 63 82" />
          {/* Stamp Text Line */}
          <line x1="48" y1="108" x2="72" y2="108" strokeWidth="1" />
        </svg>
        <span className="mt-2 text-xs font-sans font-semibold tracking-widest uppercase text-accent/70">01 — The Bean</span>
      </motion.div>

      {/* 2. Pour-over Cone Line Art */}
      <motion.div
        style={{ opacity: opacityCone, scale: scaleCone }}
        className="absolute flex flex-col items-center justify-center text-accent/40"
      >
        <svg
          width="240"
          height="280"
          viewBox="0 0 120 140"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-48 h-56 sm:w-64 sm:h-72 drop-shadow-sm"
        >
          {/* V60 Cone Top Rim */}
          <ellipse cx="60" cy="30" rx="38" ry="10" />
          {/* Cone Body */}
          <path d="M 22 30 L 48 85 L 72 85 L 98 30" />
          {/* Interior Spiral Ridge Lines */}
          <path d="M 32 36 C 45 42, 50 65, 52 82" strokeWidth="1" opacity="0.6" />
          <path d="M 88 36 C 75 42, 70 65, 68 82" strokeWidth="1" opacity="0.6" />
          <path d="M 60 40 L 60 84" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
          {/* Glass Carafe / Server Below */}
          <path d="M 44 92 C 30 102, 28 122, 36 128 L 84 128 C 92 122, 90 102, 76 92 Z" />
          {/* Carafe Neck Ring */}
          <line x1="42" y1="92" x2="78" y2="92" strokeWidth="2" />
          {/* Steam & Drip */}
          <path d="M 60 86 L 60 98" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M 45 20 C 43 14, 49 10, 47 4" opacity="0.5" />
          <path d="M 60 18 C 58 12, 64 8, 62 2" opacity="0.7" />
          <path d="M 75 20 C 73 14, 79 10, 77 4" opacity="0.5" />
        </svg>
        <span className="mt-2 text-xs font-sans font-semibold tracking-widest uppercase text-accent/70">02 — The Ritual</span>
      </motion.div>

      {/* 3. Ceramic Cup Line Art */}
      <motion.div
        style={{ opacity: opacityCup, scale: scaleCup }}
        className="absolute flex flex-col items-center justify-center text-accent/40"
      >
        <svg
          width="240"
          height="280"
          viewBox="0 0 120 140"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-48 h-56 sm:w-64 sm:h-72 drop-shadow-sm"
        >
          {/* Cup Rim */}
          <ellipse cx="55" cy="55" rx="34" ry="9" />
          {/* Cup Body */}
          <path d="M 21 55 C 21 95, 32 110, 55 110 C 78 110, 89 95, 89 55" />
          {/* Cup Handle */}
          <path d="M 89 62 C 104 62, 106 88, 87 92" strokeWidth="2" />
          {/* Saucer / Plate Below */}
          <path d="M 14 116 C 30 124, 80 124, 96 116" strokeWidth="2" />
          <line x1="22" y1="120" x2="88" y2="120" strokeWidth="1.5" />
          {/* Steam Wisps Rising */}
          <path d="M 42 42 C 38 32, 46 24, 42 12 C 40 6, 44 2, 42 0" opacity="0.6" strokeWidth="1.5" />
          <path d="M 55 40 C 50 28, 60 20, 55 8 C 52 2, 57 -2, 55 -4" opacity="0.8" strokeWidth="1.5" />
          <path d="M 68 42 C 64 32, 72 24, 68 12 C 66 6, 70 2, 68 0" opacity="0.6" strokeWidth="1.5" />
        </svg>
        <span className="mt-2 text-xs font-sans font-semibold tracking-widest uppercase text-accent/70">03 — The Mindful Cup</span>
      </motion.div>
    </div>
  );
}
