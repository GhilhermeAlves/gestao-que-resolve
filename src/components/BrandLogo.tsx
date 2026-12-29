"use client";

import { motion } from "framer-motion";

interface BrandEmblemProps {
  className?: string;
  rotation?: number;
  variant?: "yellow-on-dark" | "dark-on-yellow" | "official-box";
  drawCheck?: boolean;
}

/**
 * Recriação vetorial fiel do emblema oficial:
 * engrenagem estilizada + anel circular central + símbolo de check.
 */
export function BrandEmblem({
  className = "h-10 w-10",
  rotation = 0,
  variant = "yellow-on-dark",
  drawCheck = false,
}: BrandEmblemProps) {
  const gearFill = variant === "dark-on-yellow" || variant === "official-box" ? "#09090B" : "#FFD600";
  const ringCut = variant === "dark-on-yellow" || variant === "official-box" ? "#FFD600" : "#070709";
  const checkStroke = variant === "dark-on-yellow" || variant === "official-box" ? "#FFFFFF" : "#FAFAFA";

  const gearPath = (
    <svg viewBox="0 0 120 120" fill="none" className="h-full w-full" aria-hidden="true">
      {/* Coroa dentada rotativa */}
      <motion.g
        style={{ transformOrigin: "60px 60px" }}
        animate={{ rotate: rotation }}
        transition={{ type: "spring", stiffness: 60, damping: 18 }}
      >
        <path
          d="M52 7H68L71 21A39 39 0 0 1 82 25.5L94 18L105 29L97.5 41A39 39 0 0 1 102 52L115 55V71L101 74A39 39 0 0 1 96.5 85L104 97L93 108L81 100.5A39 39 0 0 1 70 105L67 117H51L48 104A39 39 0 0 1 37 99.5L25 107L14 96L21.5 84A39 39 0 0 1 17 73L5 70V54L18 51A39 39 0 0 1 22.5 40L15 28L26 17L38 24.5A39 39 0 0 1 49 20L52 7Z"
          fill={gearFill}
        />
        {/* Cortes geométricos que dão o aspecto dinâmico da logo oficial */}
        <path
          d="M60 22A38 38 0 0 1 95.5 46.5"
          stroke={ringCut}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M60 98A38 38 0 0 1 24.5 73.5"
          stroke={ringCut}
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <circle cx="60" cy="60" r="26" fill={ringCut} />
        <circle cx="60" cy="60" r="20.5" fill={gearFill} />
      </motion.g>

      {/* Check central fixo (sempre legível e preciso) */}
      <motion.path
        d="M49 61.5L56.5 69L73 50.5"
        stroke={checkStroke}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={drawCheck ? { pathLength: 0, opacity: 0 } : false}
        animate={drawCheck ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );

  if (variant === "official-box") {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-xl border border-black/80 bg-[#FFD600] p-4 shadow-[0_18px_45px_rgba(255,214,0,0.2)] ${className}`}
      >
        <div className="h-20 w-20">{gearPath}</div>
        <div className="mt-2 text-center leading-none">
          <p className="font-display text-sm font-black tracking-tight text-[#09090B]">
            GESTÃO QUE RESOLVE
          </p>
          <p className="mt-1 font-mono text-[9px] font-medium tracking-[0.38em] text-[#09090B]/90">
            FACILITIES
          </p>
        </div>
      </div>
    );
  }

  return <div className={className}>{gearPath}</div>;
}

interface BrandWordmarkProps {
  rotation?: number;
  size?: "sm" | "md";
}

export function BrandWordmark({ rotation = 0, size = "sm" }: BrandWordmarkProps) {
  return (
    <div className="flex items-center gap-2.5">
      <BrandEmblem
        className={size === "sm" ? "h-9 w-9 shrink-0" : "h-12 w-12 shrink-0"}
        rotation={rotation}
        variant="yellow-on-dark"
      />
      <div className="leading-none">
        <span
          className={`block font-display font-black tracking-tight text-[#FAFAFA] ${
            size === "sm" ? "text-[13px] sm:text-sm" : "text-lg"
          }`}
        >
          GESTÃO QUE RESOLVE
        </span>
        <span
          className={`mt-1 block font-mono font-normal tracking-[0.34em] text-[#FFD600] ${
            size === "sm" ? "text-[9px]" : "text-[10px]"
          }`}
        >
          FACILITIES
        </span>
      </div>
    </div>
  );
}
