"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { FlowGallery } from "./FlowGallery";
import { MagneticButton } from "./MagneticButton";
import { SITE_CONFIG } from "@/config/site";
import { useSound } from "@/context/SoundContext";

export function Hero() {
  const { playTick } = useSound();

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#070709] pb-16 pt-28"
    >
      {/* Mural fluido cinematográfico sob medida (Flow Gallery) */}
      <FlowGallery />

      {/* Luz ambiente amarela sutil */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/[0.07] blur-[130px]" />

      {/* Conteúdo frontal de alto contraste */}
      <div className="pointer-events-none relative z-20 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#FFD600]/35 bg-[#09090B]/85 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-[#FFD600] animate-alert-pulse" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#FFD600] sm:text-[11px]">
            {SITE_CONFIG.hero.eyebrow}
          </span>
        </motion.div>

        <h1 className="mt-6 font-display text-[clamp(2.35rem,6.2vw,5.25rem)] font-black leading-[0.98] tracking-[-0.035em] text-[#FAFAFA] drop-shadow-[0_12px_32px_rgba(0,0,0,0.85)]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.78, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {SITE_CONFIG.hero.headlineLine1}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.78, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {SITE_CONFIG.hero.headlineLine2}
            </motion.span>
          </span>
          <span className="mt-1 block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.82, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="block text-[#FFD600]"
            >
              {SITE_CONFIG.hero.headlineAccent}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-zinc-200/95 sm:text-base md:text-lg"
        >
          {SITE_CONFIG.hero.subheadline}
        </motion.p>

        {/* CTAs interativos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <MagneticButton>
            <a
              href="#orcamento"
              onClick={() => playTick()}
              data-cursor="CONSULTORIA"
              className="btn-sheen inline-flex items-center gap-2.5 rounded-full bg-[#FFD600] px-7 py-4 text-sm font-extrabold text-[#09090B] shadow-[0_0_40px_rgba(255,214,0,0.38)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{SITE_CONFIG.hero.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="#servicos"
              onClick={() => playTick()}
              data-cursor="16 SERVIÇOS"
              className="inline-flex items-center gap-2 rounded-full border border-white/22 bg-[#0B0B0F]/80 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#FFD600] hover:text-[#FFD600]"
            >
              <span>{SITE_CONFIG.hero.secondaryCta}</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </MagneticButton>
        </motion.div>

        {/* Micro-provas */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.86 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-300"
        >
          {[
            "Preço sob consulta em todos os serviços",
            "Presencial em Uberlândia · Remoto Brasil",
            "Ecossistema humano de especialistas",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#FFD600]" />
              <span>{item}</span>
            </span>
          ))}
        </motion.div>

        {/* Dica sutil da Flow Gallery */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-7 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400/80 md:block"
        >
          Passe o cursor nos cartões ao fundo para focar · clique para ver detalhes
        </motion.p>
      </div>

      {/* Indicador de scroll */}
      <motion.a
        href="#manifesto"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-zinc-400 transition-colors hover:text-[#FFD600]"
        aria-label="Rolar para o manifesto"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.28em]">Rolar</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>
    </section>
  );
}
