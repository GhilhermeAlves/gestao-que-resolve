"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Plus, ShieldAlert } from "lucide-react";
import { LEGALIZACAO_PILLARS, SERVICES } from "@/data/services";
import { useQuote } from "@/context/QuoteContext";
import { useSound } from "@/context/SoundContext";
import { BrandEmblem } from "./BrandLogo";

export function LegalizacaoBand() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { addService, isSelected } = useQuote();
  const { playTick } = useSound();

  const legalizacaoService = SERVICES.find((s) => s.id === 15)!;
  const activePillar = LEGALIZACAO_PILLARS[activeIdx];
  const selected = isSelected(15);

  return (
    <section
      id="legalizacao"
      className="relative overflow-hidden bg-[#FFD600] py-20 text-[#09090B] sm:py-28"
    >
      <div className="bg-arch-grid-yellow pointer-events-none absolute inset-0" />

      {/* Engrenagem watermark */}
      <div className="pointer-events-none absolute -right-24 -top-24 opacity-[0.09]">
        <BrandEmblem className="h-[380px] w-[380px]" variant="dark-on-yellow" rotation={24} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#09090B] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
              <span>Novo · Serviço 15</span>
            </span>
            <h2 className="mt-5 font-display text-[clamp(2.3rem,5.2vw,4.6rem)] font-black uppercase leading-[0.96] tracking-[-0.035em] text-[#09090B]">
              Legalização de Empresas
            </h2>
            <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-[#09090B]/80 sm:text-base">
              {legalizacaoService.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                addService(15);
                const el = document.getElementById("orcamento");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              data-cursor="SOLICITAR"
              className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[#09090B] px-6 py-3.5 text-sm font-bold text-[#FFD600] shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>{selected ? "Já incluído — ir ao orçamento" : "Solicitar diagnóstico"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (!selected) addService(15);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] px-4 py-3 text-xs font-bold transition-colors ${
                selected
                  ? "bg-[#09090B]/10 text-[#09090B]"
                  : "bg-transparent text-[#09090B] hover:bg-[#09090B]/10"
              }`}
            >
              {selected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              <span>{selected ? "No orçamento" : "Adicionar"}</span>
            </button>
          </div>
        </div>

        {/* Trilha interativa em 5 etapas */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {LEGALIZACAO_PILLARS.map((pillar, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={pillar.step}
                  type="button"
                  onClick={() => {
                    playTick();
                    setActiveIdx(idx);
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`flex items-center justify-between rounded-2xl border-2 px-5 py-4 text-left transition-all ${
                    isActive
                      ? "border-[#09090B] bg-[#09090B] text-[#FFD600] shadow-lg"
                      : "border-[#09090B]/20 bg-[#09090B]/[0.05] text-[#09090B] hover:border-[#09090B]/55"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-bold">{pillar.step}</span>
                    <span className="font-display text-base font-extrabold">{pillar.title}</span>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform ${
                      isActive ? "rotate-0 text-[#FFD600]" : "opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-[#09090B] bg-[#09090B] p-7 text-[#FAFAFA] sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.step}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                >
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#FFD600]">
                    Etapa {activePillar.step} de 05
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-black text-white sm:text-3xl">
                    {activePillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {activePillar.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 rounded-2xl border border-[#FFD600]/25 bg-[#FFD600]/[0.08] p-4">
                <div className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-200">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" />
                  <p>
                    <strong className="text-[#FFD600]">Para ficar bem claro:</strong>{" "}
                    {legalizacaoService.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
