"use client";

import { BrandEmblem } from "./BrandLogo";

const ITEMS_TOP = [
  "ENTROU · SAIU · SOBROU",
  "CHAMA QUE A GENTE RESOLVE",
  "PREÇO SOB CONSULTA",
  "16 SOLUÇÕES EM UM SÓ LUGAR",
  "ECOSSISTEMA DE ESPECIALISTAS",
  "UBERLÂNDIA & TODO O BRASIL",
];

const ITEMS_BOTTOM = [
  "CONSULTORIA DE GESTÃO",
  "CRIAÇÃO DE SITES (5 · 7 · 10 DIAS)",
  "BPO FINANCEIRO",
  "LEGALIZAÇÃO DE EMPRESAS",
  "EMPRESA EM DIA PARA LICITAR",
  "SEGURANÇA DO TRABALHO",
];

export function TickerBanner() {
  return (
    <div className="marquee-wrapper relative overflow-hidden border-y border-white/10 bg-[#070709] py-5">
      {/* Faixa 1: Amarela vibrante */}
      <div className="-rotate-[0.8deg] overflow-hidden bg-[#FFD600] py-3 text-[#09090B] shadow-[0_12px_36px_rgba(255,214,0,0.18)]">
        <div className="animate-marquee-left flex w-max items-center gap-8 whitespace-nowrap">
          {[...ITEMS_TOP, ...ITEMS_TOP].map((item, i) => (
            <span
              key={`top-${i}`}
              className="inline-flex items-center gap-8 font-display text-sm font-black uppercase tracking-[0.06em] sm:text-base"
            >
              <span>{item}</span>
              <BrandEmblem className="h-5 w-5" variant="dark-on-yellow" />
            </span>
          ))}
        </div>
      </div>

      {/* Faixa 2: Grafite em direção oposta */}
      <div className="mt-2.5 rotate-[0.6deg] overflow-hidden border-y border-white/10 bg-[#121218] py-2.5 text-zinc-200">
        <div className="animate-marquee-right flex w-max items-center gap-8 whitespace-nowrap">
          {[...ITEMS_BOTTOM, ...ITEMS_BOTTOM].map((item, i) => (
            <span
              key={`bot-${i}`}
              className="inline-flex items-center gap-8 font-mono text-xs font-medium uppercase tracking-[0.2em]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFD600]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
