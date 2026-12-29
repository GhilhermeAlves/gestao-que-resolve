"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, ShoppingBag, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandWordmark } from "./BrandLogo";
import { SITE_CONFIG } from "@/config/site";
import { useSound } from "@/context/SoundContext";
import { useQuote } from "@/context/QuoteContext";

const NAV_LINKS = [
  { href: "#destaques", label: "Destaques" },
  { href: "#legalizacao", label: "Legalização" },
  { href: "#servicos", label: "16 Serviços" },
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#orcamento", label: "Orçamento" },
];

export function Header() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [scrolled, setScrolled] = useState(false);
  const [gearRotation, setGearRotation] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { enabled: soundOn, toggle: toggleSound, playTick } = useSound();
  const { selectedIds } = useQuote();

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (latest) => {
      setGearRotation(latest * 540);
      setScrolled(latest > 0.025);
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#070709]/82 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "border-b border-transparent bg-gradient-to-b from-[#070709]/90 via-[#070709]/45 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#inicio"
            onClick={() => playTick()}
            data-cursor="INÍCIO"
            className="shrink-0 focus:outline-none"
            aria-label="Gestão que Resolve Facilities - Início"
          >
            <BrandWordmark rotation={gearRotation} size="sm" />
          </a>

          {/* Navegação desktop */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => playTick()}
                className="relative font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-[#FFD600]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Ações */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Toggle Som (desligado por padrão) */}
            <button
              type="button"
              onClick={toggleSound}
              data-cursor={soundOn ? "MUTE" : "SOM"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                soundOn
                  ? "border-[#FFD600]/60 bg-[#FFD600]/15 text-[#FFD600]"
                  : "border-white/12 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
              }`}
              aria-label={soundOn ? "Desativar micro-sons" : "Ativar micro-sons"}
              title={soundOn ? "Som ligado" : "Som desligado"}
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            {/* Contador de serviços selecionados */}
            <a
              href="#orcamento"
              onClick={() => playTick()}
              data-cursor="ORÇAMENTO"
              className="relative flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-[#FFD600]/50 hover:text-[#FFD600]"
              aria-label={`Ver orçamento com ${selectedIds.length} serviços`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="font-mono tabular-nums">{selectedIds.length}</span>
            </a>

            {/* CTA principal */}
            <a
              href="#orcamento"
              onClick={() => playTick()}
              data-cursor="GRÁTIS"
              className="btn-sheen hidden items-center gap-1.5 rounded-full bg-[#FFD600] px-4 py-2 text-xs font-bold tracking-tight text-[#09090B] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
            >
              <span>Diagnóstico Grátis</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {/* Menu mobile */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-zinc-200 lg:hidden"
              aria-label="Abrir menu"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Barra de progresso mecânica */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-[#FFD600] shadow-[0_0_12px_rgba(255,214,0,0.8)]"
        />
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[74px] z-40 border-b border-white/10 bg-[#0A0A0E]/96 px-6 py-6 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    playTick();
                    setMenuOpen(false);
                  }}
                  className="border-b border-white/8 pb-3 font-display text-lg font-bold text-white transition-colors hover:text-[#FFD600]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SITE_CONFIG.links.catalogPdf}
                download
                onClick={() => setMenuOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400"
              >
                Baixar Catálogo PDF (8 páginas)
              </a>
              <a
                href="#orcamento"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFD600] px-5 py-3 text-sm font-bold text-[#09090B]"
              >
                <span>Quero minha 1ª consultoria grátis</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
