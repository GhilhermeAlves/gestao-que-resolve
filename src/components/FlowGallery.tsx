"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SERVICES, type ServiceItem } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";
import { useQuote } from "@/context/QuoteContext";

interface FlowCardProps {
  service: ServiceItem;
  isHovered: boolean;
  anyHovered: boolean;
  pointerVelocity: number;
  onEnter: () => void;
  onLeave: () => void;
  onSelect: () => void;
}

const ACCENT_PATTERNS = [
  "radial-gradient(circle at 80% 15%, rgba(255,214,0,0.22), transparent 55%)",
  "linear-gradient(135deg, rgba(255,214,0,0.14) 0%, transparent 50%)",
  "radial-gradient(circle at 18% 85%, rgba(255,214,0,0.18), transparent 58%)",
  "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,214,0,0.08) 100%)",
];

function FlowTile({
  service,
  isHovered,
  anyHovered,
  pointerVelocity,
  onEnter,
  onLeave,
  onSelect,
}: FlowCardProps) {
  const pattern = ACCENT_PATTERNS[service.id % ACCENT_PATTERNS.length];

  // Smudge sob movimento rápido do ponteiro; foco cristalino ao pausar/hover no cartão
  const smudgeBlur = isHovered
    ? 0
    : Math.min(4.2, pointerVelocity * 0.08 + (anyHovered ? 1.8 : 0.35));
  const smudgeSkew = isHovered ? 0 : Math.min(3.5, pointerVelocity * 0.06);

  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onSelect}
      data-cursor="FOCAR"
      style={{
        backgroundImage: pattern,
        filter: `blur(${smudgeBlur.toFixed(2)}px)`,
        transform: isHovered
          ? "scale(1.06) translateZ(0)"
          : `skewY(${smudgeSkew.toFixed(2)}deg) scale(${anyHovered ? 0.96 : 1})`,
      }}
      className={`group relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 sm:h-52 sm:p-5 ${
        isHovered
          ? "z-30 border-[#FFD600] bg-[#16161C]/98 shadow-[0_0_45px_rgba(255,214,0,0.28)]"
          : service.isProtagonist
          ? "border-[#FFD600]/25 bg-[#121217]/82"
          : "border-white/10 bg-[#0F0F14]/75"
      }`}
    >
      {/* Grid interno sutil */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Número gigante translúcido */}
      <span
        className={`pointer-events-none absolute -bottom-3 -right-1 font-display text-7xl font-black leading-none tracking-tighter transition-colors duration-300 ${
          isHovered ? "text-[#FFD600]/25" : "text-white/[0.045]"
        }`}
      >
        {service.code}
      </span>

      {/* Topo do tile */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
            isHovered
              ? "border-[#FFD600] bg-[#FFD600] text-[#09090B]"
              : "border-white/10 bg-black/50 text-[#FFD600]"
          }`}
        >
          <ServiceIcon name={service.iconName} className="h-4 w-4" />
        </span>
        <span className="rounded-full border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-300">
          {service.metricTag}
        </span>
      </div>

      {/* Base do tile */}
      <div className="relative z-10">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#FFD600]">
          {service.code} · {service.accentKeyword}
        </p>
        <h3 className="mt-1 font-display text-sm font-extrabold leading-tight text-[#FAFAFA] sm:text-base">
          {service.shortTitle}
        </h3>
        <p
          className={`mt-1 line-clamp-2 text-[11px] leading-snug text-zinc-400 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-65"
          }`}
        >
          {service.summary}
        </p>
      </div>
    </button>
  );
}

/**
 * FLOW GALLERY SOB MEDIDA (Inspirada no efeito React Bits Pro "Flow Gallery"):
 * Mural de cartões em deriva contínua multi-plano que sofre smudge/arraste sob o movimento
 * rápido do ponteiro e entra em foco cristalino quando o usuário pausa sobre um cartão.
 */
export function FlowGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { openDrawer } = useQuote();
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [velocity, setVelocity] = useState(0);
  const lastPosRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const decayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  const smoothX = useSpring(parallaxX, { stiffness: 70, damping: 20 });
  const smoothY = useSpring(parallaxY, { stiffness: 70, damping: 20 });

  const colShiftA = useTransform(smoothX, [-1, 1], [-18, 18]);
  const colShiftB = useTransform(smoothX, [-1, 1], [14, -14]);
  const wallTiltX = useTransform(smoothY, [-1, 1], [2.5, -2.5]);
  const wallTiltY = useTransform(smoothX, [-1, 1], [-3, 3]);

  // Distribui os 16 serviços em 4 colunas independentes (duplicadas para loop perfeito)
  const columns = useMemo(() => {
    const groups: ServiceItem[][] = [[], [], [], []];
    SERVICES.forEach((s, i) => {
      groups[i % 4].push(s);
    });
    return groups;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    parallaxX.set(nx);
    parallaxY.set(ny);

    const now = performance.now();
    if (lastPosRef.current) {
      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      const dt = Math.max(8, now - lastPosRef.current.t);
      const speed = Math.min(60, (Math.hypot(dx, dy) / dt) * 28);
      setVelocity(speed);
    }
    lastPosRef.current = { x: e.clientX, y: e.clientY, t: now };

    if (decayTimerRef.current) clearTimeout(decayTimerRef.current);
    decayTimerRef.current = setTimeout(() => {
      setVelocity(0);
    }, 110);
  };

  const handleMouseLeave = () => {
    setHoveredKey(null);
    setVelocity(0);
    parallaxX.set(0);
    parallaxY.set(0);
  };

  const durations = ["38s", "46s", "40s", "50s"];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 overflow-hidden"
      aria-label="Galeria fluida dos 16 serviços"
    >
      <motion.div
        style={{
          rotateX: wallTiltX,
          rotateY: wallTiltY,
          transformPerspective: 1400,
        }}
        className="grid h-[125%] w-[108%] -translate-x-[4%] -translate-y-[8%] grid-cols-2 gap-3 px-2 opacity-65 sm:gap-4 md:grid-cols-4 md:opacity-72"
      >
        {columns.map((col, colIndex) => {
          const isEven = colIndex % 2 === 0;
          const isColPaused = hoveredKey?.startsWith(`${colIndex}-`) ?? false;

          return (
            <motion.div
              key={colIndex}
              style={{
                x: isEven ? colShiftA : colShiftB,
                // @ts-expect-error custom css property
                "--drift-duration": durations[colIndex],
              }}
              className="relative overflow-hidden"
            >
              <div
                className={`flex flex-col gap-3 sm:gap-4 ${
                  isEven ? "flow-drift-up" : "flow-drift-down"
                }`}
                style={{ animationPlayState: isColPaused ? "paused" : "running" }}
              >
                {[...col, ...col].map((service, idx) => {
                  const tileKey = `${colIndex}-${idx}-${service.id}`;
                  return (
                    <FlowTile
                      key={tileKey}
                      service={service}
                      isHovered={hoveredKey === tileKey}
                      anyHovered={hoveredKey !== null}
                      pointerVelocity={velocity}
                      onEnter={() => setHoveredKey(tileKey)}
                      onLeave={() => setHoveredKey(null)}
                      onSelect={() => openDrawer(service)}
                    />
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Vignette cinematográfica central para leitura impecável do Hero */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 50%, rgba(7,7,9,0.92) 0%, rgba(7,7,9,0.68) 48%, rgba(7,7,9,0.38) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070709] via-[#070709]/85 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#070709] to-transparent" />
    </div>
  );
}
